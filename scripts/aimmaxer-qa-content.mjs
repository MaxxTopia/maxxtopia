/**
 * Editable, deterministic Aimmaxer support content for Maxx Bot.
 *
 * Keep this file limited to truthful product guidance. It must not contain
 * bot tokens, payment credentials, license keys, or private customer data.
 */

// These values use the existing fixed conversion convention for the current
// USD plans. Keep the USD amounts alongside the EUR display so Maxx does not
// invent a live exchange-rate quote.
export const AIMMAXER_EUR_PRICES = Object.freeze({
  day: '€4.36',
  week: '€10.47',
  month: '€17.45',
  lifetime: '€209.40',
})

export const AIMMAXER_USD_PRICES = Object.freeze({
  day: '$5.00',
  week: '$12.00',
  month: '$20.00',
  lifetime: '$240.00',
})

const MAX_QUESTION_LENGTH = 800

export function normalizeAimmaxerQuestion(question) {
  return String(question || '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, MAX_QUESTION_LENGTH)
}

function compactText(value) {
  return ` ${String(value || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()} `
}

function hasAny(text, words) {
  const compact = compactText(text)
  return words.some((word) => compact.includes(compactText(word)))
}

/**
 * Add or edit an entry here. `matches` are lowercase fragments that route a
 * question to the answer. Punctuation, hyphens, and extra spaces are ignored.
 * Entries are checked from top to bottom, so put a more specific topic above
 * a broad one.
 */
export const AIMMAXER_QA_ENTRIES = Object.freeze([
  {
    id: 'how-to-ask',
    matches: ['how do i talk', 'how can i talk', 'how do i ask', 'how can i ask', 'ask maxx', 'ping maxx', 'ping the bot', 'what can you ask', 'what can you answer', 'what do you answer', 'how does maxx work'],
    title: 'How to ask Maxx Bot',
    description: 'You do not need exact wording. Mention **@Maxx** and ask naturally, such as `@Maxx price?`, `@Maxx what capture cards work?`, or `@Maxx what do I need?` For setup help, include your Windows version and device model; for a bug, use **#bugs**. I answer direct mentions in this private channel and ignore messages that expose keys, payment details, or private credentials.',
  },
  {
    id: 'pricing',
    matches: ['price', 'prices', 'pricing', 'cost', 'how much', 'what does it cost', 'plans', 'plan price', 'day price', 'week price', 'month price', 'lifetime price', 'eur', 'euro', 'usd'],
    title: 'Aimmaxer pricing',
    description: [
      `**Day** ${AIMMAXER_EUR_PRICES.day} · **${AIMMAXER_USD_PRICES.day} USD**`,
      `**Week** ${AIMMAXER_EUR_PRICES.week} · **${AIMMAXER_USD_PRICES.week} USD**`,
      `**Month** ${AIMMAXER_EUR_PRICES.month} · **${AIMMAXER_USD_PRICES.month} USD**`,
      `**Lifetime** ${AIMMAXER_EUR_PRICES.lifetime} · **${AIMMAXER_USD_PRICES.lifetime} USD**`,
      '',
      'Prices are shown in **EUR** with the current fixed **USD equivalent** beside each plan. These are plan amounts, not a live exchange-rate quote. The private V2 checkout presentation is available for testing; payment providers remain off until verified payment and fulfillment tests pass.',
    ].join('\n'),
  },
  {
    id: 'checkout',
    matches: ['buy', 'purchase', 'checkout', 'pay', 'cash app', 'cashapp', 'venmo', 'zelle', 'bitcoin', 'btc', 'crypto', 'place an order', 'get a key'],
    title: 'How checkout works',
    description: [
      'Choose a plan, choose a payment method, and follow the checkout instructions for the exact EUR total.',
      '',
      'A key is sent only after the payment is verified. The preview is private and does not take payment yet. Never send a payment screenshot, seed phrase, or key in chat as proof.',
    ].join('\n'),
  },
  {
    id: 'expiry',
    matches: ['expire', 'expired', 'expiry', 'duration', 'how long', 'time left', 'timer', 'ran out', 'when does it end', 'how long do i have'],
    title: 'Key timer and plans',
    description: 'The key’s timer starts the second you activate it to open the menu. Available plans are day, week, month, and lifetime. Access ends when that plan runs out, even if the app stays open.',
  },
  {
    id: 'hwid',
    matches: ['hwid', 'hardware id', 'hardware change', 'machine', 'pc change', 'computer change', 'reset my pc', 'new pc', 'change pc'],
    title: 'Machine binding',
    description: 'Aimmaxer is designed to bind the first successful activation to that machine. A legitimate hardware change or reset requires owner/support review.',
  },
  {
    id: 'keys',
    matches: ['key', 'license', 'activate', 'activation', 'claim', 'code', 'discord id', 'who claimed'],
    title: 'Keys and activation',
    description: 'Once verified fulfillment is enabled, a key is tied to the buyer’s Discord ID when claimed and then bound to the first activated machine. The service tracks claim status, duration, HWID, expiry, and revocation server-side.',
  },
  {
    id: 'troubleshooting-performance',
    matches: ['fps drops when targets appear', 'fps drops when facing targets', 'fps lower facing targets', 'fps when facing targets', 'fps went from', 'fps goes from', 'fps drops facing targets', 'fps falls when facing targets', 'fps goes down when facing targets', 'fps drops when looking at targets', 'fps drops when targets are visible', 'low fps when targets are visible', 'fps tanks', 'fps tanked', 'performance drops with targets', 'performance drop when targets', 'low fps with targets', 'detection drops fps', 'runtime slows when targets', 'fps drops during detection'],
    title: 'Performance drops during detection',
    description: 'First separate preview rate from runtime performance: live preview, labels, aim markers, and outline can add UI work, but they are not required for detection. Turn preview off and test with one model; if runtime remains slow, fully close OBS or Streamlabs and check the Device capture method and resolution. If only the preview is slow, lower its preview-FPS slider (15-60) and disable labels, markers, or outline; that changes the diagnostic display, not the detector target rate. If the Aimmaxer status FPS still falls with preview off, report both numbers and a screenshot in **#bugs**.',
  },
  {
    id: 'troubleshooting-fps',
    matches: ['fps 0', '0 fps', 'zero fps', 'fps is 0', 'fps is zero', 'fps is low', 'fps low', 'low fps', 'low frame rate', 'frame rate low', 'low frames', 'dropped frames', 'dropped fps', 'fps drop', 'fps drops', 'capture fps', 'runtime fps', 'preview fps', 'fps stuck', 'stuck at 0', 'capture stalled', 'capture freezing', 'runtime looping', 'runtime is looping', 'runtime keeps looping', 'runtime loop', 'runtime restarting', 'runtime keeps restarting', 'runtime restart', 'capture restart loop', 'capture restarting', 'source restart loop'],
    title: 'FPS / capture troubleshooting',
    description: 'If the runtime has just launched, give the capture graph a few seconds to warm up; an initial 0 can be temporary. If it stays at 0 or is much lower, fully close OBS, Streamlabs, and other capture or preview apps, including minimized or tray copies, then start Aimmaxer by itself. An unchecked OBS source does not guarantee that the capture device is free. In Device, confirm the intended card, resolution, and capture method; do not compare the menu status FPS with the game FPS. If the runtime keeps restarting or looping, stop it and relaunch with only Aimmaxer using the intended capture card, then capture the first restart/error line. If it is still low, send the selected device, resolution, target FPS, Aimmaxer version, Windows version, and a Device-tab screenshot in **#bugs**. Never send a license key or private credentials.',
  },
  {
    id: 'troubleshooting-device-route',
    matches: ['hardware makcu still says', 'hardware makcu status', 'hardware makcu remote play', 'makcu mode remote play', 'remote play status in makcu', 'link status says remote play'],
    title: 'Hardware MAKCU route status',
    description: 'When Hardware MAKCU is selected, Remote Play-only status text should not be treated as the MAKCU health signal. Confirm that Windows detects the MAKCU, the selected backend is Hardware MAKCU, and the COM/link/bind status belongs to that route. If the UI still shows a Remote Play error while the hardware path is selected, report the backend selector and Device-tab screenshot in **#bugs** so the route-specific status can be corrected.',
  },
  {
    id: 'troubleshooting-remote-play',
    matches: ['remote play disconnected', 'remote play disconnects', 'remote play connects twice', 'two remote play messages', 'connected twice', 'duplicate remote play', 'chiaki disconnected', 'chiaki bridge', 'ps5 session offline', 'ps5 bridge', 'prepare connect ps5', 'prepare + connect ps5', 'arm controller transport', 'controller transport disarmed', 'keyboard disconnected'],
    title: 'PS5 Remote Play / Chiaki troubleshooting',
    description: 'The PS5/Chiaki controller route is session-sensitive. Close every other Remote Play or Chiaki client, return the PS5 to its Home screen, wait about 10 seconds, connect the DualSense to this PC with a USB data cable, and use **Prepare + Connect PS5** once. Two connection notices usually mean more than one session attempt or a stale session, so wait for one confirmed green session instead of clicking repeatedly. Wait for a green PS5 session before arming Controller Transport; keep keyboard/mouse capture off until the controller route is stable. If it turns red or disconnects, do not repeatedly arm it: run the reconnect flow once and capture the exact status or error. Both devices must be on the same network, and this route is experimental unless the current build documents it as verified. Report the screenshot and whether the disconnect happened before or after arming in **#bugs**.',
  },
  {
    id: 'troubleshooting-controller-aim',
    matches: ['native aim assist', 'controller aim assist', 'aim assist on controller', 'controller aim assist active', 'native assist'],
    title: 'Controller aim-assist routing',
    description: 'Native in-game aim assist is controlled by the game and its own controller settings; Aimmaxer correction is a separate output layer. Do not assume the two are automatically stacked in every game or input route. Verify in offline practice with correction off, then on, while keeping the same sensitivity and controller path. Report the game, input route, whether the controller is recognized normally, and whether the behavior changes only when correction is enabled in **#bugs**.',
  },
  {
    id: 'troubleshooting-controller',
    matches: ['controller buttons not working', 'controller button not working', 'dualsense not working', 'dualsense buttons', 'controller input missing', 'controller input drops', 'multiple buttons', 'pressing l2 and r2', 'l2 and r2', 'l2 r2 x', 'does not register jump', 'jump not working', 'x button not working', 'ads stuck', 'stuck ads', 'aim toggle always on', 'toggle latch', 'hold bind', 'hold instead of latch', 'toggle is latched', 'toggle stuck', 'controller combo', 'button combo'],
    title: 'Controller-input troubleshooting',
    description: 'For controller-only input, test transport before tuning Aimmaxer: with the PS5 session green, arm Controller Transport once, keep keyboard/mouse capture off, and verify a normal button and analog input on the PS5 Home screen. If a combo such as L2 + R2 + X drops X or ADS stays held, disarm with Controller Panic, reconnect the controller, and test the same combo before re-enabling correction. Do not use the same physical bind for an aim hold/latch and trigger gate while diagnosing; a hold bind should be held, not latched. Include the exact combo and whether it fails on the PS5 Home screen or only in-game in **#bugs**.',
  },
  {
    id: 'troubleshooting-aim-stability',
    matches: ['aim shaking', 'aim shake', 'aim shakes', 'aim jitter', 'aim jittery', 'aim oscillates', 'aim sways', 'shaky aim', 'tracking behind', 'not following target', 'not following the target', 'loses target', 'loses the target', 'losing target', 'lock on not working', 'lock-on not working', 'aim always on', 'aim dragging', 'mouse behind target', 'trailing target', 'hipfire shake', 'hip fire shake', 'aim spazzing'],
    title: 'Aim tracking and stability',
    description: 'Separate detection from correction: use Live Model Preview to confirm the target box follows the target, then change one Aim control at a time. If the box is stable but correction jitters or circles near the target, lower strength or response, or increase smoothing slightly, and save a known-good profile. If fast targets are left behind, test prediction or response one change at a time. Confirm the correct input route and do not retune while a PS5 Remote Play session is being armed. Report whether it happens at hip-fire, ADS, or both, plus the model, capture resolution, and status FPS in **#bugs**.',
  },
  {
    id: 'troubleshooting-trigger',
    matches: ['triggerbot not working', 'trigger bot not working', 'trigger not working', 'trigger feature not working', 'triggerbot gate', 'trigger gate', 'gate hold', 'triggerbot gate hold', 'triggerbot always on', 'trigger bot always on', 'triggerbot is always on', 'trigger bot is always on', 'always on but not shooting', 'triggerbot not shooting', 'triggerbot shoots behind', 'triggerbot only head', 'triggerbot body shot'],
    title: 'Trigger-feature troubleshooting',
    description: 'Trigger behavior depends on a live target box, confidence or NMS filters, selected hitbox, fire mode, and the active hold or toggle gate. Test with a visible target and one gate at a time; do not bind the aim-correction toggle and trigger gate to the same physical button while diagnosing. If it fires behind a target or only reacts to heads, check the target box and hitbox before changing interval or burst values. If Always On is enabled but no shot occurs, first confirm detections are passing local filters and the output route is healthy; include a preview screenshot and exact settings in **#bugs**.',
  },
  {
    id: 'troubleshooting-self-mask',
    matches: ['self mask not working', 'self-mask not working', 'self mask wrong', 'self-mask wrong', 'self mask not saving', 'self-mask not saving', 'self mask moved', 'self-mask moved', 'self mask incorrect', 'self-mask incorrect', 'still detects me', 'detecting me as enemy'],
    title: 'Self-mask troubleshooting',
    description: 'Check the mask against the same game, profile, capture resolution, and ROI used during detection. Draw it over the correct area in Live Model Preview and verify that the local-filtered count or target box changes before saving the profile. If the capture resolution, ROI, or crop changed, recreate and save the mask in that geometry, then reload the same profile to confirm it persists. If you are still detected, post the preview screenshot, profile name, and whether the ROI changed in **#bugs**.',
  },
  {
    id: 'preview-metrics',
    matches: ['what does pass mean', 'what is pass', 'what does pass and', 'pass and px', 'what does px mean', 'what is px', 'what does 2.3k px mean', 'what does 2.3kpx mean', 'box area', 'detection label', 'mean confidence', 'nms', 'local filtered', 'full body outline', 'head box', 'outline box', 'aim marker', 'preview metrics', 'what do the numbers mean'],
    title: 'Live-preview metrics',
    description: 'In Live Model Preview, confidence is the model score for a detected box, px² is that box area in pixels squared, PASS means the detection passed the current local filters, and FILTERED means it was rejected by those filters. NMS removes overlapping duplicate boxes; it may show no visible effect when only one box remains. A full-body outline is the model box, while the aim marker shows the selected aim point inside it. These are diagnostic indicators, not proof that aim or output is active.',
  },
  {
    id: 'troubleshooting-preview',
    matches: ['preview boxes not showing', 'preview boxes are not showing', 'boxes not showing', 'boxes are not showing', 'labels not showing', 'labels are not showing', 'aim markers not showing', 'aim markers are not showing', 'show labels', 'show aim markers', 'separate labels', 'separate aim markers', 'color code preview', 'color coded numbers', 'black bars in preview', 'black sides preview', 'preview sidebars', 'preview covered', 'bar covers view', 'top bar covers', 'preview bar', 'preview unresponsive', 'live preview unresponsive', 'preview fullscreen', 'fullscreen preview', 'full screen it', 'fullscreen it', 'outline not showing', 'outline color'],
    title: 'Live-preview troubleshooting',
    description: 'The live preview is a diagnostic view of the capture feed. Fullscreen can change the panel layout, but it should not stretch the true capture aspect ratio. Black sidebars are normally letterboxing when the panel and feed aspect ratios differ. Use the separate Labels, Aim Markers, and Outline controls to reduce clutter; if the preview freezes, stop it, confirm runtime FPS is healthy with preview off, then restart it. Report whether the feed is visible and whether boxes are present in **#bugs**.',
  },
  {
    id: 'troubleshooting-ui',
    matches: ['menu laggy', 'menu feels laggy', 'dragging menu', 'dragging the menu', 'ui lag', 'menu unresponsive', 'menu became unresponsive', 'menu freezes', 'interface lag', 'window unresponsive', 'menu slow'],
    title: 'Menu and preview responsiveness',
    description: 'Separate the UI from detector performance: stop Live Model Preview and confirm the runtime FPS with the preview off. If the menu becomes responsive again, reduce preview FPS and turn off labels, aim markers, outline, or fullscreen while tuning; those controls affect the diagnostic display. Close other capture previews or overlays and avoid changing many controls while the runtime is restarting. If the UI is still unresponsive with preview off, report the last control clicked, whether runtime FPS stayed normal, and a screenshot in **#bugs**.',
  },
  {
    id: 'troubleshooting-capture',
    matches: ['capture card not working', 'capture card not detected', 'capture card missing', 'capture card disappeared', 'capture card not visible', 'capture not visible', 'capture device missing', 'card not listed', 'capture source list looping', 'capture source enumeration loop', 'capture device list keeps refreshing', 'capture card issue', 'capture card problem', 'capture card no signal', 'capture no signal', 'no video', 'black screen', 'capture feed', 'capture source'],
    title: 'Capture troubleshooting',
    description: 'First confirm Windows sees the capture card, the gaming PC is sending HDMI to it, and Aimmaxer is using the correct video device, resolution, and capture area. If the card disappeared from the list, close other capture apps, unplug and reconnect the card once, then rescan the Device list before rebooting the PC. Recheck the physical HDMI path before changing other settings. If the feed is still blank or unstable, report the exact card model, selected method, resolution, Aimmaxer version, Windows version, and the error in **#bugs**.',
  },
  {
    id: 'capture-cards',
    matches: ['capture card', 'capture cards', 'capture-card compatibility', 'capture device', 'hdmi capture', 'video capture', 'which capture'],
    title: 'Capture-card support',
    description: 'Most capture cards should work when Windows exposes a stable video source at the needed resolution and frame rate. Compatibility is still being tested across more models, so every card is not guaranteed yet. If you are unsure, ask with the exact model before buying.',
  },
  {
    id: 'troubleshooting-device',
    matches: ['makcu not detected', 'makcu not working', 'device not detected', 'device not working', 'input not working', 'mouse output not working', 'com port', 'serial port', 'usb device issue', 'hardware makcu issue', 'hardware makcu remote play', 'makcu mode remote play', 'remote play status in makcu', 'link status says remote play', 'udp device not working'],
    title: 'Device troubleshooting',
    description: 'Open the Device tab and check the selected backend, capture method, COM port, link status, and bind status. For Hardware MAKCU, confirm Windows has enumerated the device and that another program is not holding the serial port, then use the app’s reconnect/test controls. When Hardware MAKCU is selected, Remote Play-only status text should not be treated as the MAKCU health signal; confirm the MAKCU detected/connected state and report the selected backend if the UI shows the wrong route. UDP, controller, and PS5 routes shown in the menu are experimental unless your current build has verified them. If it still fails, report the exact device, COM port, Windows version, Aimmaxer version, and status text in **#bugs**.',
  },
  {
    id: 'troubleshooting-model',
    matches: ['model not loading', 'model not working', 'model not detected', 'wrong model', 'game not detected', 'game model issue', 'model assignment issue', 'model catalog issue', 'model download issue', 'model build failed'],
    title: 'Model troubleshooting',
    description: 'In Models, select the game first, choose a matching model, and check its status before assigning it. Installed, tested, and untested labels describe catalog state—they are not a guarantee of accuracy or current-game compatibility. If a model will not load or build, report the game, model name, status text, Aimmaxer version, and Windows version in **#bugs**.',
  },
  {
    id: 'troubleshooting-profile',
    matches: ['profile not saving', 'profile not loading', 'profile not working', 'loadout not saving', 'loadout not loading', 'profile issue', 'loadout issue', 'quick profile not working'],
    title: 'Profile troubleshooting',
    description: 'In Profiles, select the game, use **Save Current**, and confirm the loadout appears before trying **Load**, **Rename**, **Assign**, or a quick switch. Keep one known-good profile per game while testing changes. If a profile disappears, will not save, or loads the wrong game, report the game, loadout name, Aimmaxer version, and exact steps in **#bugs**.',
  },
  {
    id: 'troubleshooting-target',
    matches: ['triggerbot not working', 'trigger bot not working', 'trigger not working', 'trigger feature not working', 'anti recoil not working', 'anti-recoil not working', 'self mask not working', 'self-mask not working', 'target setting not working', 'target feature not working', 'hold auto click not working'],
    title: 'Target-feature troubleshooting',
    description: 'Confirm the correct game, model, profile, keybind, and Target-tab toggle are active, then test one feature at a time. Trigger, anti-recoil, self-mask, and hold-auto-click options can depend on the selected build and game; the menu showing a control does not prove every combination is verified. If one feature still fails, report the exact toggle, keybind, game, model, version, and reproduction in **#bugs**.',
  },
  {
    id: 'troubleshooting-aim',
    matches: ['aim not working', 'aim feature not working', 'aim settings not working', 'aim setting not working', 'aim issue', 'fov not working', 'fov issue', 'fov setting not working', 'smoothing not working', 'prediction not working', 'aim point not working'],
    title: 'Aim-feature troubleshooting',
    description: 'Confirm the correct game, model, profile, and Aim-tab toggle are active, then change one setting at a time so the effect is identifiable. Check that the capture feed and input route are healthy before tuning FOV, smoothing, strength, prediction, or aim-point controls. If the feature still fails, report the exact setting, game, model, version, and reproduction in **#bugs**.',
  },
  {
    id: 'troubleshooting-startup',
    matches: ['stuck loading', 'loading screen stuck', 'startup not working', 'desktop shortcut missing', 'shortcut not working', 'initialization stuck', 'practice runtime not starting', 'runtime not starting'],
    title: 'Startup troubleshooting',
    description: 'The current preview shows an automatic desktop shortcut and an initialization/loading screen before the runtime starts. Loading time can vary with the machine, capture device, and model, so Maxx should not promise an exact 30 seconds. If startup hangs, note the last visible stage, selected device/model, Aimmaxer version, and Windows version in **#bugs**.',
  },
  {
    id: 'aim-settings',
    matches: ['what does aim do', 'what does the aim setting do', 'what does aim setting do', 'what are aim settings', 'aim settings', 'aim setting', 'what does fov do', 'what does the fov do', 'what is fov', 'what is the fov', 'fov meaning', 'fov setting', 'fov option', 'fov control', 'field of view', 'smoothing setting', 'strength setting', 'prediction setting', 'aim point', 'close aim', 'far response'],
    title: 'Aim settings',
    description: 'The Aim tab is for aim configuration such as FOV, smoothing, strength, prediction, aim point, close-aim behavior, and far-response controls shown in the current menu. FOV is the radius around the crosshair that the selected build considers for its aim processing; a larger radius covers more of the screen and a smaller radius is more limited. These controls change how the selected build processes a supported game; they are not a guarantee of a particular result. Use a saved profile and change one setting at a time while the correct game and model are active.',
  },
  {
    id: 'target-settings',
    matches: ['what does target do', 'what are target settings', 'target settings', 'what does trigger do', 'what does the trigger do', 'what is trigger', 'what is the trigger', 'trigger setting', 'trigger option', 'trigger control', 'triggerbot', 'trigger bot', 'anti recoil', 'anti-recoil', 'self mask', 'self-mask', 'stick radius', 'switch delay', 'target hitbox', 'target priority', 'hold auto click'],
    title: 'Target settings',
    description: 'The Target tab contains target and trigger controls shown in the current menu. Trigger controls govern when the optional trigger feature reacts to a detected target, with settings such as trigger key/fire mode, burst and interval, hitbox, and confidence. The tab also includes optional anti-recoil compensation and self-mask/target exclusion. Exact behavior and availability can vary by game, model, and build, so treat experimental controls as unverified until tested in your setup.',
  },
  {
    id: 'models',
    matches: ['what does models do', 'what does the models tab do', 'what are model settings', 'detection model', 'model library', 'game model', 'model picker', 'model catalog', 'onnx model', 'assign a model', 'choose a model', 'model status'],
    title: 'Models',
    description: 'The Models tab lets you choose a game, inspect the available detection-model catalog, and assign a model to that game. The catalog can include installed, tested, and untested entries; those labels are useful status hints, not a promise that every model works for every current game build. If you need a model, ask with the game name and the status you see.',
  },
  {
    id: 'device-settings',
    matches: ['what does device do', 'what does the device tab do', 'what are device settings', 'device settings', 'capture method', 'roi width', 'roi height', 'hardware makcu', 'udp device', 'controller pc', 'ps5 remote play', 'controller transport'],
    title: 'Device settings',
    description: 'The Device tab controls the output/input route, capture method and region, and the selected device backend. The current menu shows Hardware MAKCU with COM-port, link, and bind status; UDP, controller, and PS5 routes are shown as experimental options unless verified in the current build. Exact requirements vary by setup, so include the device and status text when asking for help.',
  },
  {
    id: 'profiles',
    matches: ['what does profiles do', 'what does the profile tab do', 'what are profile settings', 'profile settings', 'save profile', 'load profile', 'save current', 'loadout', 'quick profile', 'rainbow mode', 'rainbow aura', 'profile per game'],
    title: 'Profiles',
    description: 'The Profiles tab is for saving, loading, renaming, deleting, exporting, and importing loadouts, then assigning one to a game or using a quick profile switch. A profile can preserve per-game settings and the menu also shows a rainbow-aura option. Save a known-good profile before experimenting so you can return to it.',
  },
  {
    id: 'menu-overview',
    matches: ['what does the menu do', 'what do the tabs do', 'what are the tabs', 'explain the menu', 'aimmaxer menu', 'aimmaxer settings', 'what does x setting do', 'what does this setting do', 'what does this option do'],
    title: 'Aimmaxer menu overview',
    description: 'The menu is organized into **Aim** (aim configuration), **Target** (target/trigger options), **Models** (game-model selection and assignment), **Device** (capture and input route), and **Profiles** (saved per-game loadouts). Ask for the exact tab and setting name if you want a focused explanation; experimental controls may not be verified on every build or game.',
  },
  {
    id: 'devices',
    matches: ['what devices', 'what device', 'what device works', 'which device works', 'what device do i need', 'which device do i need', 'what aim device', 'which aim device', 'aim device', 'what input device', 'input device', 'what do i need', 'what hardware', 'hardware do i need', 'requirements', 'second pc', 'gaming pc', 'controller', 'makcu', 'usb setup', 'pc setup'],
    title: 'What you need',
    description: 'The normal setup uses a gaming PC, a second Windows PC running Aimmaxer, an HDMI connection from the gaming PC into a capture card, and the supported USB input device used by your build. The current Device panel is built around the Hardware MAKCU route. Exact hardware can vary by setup, so ask with your capture-card and input-device model if you are unsure.',
  },
  {
    id: 'setup',
    matches: ['how do i set up', 'how can i set up', 'setup guide', 'no signal', 'not detecting', 'capture not working', 'black screen', 'connection issue'],
    title: 'Setup help',
    description: 'Start with the two-PC setup guide, confirm Windows sees the capture card, select the correct video device in Aimmaxer, and check that the gaming PC is sending HDMI to it. If it still fails, report the exact error, Aimmaxer version, Windows version, and device model in **#bugs**.',
  },
  {
    id: 'bugs',
    matches: ['bug', 'error', 'broken', 'not work', 'does not work', "doesn't work", 'doesn’t work', 'crash', 'issue', 'problem', 'fails', 'failure'],
    title: 'Report a bug',
    description: 'Please report Aimmaxer bugs in **#bugs** with the exact error, Aimmaxer version, Windows version, device model, and a screenshot or short reproduction. Do not include your license key, payment details, seed phrase, or private credentials. For an account-specific problem, include only your order reference or Discord ID.',
  },
])

export function answerAimmaxerQuestion(question) {
  const normalized = normalizeAimmaxerQuestion(question)
  const text = normalized.toLowerCase()

  if (!normalized) {
    return {
      id: 'empty',
      title: 'Ask an Aimmaxer question',
      description: 'Mention Maxx Bot with a question about pricing, checkout, activation, hardware, setup, expiry, or troubleshooting.',
    }
  }

  const match = AIMMAXER_QA_ENTRIES.find((entry) => hasAny(text, entry.matches))
  if (match) return match

  // Keep unknown-but-well-formed setting questions useful without pretending
  // that Maxx knows a control that is not in the reviewed answer map.
  const compactQuestion = compactText(text).trim()
  if (/^what does (?:the )?.+ (?:setting|option|toggle|control) do$/.test(compactQuestion)) {
    return AIMMAXER_QA_ENTRIES.find((entry) => entry.id === 'menu-overview')
  }

  return {
    id: 'fallback',
    title: 'Aimmaxer support',
    description: 'I can answer questions about Aimmaxer pricing, checkout, activation, machine binding, expiry, capture cards, devices, menu tabs, Aim/Target/Models/Device/Profile settings, setup, FPS and preview diagnostics, PS5 Remote Play, controller input, and feature troubleshooting. Ask naturally—exact wording is not required—and never post a key or payment secret in chat.',
  }
}
