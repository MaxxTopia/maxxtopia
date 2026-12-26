import { answerAimmaxerQuestion, normalizeAimmaxerQuestion } from '../scripts/aimmaxer-qa-content.mjs'

const DISCORD_API = 'https://discord.com/api/v10'
const DISCORD_GATEWAY = 'wss://gateway.discord.gg/?v=10&encoding=json'
const DEFAULT_GUILD_ID = '794160379767947264'
const DEFAULT_CHANNEL_ID = '1549976907901309028'
const DEFAULT_BOT_USER_ID = '1502451778426372116'
const GATEWAY_INTENTS = (1 << 0) | (1 << 9) | (1 << 15) // Guilds, GuildMessages, Message Content
const DUPLICATE_QUESTION_WINDOW_MS = 20_000
const GLOBAL_WINDOW_MS = 60_000
const GLOBAL_MAX_ANSWERS = 5
const MAX_RECONNECT_MS = 15 * 60 * 1000
const WATCHDOG_ALARM_MS = 5 * 60 * 1000
const CHANNEL_SCOPE_CACHE_MS = 5 * 60 * 1000
const MAX_CHANNEL_SCOPE_CACHE = 512
const REPLY_FAILURE_WINDOW_MS = 10 * 60 * 1000
const REPLY_FAILURE_ALERT_THRESHOLD = 2
const GATEWAY_FAILURE_ALERT_THRESHOLD = 2
const FAILURE_ALERT_COOLDOWN_MS = 6 * 60 * 60 * 1000
const TICKETS_MONITOR_FAILURE_THRESHOLD = 2
const TICKETS_MONITOR_ALERT_COOLDOWN_MS = 6 * 60 * 60 * 1000
const TICKETS_HEALTH_TIMEOUT_MS = 10_000
const QA_BUILD = '2026-12-14-qa-replies-v1'

export default {
  async fetch(request, env) {
    const url = new URL(request.url)

    if (url.pathname === '/health' && request.method === 'GET') {
      let status = await getGateway(env).fetch(internalRequest('/status'))
      if (!status.ok) return json({ ok: false, service: 'aimmaxer-qa' }, 503)
      let data = await status.json()
      if (data.desiredRunning === true && data.running !== true) {
        status = await getGateway(env).fetch(internalRequest('/start', 'POST'))
        if (status.ok) data = await status.json()
      }
      let tickets = { ok: false, error: 'not_checked' }
      try {
        const ticketCheck = await getTicketsMonitor(env).fetch(internalRequest('/check-tickets', 'POST'))
        tickets = await ticketCheck.json()
      } catch (error) {
        tickets = { ok: false, error: String(error?.message || error).slice(0, 160) }
      }
      const running = data.running === true
      const desiredRunning = data.desiredRunning === true
      return json({
        ok: running && desiredRunning && tickets.ok === true,
        service: 'aimmaxer-qa',
        product: 'aimmaxer',
        running,
        desiredRunning,
        gatewayVersion: data.codeVersion || null,
        state: data.state || 'unknown',
        lastConnectedAt: data.lastConnectedAt || null,
        lastMessageAt: data.lastMessageAt || null,
        lastMentionAt: data.lastMentionAt || null,
        lastReplyAt: data.lastReplyAt || null,
        replyFailures: Number(data.replyFailures || 0),
        gatewayReconnects: Number(data.reconnects || 0),
        tickets: {
          ok: tickets.ok === true,
          service: tickets.service || 'maxxtopia-tickets',
          version: tickets.version || null,
          status: tickets.status || null,
          checkedAt: tickets.checkedAt || null,
          consecutiveFailures: Number(tickets.consecutiveFailures || 0),
          lastError: tickets.lastError || tickets.error || null,
        },
      }, running && desiredRunning && tickets.ok === true ? 200 : 503)
    }

    if (url.pathname === '/admin/status' && request.method === 'GET') {
      if (!controlAuthorized(request, env)) return json({ ok: false, error: 'unauthorized' }, 401)
      return getGateway(env).fetch(internalRequest('/status'))
    }

    if (url.pathname === '/admin/start' && request.method === 'POST') {
      if (!controlAuthorized(request, env)) return json({ ok: false, error: 'unauthorized' }, 401)
      return getGateway(env).fetch(internalRequest('/start', 'POST'))
    }

    if (url.pathname === '/admin/stop' && request.method === 'POST') {
      if (!controlAuthorized(request, env)) return json({ ok: false, error: 'unauthorized' }, 401)
      return getGateway(env).fetch(internalRequest('/stop', 'POST'))
    }

    return json({ ok: false, error: 'not_found' }, 404)
  },

  async scheduled(_event, env, ctx) {
    ctx.waitUntil(getTicketsMonitor(env).fetch(internalRequest('/check-tickets', 'POST')))
  },

}

export class AimmaxerQaGatewayV2 {
  constructor(ctx, env) {
    this.ctx = ctx
    this.env = env
    this.socket = null
    this.connecting = null
    this.heartbeatTimer = null
    this.heartbeatTimeout = null
    this.reconnectTimer = null
    this.stopping = false
    this.sequence = null
    this.sessionId = null
    this.resumeUrl = DISCORD_GATEWAY
    this.botUserId = String(env.DISCORD_BOT_USER_ID || DEFAULT_BOT_USER_ID)
    this.userLastAnswer = new Map()
    this.inFlightQuestions = new Set()
    this.channelScopeCache = new Map()
    this.globalWindowStarted = 0
    this.globalAnswerCount = 0
    this.lastRateNoticeAt = 0
    this.reconnectAttempt = 0
    this.statusLoaded = false
    this.statusRecord = {
      state: 'idle',
      running: false,
      reconnects: 0,
      lastConnectedAt: null,
      lastMessageAt: null,
      lastMentionAt: null,
      lastReplyAt: null,
      lastReplyFailureAt: null,
      lastReplyError: null,
      replyFailures: 0,
      replyAlertSentAt: null,
      gatewayFailureCount: 0,
      lastGatewayFailureAt: null,
      gatewayAlertSentAt: null,
      lastIgnoredReason: null,
      lastGatewayEventAt: null,
      lastError: null,
      updatedAt: Date.now(),
    }
  }

  async fetch(request) {
    const url = new URL(request.url)
    if (url.pathname === '/status' && request.method === 'GET') {
      return json(await this.status())
    }
    if (url.pathname === '/start' && request.method === 'POST') {
      return json(await this.start(), 202)
    }
    if (url.pathname === '/stop' && request.method === 'POST') {
      return json(await this.stop())
    }
    if (url.pathname === '/check-tickets' && request.method === 'POST') {
      return json(await this.checkTicketsHealth())
    }
    return json({ ok: false, error: 'not_found' }, 404)
  }

  async status() {
    await this.hydrateStatus()
    const stored = await this.ctx.storage.get('status')
    const desiredRunning = (await this.ctx.storage.get('shouldRun')) === true
    const current = stored && typeof stored === 'object' ? stored : this.statusRecord
    const connected = this.socket?.readyState === 1
    return {
      ok: true,
      service: 'aimmaxer-qa',
      product: 'aimmaxer',
      guildId: String(this.env.AIMMAXER_QA_GUILD_ID || DEFAULT_GUILD_ID),
      channelId: String(this.env.AIMMAXER_QA_CHANNEL_ID || DEFAULT_CHANNEL_ID),
      ...current,
        codeVersion: QA_BUILD,
      desiredRunning,
      state: connected ? 'connected' : current.state || 'idle',
      running: connected,
      botUserId: this.botUserId,
    }
  }

  async start() {
    this.stopping = false
    await this.hydrateStatus()
    await this.ctx.storage.put('shouldRun', true)
    await this.ctx.storage.setAlarm(Date.now() + WATCHDOG_ALARM_MS)
    if (!String(this.env.DISCORD_BOT_TOKEN || '').trim()) {
      await this.ctx.storage.put('shouldRun', false)
      await this.record({ state: 'misconfigured', running: false, lastError: 'DISCORD_BOT_TOKEN is not configured' })
      return this.status()
    }
    if (this.socket && [0, 1].includes(this.socket.readyState)) return this.status()
    if (this.connecting) return this.connecting

    this.connecting = this.openGateway().finally(() => {
      this.connecting = null
    })
    return this.connecting
  }

  async openGateway() {
    this.clearHeartbeat()
    this.clearReconnect()
    await this.record({ state: 'connecting', running: false, lastError: null })

    let socket
    try {
      socket = new WebSocket(this.resumeUrl || DISCORD_GATEWAY)
    } catch (error) {
      await this.handleConnectionFailure(error)
      return this.status()
    }

    this.socket = socket
    socket.addEventListener('open', () => {
      this.reconnectAttempt = 0
    })
    socket.addEventListener('message', (event) => {
      this.runInContext(this.handleGatewayMessage(event.data))
    })
    socket.addEventListener('error', () => {
      this.runInContext(this.record({ state: 'error', lastError: 'Discord Gateway socket error' }))
    })
    socket.addEventListener('close', (event) => {
      this.runInContext(this.handleClose(socket, event.code))
    })
    return this.status()
  }

  async handleGatewayMessage(raw) {
    let payload
    try {
      const text = typeof raw === 'string' ? raw : new TextDecoder().decode(raw)
      payload = JSON.parse(text)
    } catch {
      await this.record({ state: 'error', lastError: 'Invalid Discord Gateway payload' })
      return
    }

    if (payload.s != null) this.sequence = payload.s
    const op = Number(payload.op)

    if (op === 10) {
      const interval = Math.max(5_000, Number(payload.d?.heartbeat_interval || 45_000))
      this.sendIdentifyOrResume()
      this.startHeartbeat(interval)
      await this.record({ lastGatewayEventAt: Date.now() })
      return
    }
    if (op === 11) {
      this.clearHeartbeatTimeout()
      return
    }
    if (op === 1) {
      this.sendHeartbeat()
      return
    }
    if (op === 7) {
      this.closeSocket(4_000, 'Discord requested reconnect')
      return
    }
    if (op === 9) {
      this.sessionId = null
      this.sequence = null
      this.closeSocket(4_000, 'Discord invalidated the session')
      return
    }
    if (op !== 0) return

    if (payload.t === 'READY') {
      this.botUserId = String(payload.d?.user?.id || this.botUserId)
      this.sessionId = String(payload.d?.session_id || '') || null
      this.resumeUrl = String(payload.d?.resume_gateway_url || DISCORD_GATEWAY)
      this.reconnectAttempt = 0
      await this.record({
        state: 'connected',
        running: true,
        lastConnectedAt: Date.now(),
        lastGatewayEventAt: Date.now(),
        gatewayFailureCount: 0,
        lastError: null,
      })
      await this.maybeSendGatewayRecovery()
      return
    }
    if (payload.t === 'RESUMED') {
      this.reconnectAttempt = 0
      await this.record({ state: 'connected', running: true, lastConnectedAt: Date.now(), lastGatewayEventAt: Date.now(), gatewayFailureCount: 0, lastError: null })
      await this.maybeSendGatewayRecovery()
      return
    }
    if (payload.t === 'MESSAGE_CREATE') {
      await this.handleMessage(payload.d || {})
    }
  }

  sendIdentifyOrResume() {
    if (this.sessionId && this.sequence != null) {
      this.send({
        op: 6,
        d: {
          token: String(this.env.DISCORD_BOT_TOKEN),
          session_id: this.sessionId,
          seq: this.sequence,
        },
      })
      return
    }
    this.send({
      op: 2,
      d: {
        token: String(this.env.DISCORD_BOT_TOKEN),
        intents: GATEWAY_INTENTS,
        properties: {
          $os: 'cloudflare',
          $browser: 'maxxtopia-aimmaxer-qa',
          $device: 'maxxtopia-aimmaxer-qa',
        },
      },
    })
  }

  startHeartbeat(interval) {
    this.clearHeartbeat()
    this.heartbeatTimer = setInterval(() => this.sendHeartbeat(), interval)
  }

  sendHeartbeat() {
    if (!this.socket || this.socket.readyState !== 1) return
    this.send({ op: 1, d: this.sequence })
    this.clearHeartbeatTimeout()
    this.heartbeatTimeout = setTimeout(() => {
      this.closeSocket(4_000, 'Discord heartbeat timeout')
    }, 15_000)
  }

  send(payload) {
    if (!this.socket || this.socket.readyState !== 1) return false
    try {
      this.socket.send(JSON.stringify(payload))
      return true
    } catch {
      return false
    }
  }

  async handleMessage(message) {
    if (message.author?.bot) return
    if (String(message.guild_id || '') !== String(this.env.AIMMAXER_QA_GUILD_ID || DEFAULT_GUILD_ID)) return

    const botId = this.botUserId || String(this.env.DISCORD_BOT_USER_ID || DEFAULT_BOT_USER_ID)
    const directMention = Array.isArray(message.mentions) && message.mentions.some((user) => String(user?.id || '') === botId)
    if (!directMention) return
    const channelId = String(message.channel_id || '')
    if (!(await this.isAimmaxerChannelOrPrivateThread(channelId))) return

    const question = extractQuestion(message.content, botId)
    const now = Date.now()
    await this.record({ lastMentionAt: now, lastMentionChannelId: channelId, lastIgnoredReason: null })

    const decision = this.canAnswer(String(message.author.id || ''), question)
    if (!decision.allowed) {
      await this.record({ lastIgnoredReason: decision.reason })
      if (decision.reason === 'global-rate-limit' && now - this.lastRateNoticeAt >= GLOBAL_WINDOW_MS) {
        this.lastRateNoticeAt = now
        const notice = await sendRateLimitNotice(this.env, message)
        if (notice.ok) await this.record({ lastReplyAt: Date.now(), lastReplyError: null })
        else await this.recordReplyFailure(notice.error)
      }
      return
    }

    let result
    try {
      result = await sendAnswer(this.env, message, question)
    } catch (error) {
      result = { ok: false, error: String(error?.message || error).slice(0, 200) }
    }
    this.finishAnswer(String(message.author.id || ''), question, decision.key, result.ok)
    if (result.ok) {
      const hadReplyAlert = Boolean(this.statusRecord.replyAlertSentAt)
      await this.record({
        lastMessageAt: now,
        lastReplyAt: Date.now(),
        lastReplyError: null,
        replyFailures: 0,
        lastIgnoredReason: null,
        lastError: null,
      })
      if (hadReplyAlert) await this.maybeSendReplyRecovery()
    } else {
      await this.recordReplyFailure(result.error || 'Discord reply failed')
    }
  }

  async isAimmaxerChannelOrPrivateThread(channelId) {
    const parentId = String(this.env.AIMMAXER_QA_CHANNEL_ID || DEFAULT_CHANNEL_ID)
    if (channelId === parentId) return true
    if (String(this.env.AIMMAXER_QA_ALLOW_PRIVATE_THREADS || '').toLowerCase() !== 'true') return false

    const now = Date.now()
    const cached = this.channelScopeCache.get(channelId)
    if (cached && now - cached.checkedAt < CHANNEL_SCOPE_CACHE_MS) return cached.allowed

    let allowed = false
    try {
      const response = await fetch(`${DISCORD_API}/channels/${encodeURIComponent(channelId)}`, {
        headers: {
          Authorization: `Bot ${String(this.env.DISCORD_BOT_TOKEN)}`,
          'user-agent': 'MaxxtopiaAimmaxerQA/1.0',
        },
      })
      if (response.ok) {
        const channel = await response.json()
        allowed = Number(channel?.type) === 12 && String(channel?.parent_id || '') === parentId
      }
    } catch {
      allowed = false
    }

    if (this.channelScopeCache.size >= MAX_CHANNEL_SCOPE_CACHE) {
      const oldest = this.channelScopeCache.keys().next().value
      if (oldest) this.channelScopeCache.delete(oldest)
    }
    this.channelScopeCache.set(channelId, { allowed, checkedAt: now })
    return allowed
  }

  canAnswer(userId, question) {
    const now = Date.now()
    if (now - this.globalWindowStarted >= GLOBAL_WINDOW_MS) {
      this.globalWindowStarted = now
      this.globalAnswerCount = 0
    }
    if (this.globalAnswerCount >= GLOBAL_MAX_ANSWERS) return { allowed: false, reason: 'global-rate-limit' }
    if (this.userLastAnswer.size > 1_024) {
      for (const [knownUserId, lastAnswer] of this.userLastAnswer) {
        if (now - lastAnswer.at >= DUPLICATE_QUESTION_WINDOW_MS) this.userLastAnswer.delete(knownUserId)
      }
    }
    const normalizedQuestion = normalizeAimmaxerQuestion(question).toLowerCase()
    const key = `${userId}:${normalizedQuestion}`
    if (this.inFlightQuestions.has(key)) return { allowed: false, reason: 'duplicate-in-flight' }
    const previous = this.userLastAnswer.get(userId)
    if (previous && now - previous.at < DUPLICATE_QUESTION_WINDOW_MS && previous.question === normalizedQuestion) {
      return { allowed: false, reason: 'duplicate-question' }
    }
    this.inFlightQuestions.add(key)
    this.globalAnswerCount += 1
    return { allowed: true, key }
  }

  finishAnswer(userId, question, key, sent) {
    this.inFlightQuestions.delete(key)
    if (!sent) {
      this.globalAnswerCount = Math.max(0, this.globalAnswerCount - 1)
      return
    }
    this.userLastAnswer.set(userId, {
      at: Date.now(),
      question: normalizeAimmaxerQuestion(question).toLowerCase(),
    })
  }

  async handleClose(socket, code) {
    if (this.socket !== socket) return
    this.socket = null
    this.clearHeartbeat()
    this.clearHeartbeatTimeout()
    if (code === 4_004 || code === 4_013 || code === 4_014) {
      this.sessionId = null
      this.sequence = null
    }
    if (this.stopping) {
      await this.record({ state: 'stopped', running: false })
      return
    }
    this.reconnectAttempt += 1
    const delay = Math.min(MAX_RECONNECT_MS, 5_000 * (2 ** Math.min(this.reconnectAttempt - 1, 7)))
    await this.record({
      state: 'reconnecting',
      running: false,
      reconnects: Number(this.statusRecord.reconnects || 0) + 1,
      lastError: `Discord Gateway closed (${code})`,
    })
    await this.recordGatewayFailure(`Discord Gateway closed (${code})`)
    this.scheduleReconnect(delay)
  }

  async handleConnectionFailure(error) {
    this.reconnectAttempt += 1
    const reason = String(error?.message || 'Gateway connection failed').slice(0, 200)
    await this.record({ state: 'reconnecting', running: false, lastError: reason })
    await this.recordGatewayFailure(reason)
    this.scheduleReconnect(Math.min(MAX_RECONNECT_MS, 5_000 * (2 ** Math.min(this.reconnectAttempt - 1, 7))))
  }

  scheduleReconnect(delay) {
    this.clearReconnect()
    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = null
      this.runInContext(this.start())
    }, delay)
  }

  closeSocket(code, reason) {
    try {
      this.socket?.close(code, reason)
    } catch {
      // The close event will perform the normal reconnect path.
    }
  }

  async stop() {
    this.stopping = true
    await this.ctx.storage.put('shouldRun', false)
    await this.ctx.storage.deleteAlarm()
    this.clearReconnect()
    this.clearHeartbeat()
    this.clearHeartbeatTimeout()
    const socket = this.socket
    this.socket = null
    try {
      socket?.close(1_000, 'stopped by owner')
    } catch {
      // Nothing else is needed; the socket is already detached.
    }
    await this.record({ state: 'stopped', running: false })
    return this.status()
  }

  async alarm() {
    const shouldRun = await this.ctx.storage.get('shouldRun')
    if (shouldRun !== true) return
    await this.ctx.storage.setAlarm(Date.now() + WATCHDOG_ALARM_MS)
    try {
      await this.start()
    } catch (error) {
      await this.record({ state: 'error', running: false, lastError: `Gateway watchdog: ${String(error?.message || error).slice(0, 160)}` })
    }
    try {
      await this.checkTicketsHealth()
    } catch (error) {
      console.error('[tickets-monitor] check failed:', String(error?.message || error).slice(0, 240))
    }
  }

  async checkTicketsHealth() {
    const healthUrl = String(this.env.TICKETS_HEALTH_URL || '').trim()
    const now = Date.now()
    const previous = await this.ctx.storage.get('ticketsHealth')
    const prior = previous && typeof previous === 'object' ? previous : {}
    let healthy = false
    let status = null
    let version = null
    let lastError = null

    if (!healthUrl) {
      lastError = 'TICKETS_HEALTH_URL is not configured'
    } else {
      const controller = new AbortController()
      const timeout = setTimeout(() => controller.abort(), TICKETS_HEALTH_TIMEOUT_MS)
      try {
        const response = await fetch(healthUrl, {
          method: 'GET',
          headers: {
            Accept: 'application/json',
            'Cache-Control': 'no-cache',
            'User-Agent': 'MaxxtopiaAimmaxerQA/1.0',
          },
          signal: controller.signal,
        })
        status = response.status
        const text = await response.text()
        let data = null
        try {
          data = JSON.parse(text)
        } catch {
          data = null
        }
        healthy = response.ok && data?.ok === true && data?.service === 'maxxtopia-tickets'
        version = typeof data?.version === 'string' ? data.version.slice(0, 80) : null
        if (!healthy) lastError = `health returned HTTP ${response.status}`
      } catch (error) {
        lastError = String(error?.name === 'AbortError' ? 'health request timed out' : (error?.message || error)).slice(0, 200)
      } finally {
        clearTimeout(timeout)
      }
    }

    const consecutiveFailures = healthy ? 0 : Number(prior.consecutiveFailures || 0) + 1
    const record = {
      ok: healthy,
      service: 'maxxtopia-tickets',
      version,
      status,
      checkedAt: now,
      consecutiveFailures,
      lastHealthyAt: healthy ? now : (prior.lastHealthyAt || null),
      lastFailureAt: healthy ? (prior.lastFailureAt || null) : now,
      lastError,
      alertSentAt: prior.alertSentAt || null,
    }

    if (!healthy && consecutiveFailures >= TICKETS_MONITOR_FAILURE_THRESHOLD) {
      const alertDue = !record.alertSentAt || now - Number(record.alertSentAt) >= TICKETS_MONITOR_ALERT_COOLDOWN_MS
      if (alertDue) {
        const sent = await this.sendOwnerDm([
          '⚠ Maxxtopia interaction Worker appears down.',
          `Health checks failed ${consecutiveFailures} times.`,
          `Endpoint: ${healthUrl}`,
          `Reason: ${lastError || 'unhealthy response'}`,
          'The Aimmaxer QA watchdog will keep checking and will send a recovery DM when it returns.',
        ].join('\n'))
        if (sent) record.alertSentAt = now
      }
    } else if (healthy && record.alertSentAt) {
      const sent = await this.sendOwnerDm([
        '✓ Maxxtopia interaction Worker recovered.',
        `Health is green again${version ? ` (${version})` : ''}.`,
        'No public Discord message was sent.',
      ].join('\n'))
      if (sent) record.alertSentAt = null
    }

    await this.ctx.storage.put('ticketsHealth', record)
    return record
  }

  async sendOwnerDm(content) {
    const ownerId = String(this.env.AIMMAXER_QA_OWNER_ID || '').trim()
    const token = String(this.env.DISCORD_BOT_TOKEN || '').trim()
    if (!ownerId || !token) return false
    try {
      const channelResponse = await fetch(`${DISCORD_API}/users/@me/channels`, {
        method: 'POST',
        headers: {
          Authorization: `Bot ${token}`,
          'content-type': 'application/json',
          'user-agent': 'MaxxtopiaAimmaxerQA/1.0',
        },
        body: JSON.stringify({ recipient_id: ownerId }),
      })
      if (!channelResponse.ok) return false
      const channel = await channelResponse.json()
      if (!channel?.id) return false
      const messageResponse = await fetch(`${DISCORD_API}/channels/${channel.id}/messages`, {
        method: 'POST',
        headers: {
          Authorization: `Bot ${token}`,
          'content-type': 'application/json',
          'user-agent': 'MaxxtopiaAimmaxerQA/1.0',
        },
        body: JSON.stringify({
          content: String(content).slice(0, 1_900),
          flags: 1 << 12,
          allowed_mentions: { parse: [] },
        }),
      })
      return messageResponse.ok
    } catch {
      return false
    }
  }

  async recordReplyFailure(error) {
    const now = Date.now()
    const previousAt = Number(this.statusRecord.lastReplyFailureAt || 0)
    const previousCount = Number(this.statusRecord.replyFailures || 0)
    const replyFailures = previousAt && now - previousAt <= REPLY_FAILURE_WINDOW_MS ? previousCount + 1 : 1
    await this.record({
      lastReplyFailureAt: now,
      lastReplyError: String(error || 'Discord reply failed').slice(0, 200),
      replyFailures,
      lastError: 'Discord reply failed',
    })
    const alertSentAt = Number(this.statusRecord.replyAlertSentAt || 0)
    const alertDue = replyFailures >= REPLY_FAILURE_ALERT_THRESHOLD && (!alertSentAt || now - alertSentAt >= FAILURE_ALERT_COOLDOWN_MS)
    if (alertDue) {
      const sent = await this.sendOwnerDm([
        '⚠ Aimmaxer private support replies are failing.',
        `Discord reply sends failed ${replyFailures} times within the last 10 minutes.`,
        `Reason: ${String(error || 'unknown').slice(0, 180)}`,
        'No public outage message was sent. The Gateway watchdog will keep reconnecting and checking.',
      ].join('\n'))
      if (sent) await this.record({ replyAlertSentAt: now })
    }
  }

  async maybeSendReplyRecovery() {
    const sent = await this.sendOwnerDm([
      '✓ Aimmaxer private support replies recovered.',
      'A later Discord reply completed successfully after repeated send failures.',
      'No public Discord message was sent.',
    ].join('\n'))
    if (sent) await this.record({ replyAlertSentAt: null })
  }

  async recordGatewayFailure(reason) {
    const now = Date.now()
    const previousAt = Number(this.statusRecord.lastGatewayFailureAt || 0)
    const previousCount = Number(this.statusRecord.gatewayFailureCount || 0)
    const gatewayFailureCount = previousAt && now - previousAt <= REPLY_FAILURE_WINDOW_MS ? previousCount + 1 : 1
    await this.record({ lastGatewayFailureAt: now, gatewayFailureCount, lastError: String(reason || 'Gateway failure').slice(0, 200) })
    const alertSentAt = Number(this.statusRecord.gatewayAlertSentAt || 0)
    const alertDue = gatewayFailureCount >= GATEWAY_FAILURE_ALERT_THRESHOLD && (!alertSentAt || now - alertSentAt >= FAILURE_ALERT_COOLDOWN_MS)
    if (alertDue) {
      const sent = await this.sendOwnerDm([
        '⚠ Aimmaxer private support listener appears down.',
        `Discord Gateway failures reached ${gatewayFailureCount} consecutive attempts.`,
        `Reason: ${String(reason || 'unknown').slice(0, 180)}`,
        'The Durable Object watchdog will keep reconnecting. No public Discord message was sent.',
      ].join('\n'))
      if (sent) await this.record({ gatewayAlertSentAt: now })
    }
  }

  async maybeSendGatewayRecovery() {
    if (!this.statusRecord.gatewayAlertSentAt) return
    const sent = await this.sendOwnerDm([
      '✓ Aimmaxer private support listener recovered.',
      'The Discord Gateway is connected again and the listener is accepting mentions.',
      'No public Discord message was sent.',
    ].join('\n'))
    if (sent) await this.record({ gatewayAlertSentAt: null })
  }

  clearHeartbeat() {
    if (this.heartbeatTimer) clearInterval(this.heartbeatTimer)
    this.heartbeatTimer = null
  }

  clearHeartbeatTimeout() {
    if (this.heartbeatTimeout) clearTimeout(this.heartbeatTimeout)
    this.heartbeatTimeout = null
  }

  clearReconnect() {
    if (this.reconnectTimer) clearTimeout(this.reconnectTimer)
    this.reconnectTimer = null
  }

  runInContext(promise) {
    const waitUntil = this.ctx?.waitUntil
    if (typeof waitUntil === 'function') waitUntil.call(this.ctx, promise.catch(() => {}))
    else promise.catch(() => {})
  }

  async record(patch) {
    await this.hydrateStatus()
    this.statusRecord = { ...this.statusRecord, ...patch, updatedAt: Date.now() }
    await this.ctx.storage.put('status', this.statusRecord)
  }

  async hydrateStatus() {
    if (this.statusLoaded) return
    const stored = await this.ctx.storage.get('status')
    if (stored && typeof stored === 'object') this.statusRecord = { ...this.statusRecord, ...stored }
    this.statusLoaded = true
  }
}

// The Gateway singleton can keep a WebSocket open across Worker deployments.
// Keep the outage monitor in a separate fresh Durable Object so health alerts
// do not depend on the lifetime of that socket or its class instance.
export class AimmaxerTicketsMonitor extends AimmaxerQaGatewayV2 {
  async fetch(request) {
    const url = new URL(request.url)
    if (url.pathname === '/check-tickets' && request.method === 'POST') {
      await this.ctx.storage.put('shouldRun', true)
      await this.ctx.storage.setAlarm(Date.now() + WATCHDOG_ALARM_MS)
      return json(await this.checkTicketsHealth())
    }
    return json({ ok: false, error: 'not_found' }, 404)
  }

  async alarm() {
    if ((await this.ctx.storage.get('shouldRun')) !== true) return
    await this.ctx.storage.setAlarm(Date.now() + WATCHDOG_ALARM_MS)
    try {
      await this.checkTicketsHealth()
    } catch (error) {
      console.error('[tickets-monitor] alarm failed:', String(error?.message || error).slice(0, 240))
    }
  }
}

async function sendAnswer(env, message, question) {
  const answer = answerAimmaxerQuestion(question)
  const payload = {
    embeds: [{
      title: `🎯 ${answer.title}`,
      description: String(answer.description || '').slice(0, 4_096),
      color: 0xed1c24,
      footer: { text: 'Maxxtopia · Aimmaxer support' },
    }],
    allowed_mentions: { parse: [], replied_user: false },
    message_reference: {
      message_id: String(message.id),
      fail_if_not_exists: false,
    },
  }

  return sendDiscordMessage(env, message.channel_id, payload)
}

async function sendRateLimitNotice(env, message) {
  return sendDiscordMessage(env, message.channel_id, {
    embeds: [{
      title: '⏳ Maxx is handling several questions',
      description: 'Please try that again in about a minute. A different question can still be asked after the current reply window clears.',
      color: 0xed1c24,
      footer: { text: 'Maxxtopia · Aimmaxer support' },
    }],
    allowed_mentions: { parse: [], replied_user: false },
    message_reference: {
      message_id: String(message.id),
      fail_if_not_exists: false,
    },
  })
}

async function sendDiscordMessage(env, channelId, payload) {
  const headers = {
    Authorization: `Bot ${String(env.DISCORD_BOT_TOKEN)}`,
    'content-type': 'application/json',
    'user-agent': 'MaxxtopiaAimmaxerQA/1.0',
  }
  const endpoint = `${DISCORD_API}/channels/${encodeURIComponent(channelId)}/messages`
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers,
        body: JSON.stringify(payload),
      })
      if (response.ok) return { ok: true, status: response.status }
      const retryable = response.status === 429 || response.status >= 500
      if (retryable && attempt === 0) {
        const retryAfter = Number(response.headers.get('retry-after') || 0)
        await delay(Math.min(5_000, Math.max(500, Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter * 1_000 : 500)))
        continue
      }
      return { ok: false, status: response.status, error: `Discord message API returned HTTP ${response.status}` }
    } catch (error) {
      return { ok: false, error: String(error?.message || 'Discord message request failed').slice(0, 200) }
    }
  }
  return { ok: false, error: 'Discord message request exhausted its retry' }
}

function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds))
}

function extractQuestion(content, botId) {
  const escaped = String(botId).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return normalizeAimmaxerQuestion(String(content || '').replace(new RegExp(`<@!?${escaped}>`, 'g'), ''))
}

function getGateway(env) {
  if (!env.AIMMAXER_QA) throw new Error('AIMMAXER_QA Durable Object binding is missing')
  return env.AIMMAXER_QA.getByName('singleton')
}

function getTicketsMonitor(env) {
  if (!env.AIMMAXER_MONITOR) throw new Error('AIMMAXER_MONITOR Durable Object binding is missing')
  return env.AIMMAXER_MONITOR.getByName('singleton')
}

function internalRequest(path, method = 'GET') {
  return new Request(`https://internal${path}`, { method })
}

function controlAuthorized(request, env) {
  const expected = String(env.QA_CONTROL_TOKEN || '')
  const actual = String(request.headers.get('authorization') || '')
  return Boolean(expected) && actual === `Bearer ${expected}`
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
  })
}
