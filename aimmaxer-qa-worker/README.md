# Aimmaxer hosted Q&A listener

This Worker keeps Maxx Bot's narrow `@Maxx` support listener online for the
private Aimmaxer V2 channel. It uses one Durable Object as a singleton, keeps
one Discord Gateway connection, resumes when possible, reconnects after
transient failures, and has a persistent five-minute watchdog alarm.

It only reads direct mentions in the configured guild and the Aimmaxer parent
channel or a private thread whose parent is that channel. The parent can stay
read-only while each customer receives a separate private support thread. It
ignores bot authors and all other messages, answers from the deterministic content in
`../scripts/aimmaxer-qa-content.mjs`, does not call an AI provider, and never
stores question text or private customer data. Duplicate questions are suppressed
for a short window, while a different follow-up question from the same user is
answered normally. A bounded Discord retry handles transient 429/5xx responses.

## Secrets

Set these from this directory with Wrangler. Never put either value in source
control or a URL:

```text
DISCORD_BOT_TOKEN
QA_CONTROL_TOKEN
```

`QA_CONTROL_TOKEN` is only for the owner-only start/stop/status routes. The
owner starts the listener once; its Durable Object alarm keeps checking it
without needing a local PC or an account-level cron trigger.

## Deploy

```text
npx wrangler deploy --dry-run --config wrangler.toml
npx wrangler deploy --config wrangler.toml
npx wrangler secret put DISCORD_BOT_TOKEN --config wrangler.toml
npx wrangler secret put QA_CONTROL_TOKEN --config wrangler.toml
```

The public health URL is:

```text
https://aimmaxer-qa.maxxtopia.workers.dev/health
```

Owner control uses `Authorization: Bearer <QA_CONTROL_TOKEN>` with `GET
/admin/status`, `POST /admin/start`, and `POST /admin/stop`.

The admin status record includes the last direct mention, last successful reply,
reply-failure count, and Gateway reconnect count. Repeated Gateway or reply
failures trigger a private owner DM to `AIMMAXER_QA_OWNER_ID`; a later successful
connection/reply sends a recovery DM. Public Discord content is not changed by
these alerts.

The Discord application must have the Message Content Intent enabled and
permission to view the private channel and send messages. This listener is
separate from checkout. The Aimmaxer commerce Worker remains fail-closed until
provider verification, signed webhook, fulfillment, and real client tests are
complete.

## Editing answers

Edit `../scripts/aimmaxer-qa-content.mjs`, run the content checks from the root,
then deploy this Worker again. Users do not need to use exact questions: a
direct mention such as `@Maxx price?` is matched by topic words and returns the
pricing answer, including the fixed EUR and USD plan amounts. The current map
also covers the Aim, Target, Models, Device, and Profiles tabs, startup, and
feature-specific troubleshooting for FPS and capture contention, detection-time
performance drops, preview metrics and visuals, PS5 Remote Play/Chiaki,
controller input and hold/latch behavior, native controller aim-assist
expectations, self-mask, aim stability, trigger behavior, preview/UI
responsiveness, Hardware MAKCU versus Remote Play status, capture, device,
model, profile, Aim, and Target problems. Unknown wording gets a safe fallback;
add new phrases only after checking that the answer is still true for the
current build.
