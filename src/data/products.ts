import { installerUrlFor, releaseRegistry } from './release-registry';

// Direct deep link to the live Aimmaxxer V2 Discord channel. Visitors who are
// not in the server or do not have channel access still need the server invite.
export const AIMMAXXER_V2_CHANNEL_URL =
  'https://discord.com/channels/794160379767947264/1549976907901309028';

// Per-product waitlist: one Discord-OAuth click and the Maxx bot DMs the user
// the moment that product ships. Handled by the vip-worker (waitlist:* keys in
// VIP_CLAIMS); see optimizationmaxxing/vip-worker/worker.js.
const WAITLIST_BASE = 'https://optmaxxing-vip.maxxtopia.workers.dev/waitlist/start';
const waitlistUrl = (slug: string) => `${WAITLIST_BASE}?product=${slug}`;

export type ProductStatus = 'live' | 'preview' | 'beta' | 'waitlist' | 'soon' | 'dev';

export type DemoVariant = {
  src: string;       // 1080p mp4
  src720?: string;   // smaller mp4 served on mobile
  poster: string;    // still frame shown while loading + fallback
  hasAudio?: boolean; // false for clean app-capture tours with no soundtrack
};

/** Alternating full-width "Apple-style" story zone. LIVE products use these
 *  instead of the 3-col features card grid — one zone per feature with a
 *  visual that demonstrates the claim. */
export type ProductZone = {
  eyebrow: string;
  headline: string;
  body: string;
  visual:
    | { kind: 'image'; src: string; alt: string }
    | { kind: 'video'; src: string; src720?: string; poster: string; alt: string }
    | {
        kind: 'bars';
        bars: Array<{ label: string; value: string; ratio: number; accent?: string; emphasize?: boolean }>;
        caption?: string;
      }
    | {
        kind: 'chips';
        chips: Array<{ label: string; value: string; emphasize?: boolean }>;
        caption?: string;
      }
    | {
        kind: 'tiles';
        tiles: Array<{ label: string; value: string; mark?: string }>;
        caption?: string;
      };
};

export type Product = {
  slug: string;
  name: string;
  category: string;
  status: ProductStatus;
  version?: string;
  tagline: string;
  description: string;
  longDescription: string;
  features: { title: string; body: string }[];
  /** Optional full-width zones that replace the features grid on LIVE pages.
   *  When present, the page renders these instead of the card grid. SOON
   *  products keep the grid until they earn the bespoke treatment. */
  zones?: ProductZone[];
  stats?: { label: string; value: string }[];
  /** Massive headline number / phrase shown in display font above the
   *  tagline on the product hero. The "scroll-stopper" stat.
   *  `inline: true` renders it small — value sit beside the label at label
   *  size — instead of the giant display number (for stats like "0" where the
   *  giant treatment doesn't read as a flex). */
  heroStat?: { value: string; label: string; inline?: boolean };
  primaryCta: { label: string; href: string; external?: boolean };
  secondaryCta?: { label: string; href: string; external?: boolean; note?: string };
  /** Optional third download, rendered as a subtle link + note under the buttons.
   *  Used for opt-in add-ons most users don't need (e.g. the YouTube companion). */
  tertiaryCta?: { label: string; href: string; external?: boolean; note?: string };
  /** Optional companion surface promoted on the product page. */
  mobileCompanion?: { installerUrl: string; mobileUrl: string };
  glyph: string;
  /** SVG mark path under /logos/. If absent, ProductCard falls back to wordmark-only. */
  logo?: string;
  /** Small-size mark for the sidebar rail (24px). Use when the full logo is a
   *  detailed badge that turns to mush when shrunk — e.g. a bolt-only icon
   *  instead of the circular wordmark badge. Falls back to `logo`. */
  icon?: string;
  /** Suite-canon accent for sidebar + per-product highlights. */
  accentHex: string;
  /** Optional second accent. Where it's set, gradients run accentHex -> accent2Hex
   *  instead of mixing toward the suite cyan — which is how a product stops looking
   *  like the suite and starts looking like itself. */
  accent2Hex?: string;
  /** Optional accent used by the Updates feed when the primary product color is
   *  too close to another product's color at small sizes. */
  updateAccentHex?: string;
  /** Hero shot images under /screenshots/<slug>/. */
  screenshots?: string[];
  /** Optional demo video that replaces the static hero shot.
   *  If an array is provided, a random variant is picked client-side
   *  on each page load (rotates through edits). */
  demoVideo?: DemoVariant | DemoVariant[];
  /** External live build URL — for beta products that have a working site outside maxxtopia. */
  deployedUrl?: string;
  /** Step-by-step "How it works" walkthrough with real product screenshots.
   *  Renders the HowItWorks section on the product page — shows people how to
   *  actually use the tool, one numbered step + real screenshot at a time. */
  howItWorks?: {
    eyebrow?: string;
    heading?: { left: string; right: string };
    steps: { title: string; body: string; img: string; alt: string }[];
  };
};

export const products: Product[] = [
  {
    slug: 'optimizationmaxxing',
    name: 'Optimizationmaxxing',
    category: 'PC Tuning',
    status: 'live',
    version: releaseRegistry.optimizationmaxxing.version ?? undefined,
    tagline: 'One hundred tweaks. Zero placebos.',
    description:
      'A free Windows PC tuner for smoother games and more responsive play — with guided presets, plain-English explanations, before-and-after measurements, and a safe way back when a tweak is not right for your rig.',
    longDescription:
      "100 cataloged tweaks. 3.6 MB. One UAC prompt for a selected batch. Measure first, then keep only the changes your rig proves useful.",
    features: [
      {
        title: 'Sourced or it doesn\'t ship.',
        body: 'Every tweak cites a Microsoft Learn doc or vendor whitepaper. The other tuners don\'t print sources because they don\'t have any.',
      },
      {
        title: '6 curated presets. Or roll your own.',
        body: 'Esports, BR, Streamer, Frame Pacing, Network, and Asta — plus importable community packs. Experimental lanes are labeled instead of hidden.',
      },
      {
        title: 'One prompt. Recovery in view.',
        body: 'Whole batches sit behind one UAC. Snapshot-backed actions show their pre-state and recovery path; script actions refuse guessed restores. Undo isn\'t a paid tier.',
      },
      {
        title: 'Measure, then tune.',
        body: 'Live DPC sparkline. Latency probes. PCIe diagnostics. We show the before, the after, and what changed.',
      },
      {
        title: 'Knows your rig.',
        body: 'Detects CPU, RAM, OS, laptop or desktop. Hides everything that doesn\'t apply. No more squinting at irrelevant options.',
      },
      {
        title: '3.6 MB. Native.',
        body: 'Hone is 200 MB. Paragon is 81. Ours is 3.6 MB of Rust on Tauri 2. Opens in 200 ms.',
      },
    ],
    stats: [
      { label: 'Audited tweaks', value: '100' },
      { label: 'Curated presets', value: '6' },
      { label: 'Installer', value: '3.6 MB' },
      { label: 'Idle RAM', value: '~30 MB' },
    ],
    primaryCta: releaseRegistry.optimizationmaxxing.installerUrl
        ? { label: 'Download for Windows', href: releaseRegistry.optimizationmaxxing.installerUrl, external: true }
        : { label: 'Get it. Free.', href: '#download' },
    secondaryCta: releaseRegistry.optimizationmaxxing.releasePageUrl
        ? { label: 'Release notes', href: releaseRegistry.optimizationmaxxing.releasePageUrl, external: true }
        : { label: "What's new", href: '/updates' },
    glyph: '⚡',
    logo: '/logos/optimizationmaxxing.svg',
    accentHex: '#e25bff',
    screenshots: ['/screenshots/optimizationmaxxing/og.png'],
    demoVideo: [
      {
        src: '/screenshots/optimizationmaxxing/demo.mp4',
        src720: '/screenshots/optimizationmaxxing/demo-720.mp4',
        poster: '/screenshots/optimizationmaxxing/demo-poster.jpg',
      },
      {
        src: '/screenshots/optimizationmaxxing/demo-cut2.mp4',
        src720: '/screenshots/optimizationmaxxing/demo-cut2-720.mp4',
        poster: '/screenshots/optimizationmaxxing/demo-cut2-poster.jpg',
      },
      {
        src: '/screenshots/optimizationmaxxing/demo-cut3.mp4',
        src720: '/screenshots/optimizationmaxxing/demo-cut3-720.mp4',
        poster: '/screenshots/optimizationmaxxing/demo-cut3-poster.jpg',
      },
    ],
    heroStat: { value: '100', label: 'tweaks · zero placebos' },
    zones: [
      {
        eyebrow: '01 · The Audit',
        headline: "Every tweak prints its source.",
        body: 'Microsoft Learn doc. Vendor whitepaper. NVIDIA dev note. The other tuners don\'t cite because they can\'t. We open the citation in your browser before you flip the switch.',
        visual: {
          kind: 'video',
          src: '/screenshots/optimizationmaxxing/_v1_clips/02_f1_tweaks.mp4',
          poster: '/screenshots/optimizationmaxxing/_v1_clips/poster-02_f1_tweaks.jpg',
          alt: 'Tweak detail view with inline citation URL',
        },
      },
      {
        eyebrow: '02 · The Size',
        headline: "3.6 MB. Hone is 200.",
        body: 'Tauri-on-Rust ships smaller than your discord avatar. No Electron. No 300 MB Chromium binary. Opens in 200 ms.',
        visual: {
          kind: 'bars',
          bars: [
            { label: 'Hone.gg', value: '200 MB', ratio: 1.0 },
            { label: 'Paragon Tweaks', value: '81 MB', ratio: 0.405 },
            { label: 'Optimizationmaxxing', value: '3.6 MB', ratio: 0.018, emphasize: true },
          ],
          caption: 'Installer size · lower is better · 56× smaller than Hone',
        },
      },
      {
        eyebrow: '03 · The Undo',
        headline: "One UAC. Recovery in view.",
        body: 'Whole batches apply behind a single elevation prompt. Snapshot-backed actions preserve their pre-state; script actions show the exact recovery path and refuse a guessed restore.',
        visual: {
          kind: 'video',
          src: '/screenshots/optimizationmaxxing/_v1_clips/14_f9_realgains.mp4',
          poster: '/screenshots/optimizationmaxxing/_v1_clips/poster-14_f9_realgains.jpg',
          alt: 'Snapshot revert UI with timestamped pre-states',
        },
      },
      {
        eyebrow: '04 · The Presets',
        headline: "6 curated presets. Or roll your own.",
        body: 'Esports · BR · Streamer · Frame Pacing · Network · Asta, plus community packs. Each bundle is inspectable before apply, and experimental entries are called out before you opt in.',
        visual: {
          kind: 'video',
          src: '/screenshots/optimizationmaxxing/_v1_clips/11_f7_proconfigs.mp4',
          poster: '/screenshots/optimizationmaxxing/_v1_clips/poster-11_f7_proconfigs.jpg',
          alt: 'Preset gallery with pro-config bundles',
        },
      },
      {
        eyebrow: '05 · The Measure',
        headline: "Live DPC. Live ping. Live frame time.",
        body: 'DPC latency sparkline. Bufferbloat probe. PCIe link-state readout. We show the before, the after, and the delta — not a "trust me" toggle.',
        visual: {
          kind: 'video',
          src: '/screenshots/optimizationmaxxing/_v1_clips/04_f3_toolkit.mp4',
          poster: '/screenshots/optimizationmaxxing/_v1_clips/poster-04_f3_toolkit.jpg',
          alt: 'Toolkit panel with DPC sparkline + latency probes',
        },
      },
      {
        eyebrow: '06 · The Hardware',
        headline: "Knows your rig before you do.",
        body: 'Detects CPU vendor, RAM kit, OS build, laptop vs desktop. Hides every tweak that doesn\'t apply. Laptops never see PCIe ASPM off. AMD rigs never see Intel-only flags.',
        visual: {
          kind: 'video',
          src: '/screenshots/optimizationmaxxing/_v1_clips/12_f8_dash_top.mp4',
          poster: '/screenshots/optimizationmaxxing/_v1_clips/poster-12_f8_dash_top.jpg',
          alt: 'Hardware detection panel with spec readouts',
        },
      },
    ],
    howItWorks: {
      eyebrow: 'How it works',
      heading: { left: 'Tune what you measured.', right: 'Undo what you didn\'t.' },
      steps: [
        {
          title: 'Open it — your rig, scored',
          body: "It launches in about 200 ms to a dashboard that already knows your hardware: live CPU, RAM and a tweaks-applied count, with one button to tune. The suite-wide auto-update banner sits up top, so you're always on the signed latest build.",
          img: '/screenshots/optimizationmaxxing/howto/dashboard.webp',
          alt: 'Optimizationmaxxing dashboard with live rig gauges and the auto-update banner',
        },
        {
          title: 'Every tweak shows its source',
          body: "This is the whole point. Browse ~100 audited tweaks, each with a risk rating and a real citation — a Microsoft Learn doc, an NVIDIA dev note, a vendor whitepaper. The other tuners don't print sources because they don't have any.",
          img: '/screenshots/optimizationmaxxing/howto/tweaks.webp',
          alt: 'Tweak catalog with risk badges and source citations',
        },
        {
          title: 'Recovery you can see',
          body: "Your Tune lists every applied change with its live status. Snapshot-backed entries can restore their saved pre-state; script-based entries show their recovery path instead of pretending every inverse is universal. Undo is never a paid tier.",
          img: '/screenshots/optimizationmaxxing/howto/your-tune.webp',
          alt: 'Your Tune view listing applied tweaks with per-change revert status',
        },
        {
          title: 'Measure before and after',
          body: "A one-shot Diagnostics snapshot reads your real specs, thermals, disk, driver health and live latency — so you tune against numbers, not vibes, and can prove the change actually helped on your rig.",
          img: '/screenshots/optimizationmaxxing/howto/diagnostics.webp',
          alt: 'Diagnostics snapshot with hardware, thermals, disk and driver checks',
        },
      ],
    },
  },
  {
    slug: 'discordmaxxer',
    name: 'Discordmaxxer',
    category: 'Communication',
    status: 'live',
    version: releaseRegistry.discordmaxxer.version ?? undefined,
    tagline: 'Discord. Minus 753 MB.',
    description:
      'Stock Discord uses 1,041 MB on this machine. Ours uses 288. Same servers, same friends, same pings — we just stripped the extra work that wastes RAM and can add lag while you play.',
    longDescription:
      'Stock: 1,041 MB. Ours: 288. Same servers, same friends, same pings — minus the background work that makes stock Discord so heavy.',
    features: [
      {
        title: 'Tournament Mode v3.',
        body: '0% idle CPU. 288 MB resident. 753 MB lighter than stock. Same machine, same servers.',
      },
      {
        title: '10 plugins. Native.',
        body: 'Cursor. Privacy. Trim. Plus 7 more, written as first-class code. Native plugin engine, no third-party runtime tax.',
      },
      {
        title: '5 themes.',
        body: 'Hand-tuned palettes — Maxxer · Valorant · Sonic · DMC · BO3. Pick the vibe that matches your Discord.',
      },
      {
        title: 'No phone-home.',
        body: 'Zero outbound calls outside your messages. Stock Discord opens 14 to 6 domains. Ours opens what you sent.',
      },
    ],
    stats: [
      { label: 'Idle CPU', value: '0%' },
      { label: 'Resident RAM', value: '288 MB' },
      { label: 'Native plugins', value: '10' },
      { label: 'Themes', value: '5' },
    ],
    primaryCta: { label: 'Download for Windows', href: installerUrlFor('discordmaxxer'), external: true },
    secondaryCta: releaseRegistry.discordmaxxer.releasePageUrl
      ? { label: 'Release notes', href: releaseRegistry.discordmaxxer.releasePageUrl, external: true }
      : undefined,
    glyph: '◆',
    logo: '/logos/discordmaxxer.png',
    accentHex: '#5865F2',
    screenshots: ['/screenshots/discordmaxxer/hub-panel.png'],
    demoVideo: {
      src: '/screenshots/discordmaxxer/demo.mp4',
      src720: '/screenshots/discordmaxxer/demo-720.mp4',
      poster: '/screenshots/discordmaxxer/demo-poster.jpg',
    },
    heroStat: { value: '−753 MB', label: 'vs stock Discord' },
    zones: [
      {
        eyebrow: '01 · The Cut',
        headline: "Stock Discord weighs 1,041 MB.",
        body: 'We strip the extra rendering overhead and background work that makes the stock client so heavy. Same servers, same friends, same pings — 753 MB lighter on the resident set.',
        visual: {
          kind: 'bars',
          bars: [
            { label: 'Stock Discord', value: '1,041 MB', ratio: 1.0 },
            { label: 'Discordmaxxer', value: '288 MB', ratio: 0.277, emphasize: true },
          ],
          caption: 'Resident RAM · same workload · measured idle on Windows 11',
        },
      },
      {
        eyebrow: '02 · Tournament Mode',
        headline: "0% idle CPU. Pinned.",
        body: 'Tournament Mode v3 cuts wakeups, ticks down background polling, and parks the renderer when you\'re focused on the game. Discord stays connected. Your frame pacing stays flat.',
        visual: {
          kind: 'chips',
          chips: [
            { label: 'Idle CPU · in-game, Tournament Mode', value: '0%', emphasize: true },
            { label: 'Discord stays live — DMs, pings, calls', value: 'Connected' },
          ],
          caption: 'Renderer parked, background polling ticked down · fires on Ctrl+Alt+T, even mid-game',
        },
      },
      {
        eyebrow: '03 · No Phone-Home',
        headline: "Opens what you sent. Nothing else.",
        body: 'Stock Discord opens calls to telemetry, ad-tech, and crash-pipeline domains the moment it launches. We strip every one of those. You ping who you meant to ping.',
        visual: {
          kind: 'chips',
          chips: [
            { label: 'Stock Discord · domains it opens on launch', value: '14' },
            { label: 'Discordmaxxer · domains it opens on launch', value: '0', emphasize: true },
          ],
          caption: 'Before you type a single message · measured via packet capture',
        },
      },
    ],
    howItWorks: {
      eyebrow: 'How it works',
      heading: { left: 'Your Discord.', right: 'Your rules.' },
      steps: [
        {
          title: 'The DM Hub — one button, every toggle',
          body: "Click the Discordmaxxer mark next to your mic and the hub opens: Tournament Mode for competitive play, Compact View to hide the sidebars, your theme, profile badge and more — each a one-tap toggle (Tournament Mode also fires on Ctrl+Alt+T, even mid-game with Discord unfocused).",
          img: '/screenshots/discordmaxxer/howto/dm-hub.webp',
          alt: 'The Discordmaxxer Hub panel with Tournament Mode and quick toggles',
        },
        {
          title: 'A real plugin engine',
          body: "Not userscripts bolted on — a native plugin engine compiled with the client. Browse, search and toggle dozens of plugins (cursor effects, privacy, trim, and more), each written as first-class code and signed with the same key.",
          img: '/screenshots/discordmaxxer/howto/plugins.webp',
          alt: 'Discordmaxxer native plugin list with toggles',
        },
        {
          title: 'Themes that repaint everything',
          body: "Hand-tuned palettes that re-skin the entire client — not a CSS hack on top. Load a theme, switch instantly, and full BetterDiscord/Vencord theme support is there if you want to go further.",
          img: '/screenshots/discordmaxxer/howto/themes.webp',
          alt: 'Discordmaxxer theme system with a theme applied',
        },
        {
          title: 'Always up to date',
          body: "A branded in-app updater checks for new builds and shows you the release notes before anything happens. One click installs and relaunches — the same auto-update system runs across the whole Maxxtopia suite.",
          img: '/screenshots/discordmaxxer/howto/updater.webp',
          alt: 'Discordmaxxer auto-updater showing an available update with release notes',
        },
      ],
    },
  },
  {
    slug: 'clipmaxxer',
    name: 'Clipmaxxer',
    category: 'Content',
    status: 'beta',
    version: releaseRegistry.clipmaxxer.version ?? undefined,
    tagline: 'You stream. We cut your shorts.',
    description:
      "Done-for-you clip editing for streamers. We name the exact opponent, the exact weapon and the exact moment — cut it to vertical, caption it, and drop it in your drafts.",
    longDescription:
      "A managed service. We find your real highlights — the exact opponent, the exact weapon, the exact millisecond — not the loudness of your mic or a spike in chat. Your best moments come back reframed to 9:16, captioned, and delivered straight to your TikTok drafts for you to publish. Frame-accurate even when you stream on delay. Fortnite and Valorant today. Apply for the beta.",
    features: [
      {
        title: 'The moment, not the noise.',
        body: 'We surface the plays that actually matter — the named opponent, the clutch, the exact frame. Never guessed from mic volume or a chat spike.',
      },
      {
        title: 'Ranked by who you beat.',
        body: 'Named opponents first — pros, streamers, org players. The clip titles itself, at any audience size.',
      },
      {
        title: 'Drafts. Never auto-post.',
        body: 'Clips land in your TikTok drafts, captions written, ready to go. You tap publish. Nothing leaves without you.',
      },
    ],
    primaryCta: { label: 'Apply — done-for-you', href: '/clipmaxxer/apply', external: false },
    secondaryCta: { label: 'See the offer', href: '/clipmaxxer/apply', external: false },
    glyph: '✂',
    icon: '/logos/clipmaxxer-icon.svg',
    accentHex: '#00d4ff',
    // Hero screenshot dropped: the three dev-UI PNGs (queue/login/pricing)
    // looked cropped in the 3-up 9:16 grid and aren't shippable marketing.
    // queue-vod.png reappears once below in the "Queue" zone where it fits
    // a 16:10 frame correctly. Real marketing screenshots land before launch.
    heroStat: { value: 'Done-for-you', label: 'we clip + post to your socials' },
    zones: [
      {
        eyebrow: '01 · The Signal',
        headline: 'A kill is a fact. Not a vibe.',
        body: "Most clip tools guess. They watch for a loud moment, a chat spike, a change on screen — and hope that's where something happened. We tested those signals against real crowd-clipped highlights, and they miss most of your best plays. So we stopped guessing. We know the exact opponent, the exact weapon and the exact moment — every fight, not just the loud ones.",
        visual: {
          kind: 'bars',
          bars: [
            { label: 'Loudest mic moments', value: 'misses most', ratio: 0.2 },
            { label: 'Chat-spike detection', value: 'misses most', ratio: 0.32 },
            { label: 'What we actually find', value: 'every play', ratio: 1.0, emphasize: true },
          ],
          caption: 'Loud moments and chat spikes miss most of your highlights. We don\'t guess.',
        },
      },
      {
        eyebrow: '02 · The Ranking',
        headline: 'Sorted by who you killed. Not that you killed.',
        body: "Every kill arrives with a name attached, so the ordering can be about the opponent. Ended a pro? An org player? Someone live on Twitch right now? That row goes first, and the clip titles itself. A tool watching pixels cannot know who was on the other end of that shot — the information simply isn't on screen.",
        visual: {
          kind: 'chips',
          chips: [
            { label: 'Fortnite', value: 'live', emphasize: true },
            { label: 'Valorant', value: 'live', emphasize: true },
            { label: 'More games', value: 'in research' },
          ],
          caption: 'Per-game support · a named opponent on every clip',
        },
      },
      {
        eyebrow: '03 · The Cut',
        headline: 'Frame-accurate. Even when you stream on delay.',
        body: "We line the play up with your VOD and cut on the exact second — verified against known clips, with no drift across a full minute. And if you broadcast on an anti-snipe delay like most competitive players, we measure it from your own footage and correct for it automatically. You never tell us a number.",
        visual: {
          kind: 'chips',
          chips: [
            { label: 'Seek accuracy', value: 'no drift', emphasize: true },
            { label: 'Broadcast delay', value: 'auto-measured', emphasize: true },
            { label: 'Your VOD or your recording', value: 'both' },
          ],
          caption: 'Alignment · measured, not assumed',
        },
      },
      {
        eyebrow: '04 · The Delivery',
        headline: 'In your drafts. Before you read your texts.',
        body: "Each clip comes back as a 9:16 vertical with burned captions, a written hook, and hashtags — pushed straight to your TikTok drafts inbox. YouTube Shorts on request. For Reels we hand you the finished file to post yourself. You open your phone and tap publish. We never post for you, and we never will without you asking.",
        visual: {
          kind: 'chips',
          chips: [
            { label: 'TikTok · drafts inbox', value: 'live', emphasize: true },
            { label: 'YouTube Shorts', value: 'on request', emphasize: true },
            { label: 'Instagram Reels · file in hand', value: 'you post' },
          ],
          caption: 'Delivery · the publish button stays yours',
        },
      },
    ],
  },
  {
    slug: 'dropmaxxer',
    name: 'Dropmaxxer',
    category: 'Fortnite',
    status: 'beta',
    version: releaseRegistry.dropmaxxer.version ?? undefined,
    tagline: 'Stop guessing your drop.',
    description:
      "Two routes for every POI: cut, free-fall, and re-pull fast, or glide in safe. Built for the glider-cut meta. Current-season POIs.",
    longDescription:
      "Built for the new glider-cut mechanic: get the fastest cut-and-re-pull line and the safe full-glide line for any POI — both ETAs, the exact jump and cut or auto-open points, and the route breakdown to reach the target. The pro-fit route model handles any bus and target while the calibrated physics simulator supplies timing and terrain checks. Current-season POIs, refreshed every season.",
    features: [
      {
        title: 'Fastest vs Safe.',
        body: 'Cut the glider, free-fall, and re-pull for the quickest landing, or keep the glider open for a full glide. Both ETAs, the exact cut or auto-open point, and roll-land guidance to keep full HP.',
      },
      {
        title: 'Pro-fit route. Physics timing.',
        body: 'The pro-fit model places your jump and deploy for any straight bus + target. The physics simulator supplies altitude, timing, and terrain checks; saved custom drops can override the model.',
      },
      {
        title: 'Current-season POIs.',
        body: 'Refreshed every season — sourced from the live game catalog. No legacy names.',
      },
      {
        title: 'Cited constants.',
        body: 'Bus 75 m/s at 798.5 m. Auto-deploy 100 m. Glide 18 m/s and nosedive 56.5 m/s — published, not hidden.',
      },
    ],
    // Dropmaxxer is a browser app (no installer) — launch it directly.
    primaryCta: { label: 'Launch Dropmaxxer', href: 'https://dropmaxxer.pages.dev', external: true },
    secondaryCta: releaseRegistry.dropmaxxer.releasePageUrl
        ? { label: 'Release notes', href: releaseRegistry.dropmaxxer.releasePageUrl, external: true }
        : undefined,
    glyph: '◇',
    // Placeholder mark: a tactical drop-map badge (grid + POIs + bus path to a
    // landing reticle) until real dropmaxxer art lands. Sidebar uses the
    // reticle-only icon so it stays legible at 24px.
    logo: '/logos/dropmaxxer.png',
    icon: '/logos/dropmaxxer-icon.svg',
    accentHex: '#4c51f7',
    accent2Hex: '#ffb454',
    screenshots: ['/screenshots/dropmaxxer/season42-override-map.webp'],
    heroStat: { value: '2', label: 'routes per drop · fastest + safe' },
    zones: [
      {
        eyebrow: '01 · The Constants',
        headline: "Four numbers. All published.",
        body: "Bus speed, auto-deploy altitude, glide speed, nosedive speed. The four numbers every drop calc needs — and the four every loot-map tool refuses to print. The math is in the page header, not buried in a Discord.",
        visual: {
          kind: 'bars',
          bars: [
            { label: 'Bus speed', value: '~75 m/s', ratio: 1.0, emphasize: true },
            { label: 'Nosedive (terminal)', value: '~56.5 m/s', ratio: 0.8 },
            { label: 'Glide (horizontal)', value: '~18 m/s', ratio: 0.23 },
            { label: 'Auto-deploy altitude', value: '100 m', ratio: 0.35 },
          ],
          caption: 'Constants published with the build · cross-referenced against community research',
        },
      },
      {
        eyebrow: '02 · The Algorithm',
        headline: 'Pro-fit route. Physics timing.',
        body: 'One route model, two readable outcomes. The pro-fit model places the jump and deploy for your exact bus and target; the calibrated simulator supplies the altitude profile, timing, and terrain checks. Either way you get both lines, Fastest and Safe, plus the exact point to cut or auto-open your glider.',
        visual: {
          kind: 'image',
          src: '/screenshots/dropmaxxer/flight-plan.webp',
          alt: 'Dropmaxxer Flight Plan: Fastest vs Safe ETAs, the glider-cut breakdown, and a pro-rooted confidence badge',
        },
      },
      {
        eyebrow: '03 · The Map',
        headline: "Current season only.",
        body: 'POIs are sourced from the current same-origin season bundle and refreshed with the map build. No legacy names. No arrows pointing at last-chapter rubble.',
        visual: {
          kind: 'image',
          src: '/screenshots/dropmaxxer/season42-override-map.webp',
          alt: 'Current Fortnite Chapter 7 Season 4 Override map with labeled POIs',
        },
      },
    ],
    howItWorks: {
      eyebrow: 'How to use it',
      heading: { left: 'Four clicks.', right: 'You land first.' },
      steps: [
        {
          title: 'Open the live map',
          body: 'Launch Dropmaxxer in your browser — nothing to install. The current-season island loads with every POI labelled. Customize your bus skin, marker, and pose if you want; then hit "Let\'s Drop".',
          img: '/screenshots/dropmaxxer/howto/step-1.webp',
          alt: 'Dropmaxxer live map with current-season POIs and the customize panel',
        },
        {
          title: 'Set the bus line, drop your target',
          body: 'Click "Set Bus" and place the straight battle-bus path across the map, then "Set Target" and tap the POI you\'re dropping. That\'s the only input it needs — your bus line and where you\'re going.',
          img: '/screenshots/dropmaxxer/howto/step-2.webp',
          alt: 'Setting the bus path and target POI on the Dropmaxxer map',
        },
        {
          title: 'Read your drop: Fastest vs Safe',
          body: 'The Flight Plan panel hands you both lines — Fastest (cut, free-fall, and re-pull) and Safe (full glide) — with the exact jump, cut or auto-open point, and estimated time. Land with a gun before the fight starts.',
          img: '/screenshots/dropmaxxer/howto/step-3.webp',
          alt: 'Dropmaxxer Flight Plan showing Fastest vs Safe ETAs and the glider cut point',
        },
        {
          title: 'Customize or record it',
          body: 'Use Customize to change the bus skin, marker, or pose. When you want to calibrate a real route, record the drop and compare it with the solver.',
          img: '/screenshots/dropmaxxer/howto/step-4.webp',
          alt: 'Dropmaxxer customize panel and real-drop recorder',
        },
      ],
    },
  },
  {
    slug: 'aimmaxxer',
    name: 'Aimmaxxer',
    category: 'Training',
    status: 'soon',
    version: releaseRegistry.aimmaxxer.version ?? undefined,
    tagline: 'Warm up right. Per game.',
    description:
      'Best aim-routine warmups for now — plus mouse-skate guidance and the setup details that shape your feel. The real-deal Aimmaxxer V2 is currently in the works.',
    longDescription:
      "Start with a focused ten-minute warmup in KovaaK's for the game you actually play, then learn which mouse skates and setup choices change your feel. Aimmaxxer V2 — the full trainer — is currently in the works.",
    features: [
      {
        title: '4 metrics. 4 drills.',
        body: 'Sensitivity, prediction, anchor, trigger — measured separately, drilled separately.',
      },
      {
        title: 'Your sens. Your routine.',
        body: 'Routine adapts to your DPI, sensitivity, and play style. Not the other way around.',
      },
    ],
    primaryCta: releaseRegistry.aimmaxxer.installerUrl
        ? { label: 'Download for Windows', href: releaseRegistry.aimmaxxer.installerUrl, external: true }
        : { label: 'Get Aimmaxxer V2', href: AIMMAXXER_V2_CHANNEL_URL, external: true },
    secondaryCta: releaseRegistry.aimmaxxer.releasePageUrl
        ? { label: 'Release notes', href: releaseRegistry.aimmaxxer.releasePageUrl, external: true }
        : undefined,
    glyph: '◎',
    logo: '/logos/aimmaxxer.png',
    icon: '/logos/aimmaxxer-icon.png',
    accentHex: '#f3af19',
    heroStat: { value: '6', label: 'games · a warmup for each' },
    zones: [
      {
        eyebrow: '01 · The Metrics',
        headline: "Aim is four things. Drilled four ways.",
        body: 'Sensitivity, prediction, anchor, trigger. KovaaK\'s hands you 200 scenarios. We measure the 4 that fix what\'s actually broken, and drill each separately.',
        visual: {
          kind: 'chips',
          chips: [
            { label: 'Sensitivity', value: 'drilled' },
            { label: 'Prediction', value: 'drilled' },
            { label: 'Anchor', value: 'drilled' },
            { label: 'Trigger discipline', value: 'drilled' },
          ],
          caption: 'Four independent measurements · four independent drills',
        },
      },
      {
        eyebrow: '02 · The Routine',
        headline: "Adapts to your sens.",
        body: 'Your DPI, your in-game sensitivity, your play style. The routine flexes around them — not the other way around. No "use 800 DPI" prescriptions.',
        visual: {
          kind: 'chips',
          chips: [
            { label: "KovaaK's — one fixed sens prescription", value: 'static' },
            { label: 'Aimmaxxer — adapts to your DPI + style', value: 'adaptive', emphasize: true },
          ],
          caption: 'Calibration model · static vs adaptive',
        },
      },
    ],
  },
  {
    slug: 'viewmaxxing',
    name: 'Viewmaxxing',
    category: 'TV Streaming',
    status: 'beta',
    version: releaseRegistry.viewmaxxing.version ?? undefined,
    tagline: 'One app. Every mood. Zero bills.',
    description:
      'The free Android TV app for VSeeBox V3, SuperBox V3, and other compatible boxes: ad-free YouTube, movies, TV, anime, and Twitch in one D-pad-first home, with search, Continue Watching, For You, captions, sub/dub, and automatic best-server selection. A new PC web version is in beta at view.maxxtopia.com — no subscription required.',
    longDescription:
      'Viewmaxxing is the free, remote-first Android TV app for VSeeBox V3, SuperBox V3, and other compatible boxes. It puts ad-free YouTube, movies, TV, anime, and Twitch on one home screen, with search, Continue Watching, For You, captions, sub/dub, and automatic best-server selection. The new PC web version is in beta at view.maxxtopia.com; no subscription is required, and the box app needs no account.',
    features: [
      {
        title: 'Five surfaces. One app.',
        body: 'YouTube, movies, TV, anime and Twitch under one remote. The mood switches; the app doesn\'t.',
      },
      {
        title: 'YouTube. Native. Ad-free.',
        body: 'Extracted on the box, not loaded as a web page — so ads never play. English-filtered feeds, a multi-language audio picker, captions, and Auto/720/Max quality.',
      },
      {
        title: 'No mirror picker. It just plays.',
        body: 'A TMDb-sized catalog with multi-mirror streaming and automatic best-server selection. Continue Watching, episode pickers, sub or dub.',
      },
      {
        title: 'Free. Local. Yours.',
        body: 'No account, no subscription, no monthly bill. "For You" learns on the box — nothing uploaded, no profile sold.',
      },
    ],
    stats: [
      { label: 'Apps in one', value: '5' },
      { label: 'YouTube ads', value: '0' },
      { label: 'Price', value: 'Free' },
      { label: 'Account', value: 'None' },
    ],
    primaryCta: { label: 'Get it free — Discord #free-stuff', href: 'https://discord.gg/S78eecbWdx', external: true },
    secondaryCta: { label: 'Launch PC Web Beta', href: 'https://view.maxxtopia.com', external: true },
    glyph: '◐',
    logo: '/logos/viewmaxxing.png',
    icon: '/logos/viewmaxxing-icon.png',
    accentHex: '#10b981',
    updateAccentHex: '#dc2626',
    heroStat: { value: '5', label: 'apps in one · $0 forever' },
    screenshots: ['/screenshots/viewmaxxing/home-hero.webp'],
    zones: [
      {
        eyebrow: '01 · The Catalog',
        headline: "Every show. Real artwork. One grid.",
        body: 'Movies, prestige TV and anime in a live catalog with real poster art — not a wall of broken links. House of the Dragon, The Boys, FROM, Snowfall: all a click from the couch, sorted into Popular and Top Rated.',
        visual: {
          kind: 'image',
          src: '/screenshots/viewmaxxing/catalog.webp',
          alt: 'Viewmaxxing TV Shows catalog — Popular and Top Rated rows of real series with poster art',
        },
      },
      {
        eyebrow: '02 · The Search',
        headline: "Type it once. It's already there.",
        body: 'One search across movies, TV, anime and YouTube. Type "Snowfall" and the full FX series surfaces first — six seasons, sixty episodes deep — next to everything adjacent. No bouncing between apps to find a show you already know the name of.',
        visual: {
          kind: 'image',
          src: '/screenshots/viewmaxxing/snowfall-search.webp',
          alt: 'Searching Snowfall in Viewmaxxing — the FX series surfaces first among live results',
        },
      },
      {
        eyebrow: '03 · The Rebuild',
        headline: "We scrapped the first one. On purpose.",
        body: 'The old Viewmaxxing was a vague streamer toolkit aimed at a tiny audience. It never shipped. We didn\'t fill the slot with slop — we deleted the concept and rebuilt it into the box app everyone actually wanted: instant-open, one tap to whatever you\'re in the mood for.',
        visual: {
          kind: 'chips',
          chips: [
            { label: 'Old Viewmaxxing · operator toolkit, never shipped', value: 'scrapped' },
            { label: 'New Viewmaxxing · everyday relax app', value: 'v0.4.38 live', emphasize: true },
          ],
          caption: 'Same name · different product · rebuilt from zero',
        },
      },
      {
        eyebrow: '04 · The Stack',
        headline: "Your living room runs six apps. This is one.",
        body: 'YouTube here, a movie service there, an anime app, Twitch on your phone — five subscriptions and five remotes\' worth of friction. Viewmaxxing collapses all of it into one home screen, and it bills you nothing.',
        visual: {
          kind: 'bars',
          bars: [
            { label: 'Stacked streaming subs', value: '$50+/mo', ratio: 1.0 },
            { label: 'YouTube Premium alone', value: '$13.99/mo', ratio: 0.28 },
            { label: 'Viewmaxxing', value: '$0/mo', ratio: 0.02, emphasize: true },
          ],
          caption: 'Typical living-room stack vs one free app · prices as listed, subject to change',
        },
      },
      {
        eyebrow: '05 · The Feed',
        headline: "YouTube on the big screen. Zero ads.",
        body: 'The stock TV YouTube app shows unskippable ads and buries the audio tracks. Viewmaxxing extracts the video natively on the box, so ad slots never load — plus a multi-language audio picker, optional captions, and quality from Auto to Max.',
        visual: {
          kind: 'chips',
          chips: [
            { label: 'TV YouTube app · ad breaks', value: 'unskippable' },
            { label: 'TV YouTube app · audio + captions', value: 'buried' },
            { label: 'Viewmaxxing · YouTube', value: 'ad-free', emphasize: true },
            { label: 'Viewmaxxing · audio + captions', value: 'built in', emphasize: true },
          ],
          caption: 'Native extraction on the box · not a browser ad-blocker',
        },
      },
      {
        eyebrow: '06 · The Pick',
        headline: "It finds the working server. You don't.",
        body: 'A TMDb-powered catalog of movies and shows, plus anime and live Twitch. Multi-mirror streaming auto-selects the best source in the background — no manual picker, no "try another link." Continue Watching remembers where you stopped; episode pickers and sub/dub are built in. All of it D-pad native.',
        visual: {
          kind: 'chips',
          chips: [
            { label: 'Other sideload apps · pick a mirror, hope it works', value: 'manual' },
            { label: 'Viewmaxxing · auto best-server', value: 'one tap', emphasize: true },
          ],
          caption: 'Reliability ranked per source · the working mirror plays first',
        },
      },
    ],
  },
  {
    slug: 'adblockmaxxer',
    name: 'AdBlock-Maxxer',
    category: 'Browser Extension',
    status: 'live',
    version: releaseRegistry.adblockmaxxer.version ?? undefined,
    tagline: "Way more than an ad blocker.",
    description:
      "Kills ads on YouTube, Spotify & Twitch — then keeps going: a performance mode that frees up RAM, SponsorBlock skipping, Twitch in full HD with a fullscreen chat overlay, even a built-in game. One free extension, every browser.",
    longDescription:
      "Ad blocking is just the start. 21,370 filter rules across YouTube, Spotify, Twitch & the web — plus a tab-suspending performance mode, YouTube SponsorBlock skipping, a Twitch fullscreen-chat overlay, a built-in arcade game, and a quality-lock that restores Twitch to source after every ad break. Four browsers, zero cost.",
    features: [
      {
        title: 'Beats YouTube\'s server-side ad enforcement.',
        body: "Some accounts get bucketed into YouTube's strictest tier — videos black-screen or throw an \"allow ads\" wall, and no in-browser blocker (ours, uBlock, any) can touch it, because the ads are enforced on the server. The optional YouTube Reclaim companion pulls the video ad-free and plays it right inside the normal YouTube page — 1080p/4K, quality picker, captions. Setup is quick: download the companion, unzip it, and double-click the app (nothing to install — no Python), and it runs invisibly in the background.",
      },
      {
        title: 'Loads where the others got banned.',
        body: 'Manifest V3-native, so it installs on Brave, Chrome, Edge and Firefox. No more "this extension isn\'t supported" wall when you leave Brave.',
      },
      {
        title: 'Twitch ads gone. Quality comes back.',
        body: 'A backup-stream swap hides the ad break — you may see a brief dip while it swaps, then it restores to your source quality (up to 1080p60). Other Twitch blockers just strand you at 480p with a "blocking ads" banner. Optional quality lock also stops Twitch\'s auto-quality from downgrading you the rest of the time.',
      },
      {
        title: "YouTube that doesn't freeze.",
        body: 'Strips the ad slots out of the player before it loads — no skip-button race, no stuck player you have to refresh.',
      },
      {
        title: '21,370 rules + per-site control.',
        body: 'EasyList + EasyPrivacy network blocking, a cosmetic ad-box hider, and a one-click "pause on this site" — all toggleable.',
      },
      {
        title: 'Updates itself.',
        body: 'Filter lists and the Twitch fix refresh on a weekly schedule, so it keeps working when the ad networks change the game.',
      },
      {
        title: 'Works on your phone, too.',
        body: "Mobile can't run extensions — but Brave on Android and iOS take our custom filter list, blocking ad and tracker domains across the web. One URL, paste it in Shields.",
      },
    ],
    stats: [
      { label: 'Browsers', value: '4' },
      { label: 'Filter rules', value: '21,370' },
      { label: 'Twitch quality', value: 'up to 1080p60' },
      { label: 'Price', value: 'Free' },
    ],
    heroStat: { value: '0', label: 'ads · every browser' },
    zones: [
      {
        eyebrow: '01 · The Ban',
        headline: 'Loads where uBlock got locked out.',
        body: "Google killed Manifest V2 — the thing the old blockers were built on — so they got gutted on Chrome and refused to install on Edge. AdBlockMaxxer is written native to Manifest V3, so it loads on all four major browsers without the \"unsupported\" wall.",
        visual: {
          kind: 'bars',
          bars: [
            { label: 'Old uBlock setup — Brave only, banned elsewhere', value: '1 browser', ratio: 0.25 },
            { label: 'AdBlockMaxxer — native Manifest V3', value: '4 browsers', ratio: 1.0, emphasize: true },
          ],
          caption: 'Where it actually installs · Brave · Chrome · Edge · Firefox',
        },
      },
      {
        eyebrow: '02 · The Quality',
        headline: 'Twitch ads gone. The quality comes back.',
        body: 'Most Twitch blockers "work" by quietly leaving you on a low-res ad-free feed — you lose the ad and the quality. AdBlockMaxxer swaps in a backup stream to hide the break, then restores your source quality once it\'s over (a brief dip during the swap is normal). An optional quality lock keeps Twitch\'s auto-quality from downgrading you the rest of the time.',
        visual: {
          kind: 'bars',
          bars: [
            { label: 'Other Twitch blockers (stuck during ads)', value: '480p', ratio: 0.44 },
            { label: 'AdBlockMaxxer (restores after the swap)', value: 'up to 1080p60', ratio: 1.0, emphasize: true },
          ],
          caption: 'Stream quality once the ad break is handled · higher is better',
        },
      },
      {
        eyebrow: '03 · The Refresh',
        headline: "YouTube that doesn't lock up.",
        body: 'The hacky way to skip a YouTube ad is to race the skip button — which is exactly why mobile YouTube freezes and makes you refresh. We delete the ad slots from the player response before the player ever sees them. No race, no frozen frame.',
        visual: {
          kind: 'chips',
          chips: [
            { label: 'Skip-button hacks — stuck, hit refresh', value: 'breaks' },
            { label: 'Player-response strip — clean cut', value: 'seamless', emphasize: true },
          ],
          caption: 'How the ad gets removed',
        },
      },
      {
        eyebrow: '04 · The Reclaim',
        headline: 'When YouTube enforces ads server-side, take the video back.',
        body: "YouTube is rolling out server-side ad enforcement: flagged accounts get a black screen or an \"allow ads\" wall, and the ad is welded to the stream on Google's servers — so stripping it in the browser just turns the video off. No extension alone can win that, full stop. The optional YouTube Reclaim companion runs locally, fetches the same video ad-free, and plays it inside the normal YouTube page — search, comments and recommendations all stay native. Pick 1080p/4K, turn on captions, scrub freely. Setup is quick: download the companion, unzip it, and run the app (Python and yt-dlp are baked in — nothing to install), and it runs invisibly, optionally auto-starting on login.",
        visual: {
          kind: 'chips',
          chips: [
            { label: 'Enforced account, no companion — black screen / "allow ads"', value: 'blocked' },
            { label: 'YouTube Reclaim companion (.exe, one click)', value: 'ad-free · up to 4K', emphasize: true },
          ],
          caption: 'Companion at dl.maxxtopia.com/adblockmaxxer-companion.zip · the only thing that beats server-side enforcement',
        },
      },
      {
        eyebrow: '05 · The Phone',
        headline: 'Your phone, too — by filter list.',
        body: "Mobile browsers can't run extension code, so the YouTube player-strip and Twitch quality-swap are desktop-only — and we won't pretend otherwise. But Brave on Android and iOS both take a custom filter list. Paste ours in under Shields → Content filtering and it blocks ad and tracker domains across the whole web — display ads, trackers, Spotify-web and SoundCloud ads included — and auto-refreshes. The one honest limit: YouTube video ads stay unblockable on any phone.",
        visual: {
          kind: 'chips',
          chips: [
            { label: 'No filter list — phone ads everywhere', value: 'exposed' },
            { label: 'AdBlockMaxxer mobile list on Brave', value: 'domains blocked', emphasize: true },
          ],
          caption: 'Brave · Android + iOS · Shields → Content filtering → add custom list',
        },
      },
      {
        eyebrow: '06 · The Tune-up',
        headline: "It's a tab suspender, too — get your RAM back.",
        body: "Open tabs quietly eat memory all day. Performance mode suspends idle background tabs after a timeout you set, freeing the RAM and keeping the browser snappy — the kind of thing people install a second extension for, already built in here.",
        visual: {
          kind: 'chips',
          chips: [
            { label: '100 tabs, none suspended — memory creeps up', value: 'sluggish' },
            { label: 'Performance mode — idle tabs suspended', value: 'RAM back', emphasize: true },
          ],
          caption: 'Options → Performance mode → suspend idle tabs after N minutes',
        },
      },
      {
        eyebrow: '07 · The Extras',
        headline: 'Twitch, fully loaded — chat overlay, quality lock, and a game.',
        body: "Beyond killing the ads: a fullscreen chat overlay so you can read chat without leaving fullscreen, a lock-to-source-quality toggle so Twitch can't quietly auto-downgrade you, and a built-in Sprite Cannon mini-game you can pop open right over any stream during the boring parts.",
        visual: {
          kind: 'chips',
          chips: [
            { label: 'Fullscreen chat overlay + source-quality lock', value: 'built in' },
            { label: 'Sprite Cannon — a free game over any stream', value: 'play now', emphasize: true },
          ],
          caption: 'Options → Twitch extras · the game also lives at maxxtopia.com/play/spritecannon',
        },
      },
      {
        eyebrow: '08 · The Skip',
        headline: 'Skip the in-video sponsor reads, too.',
        body: "Ad-blocking handles the ads the network serves — SponsorBlock handles the ones the creator reads out loud. Choose which segment types to auto-skip (sponsor, intro, self-promo) and the player jumps right past them, so you only watch what you came for.",
        visual: {
          kind: 'chips',
          chips: [
            { label: '"And this video is sponsored by..." — every video', value: 'sat through' },
            { label: 'SponsorBlock — auto-skipped by category', value: 'gone', emphasize: true },
          ],
          caption: 'Options → SponsorBlock categories',
        },
      },
    ],
    primaryCta: { label: 'Download for Chrome / Brave / Edge', href: installerUrlFor('adblockmaxxer'), external: true },
    secondaryCta: {
      label: 'Get YouTube Companion (Windows)',
      href: 'https://dl.maxxtopia.com/adblockmaxxer-companion.zip?v=1.6.29',
      external: true,
      note: 'This is the component that makes server-enforced YouTube videos play ad-free. Download the ZIP, extract it, and run install-companion.bat once; normal ads still work with just the extension.',
    },
    tertiaryCta: {
      label: 'On your phone? Get the Brave filter list',
      href: 'https://dl.maxxtopia.com/adblockmaxxer-mobile.txt',
      external: true,
    },
    glyph: '⏭',
    logo: '/logos/adblockmaxxer.png',
    // Shield-derived identity (was raw suite cyan #00d4ff): the page now reads
    // as AdBlock's own navy+sky "shield" world, not a suite clone. Drives the
    // sidebar rail, receipts band, feature zones + chips off these blues.
    accentHex: '#5b9fd8',
    accent2Hex: '#17457f',
    // Real hero shot: the post-install welcome screen ("You're set.").
    screenshots: ['/screenshots/extensionmaxxing/welcome-hero.webp'],
    howItWorks: {
      eyebrow: 'How to use it',
      heading: { left: 'Sideloaded in 30 seconds.', right: 'No store needed.' },
      steps: [
        {
          title: 'Load it once — that’s the whole install',
          body: "Download the zip, unzip it somewhere you’ll keep, open chrome://extensions (or brave:// / edge://), flip on Developer mode, click “Load unpacked,” and pick the folder. It’s not on the Web Store on purpose — that’s exactly how the big blockers got gutted. No store account, no silent auto-update spyware; filter lists still refresh on their own weekly.",
          img: '/screenshots/extensionmaxxing/howto/install.webp',
          alt: 'Loading AdBlock-Maxxer as an unpacked extension on the chrome://extensions page',
        },
        {
          title: 'One popup, every toggle',
          body: "Click the icon and you get a live “ads skipped” counter, a one-click snooze, a pop-out floating panel, and a switch for each surface — YouTube extra-skip, Spotify mute, Twitch points, SponsorBlock and more. Pause it on any single site without turning the whole thing off.",
          img: '/screenshots/extensionmaxxing/howto/popup.webp',
          alt: 'AdBlock-Maxxer popup with the ads-skipped counter and per-feature toggles',
        },
        {
          title: 'A real settings dashboard',
          body: "Open the options page for the full kit: choose exactly which SponsorBlock segments to skip, add your own EasyList filter URLs, lock Twitch to source quality, turn on performance mode, watch your block stats, and export your whole setup to one file.",
          img: '/screenshots/extensionmaxxing/howto/settings.webp',
          alt: 'AdBlock-Maxxer settings dashboard: features, SponsorBlock categories, custom filter lists and stats',
        },
      ],
    },
  },
  {
    slug: 'streammaxxing',
    name: 'Streammaxxing',
    category: 'Stream Alerts',
    status: 'live',
    version: releaseRegistry.streammaxxing.version ?? undefined,
    tagline: "Everything you stream with, in one free app.",
    description:
      "Everything you need to stream, in one free app. Instant alerts, overlays, all your chat in one place, and donations read out loud — set up with OBS in one click.",
    longDescription:
      "Every tool you run a stream with, in one free app that lives on your PC — instant alerts, a full overlay studio, merged chat from every platform, and donation read-outs in a voice you cloned. No cloud, no account, no monthly bill.",
    features: [
      {
        title: 'Instant, because it runs on your PC.',
        body: 'A local Twitch EventSub connection fires your overlay the moment the event lands — no cloud round-trip to add seconds of lag between the follow and the alert.',
      },
      {
        title: "Every platform's chat, one overlay.",
        body: 'Twitch, Kick, YouTube and TikTok chat merged into a single widget — each message tagged with the platform it came from. Drop it on stream, or pop it out as an always-on-top window to read while you play.',
      },
      {
        title: 'Bring your existing alerts in one click.',
        body: 'Import from Botrix or StreamElements — it pulls every alert and downloads all the media to your disk, same look, now running locally. No rebuilding from scratch.',
      },
      {
        title: 'One click adds every overlay to OBS.',
        body: 'Connect OBS once and a single button drops any overlay in as a browser source — named, sized and placed for you. No copy-pasting URLs into fifteen browser sources.',
      },
      {
        title: 'Chat clips the stream with !clip.',
        body: "Viewers type !clip and get an instant, shareable Twitch clip — no clip software running, no waiting for the VOD. Set a cooldown and reply, and optionally save a local copy at your exact length too.",
      },
      {
        title: 'Sound alerts your viewers trigger.',
        body: 'Let chat redeem channel-point sounds that play on stream, run watch-time points with a leaderboard, draw giveaway winners, and take YouTube song requests — engagement tools built in, not bolted on.',
      },
      {
        title: 'Run a whole roster from one install.',
        body: 'Switch between streamer profiles on the sidebar — each with its own alerts, overlays, commands and login. Built for managers and anyone running more than one channel.',
      },
      {
        title: 'Trim clips without leaving the app.',
        body: 'A built-in ffmpeg trimmer cuts any video, GIF or sound to length for an alert — frame-exact, with a live preview. Nothing ever uploads.',
      },
      {
        title: 'Every alert at one level.',
        body: 'One click normalizes all your alert sounds to a consistent loudness (EBU R128, −16 LUFS) so nothing blasts and nothing whispers. Non-destructive — restore the originals anytime.',
      },
      {
        title: 'Read donor messages in your own voice.',
        body: 'Consent-gated voice cloning reads each donation or sub message aloud in a voice you trained from a short clip — synthesized locally on your GPU, never sent anywhere.',
      },
      {
        title: 'A whole overlay studio, built in.',
        body: 'Goal bars, recent-event labels, Starting Soon / BRB / Ending scenes, a self-extending subathon timer, a death/win counter, a social-handles bar, a webcam frame, and a Spotify now-playing widget — every one customizable in the app, with a live preview before you add it to OBS.',
      },
      {
        title: 'Run the chat, not just react to it.',
        body: 'Pin a chat comment on stream as a shoutout, run a poll your viewers vote on by typing in chat, and answer FAQs automatically with a built-in !commands bot. A profanity filter catches slurs before they’re read aloud or hit the screen.',
      },
      {
        title: 'Share your whole setup in one file.',
        body: 'Export your alerts, overlays, commands and all their media to a single .smpack file — hand it to a friend, or import someone else’s, and get the exact same look instantly.',
      },
      {
        title: 'Spam floods, handled.',
        body: 'A follow-bot raid collapses into a single "+N follows" alert instead of a stampede, and a unified queue means alerts never overlap. Free, no account, media stays on your machine.',
      },
    ],
    stats: [
      { label: 'Alert latency', value: 'Local' },
      { label: 'Botrix import', value: '1-click' },
      { label: 'Read-outs', value: 'Cloned' },
      { label: 'Price', value: 'Free' },
    ],
    heroStat: { value: 'Instant', label: 'alerts · fired on your PC' },
    zones: [
      {
        eyebrow: '01 · The Delay',
        headline: 'No cloud means no waiting.',
        body: "Cloud alert services have to receive the event, queue it, and push it back down to your overlay — which is why a follow can take tens of seconds to show up. Streammaxxing holds a direct EventSub connection on your own machine, so the alert fires the instant Twitch sends it.",
        visual: {
          kind: 'bars',
          bars: [
            { label: 'Cloud alert tools — event round-trips a server', value: '~30s', ratio: 1.0 },
            { label: 'Streammaxxing — fired locally on your PC', value: 'instant', ratio: 0.04, emphasize: true },
          ],
          caption: 'Time from event to on-screen alert · lower is better',
        },
      },
      {
        eyebrow: '02 · The Levels',
        headline: 'One button, every alert the same loudness.',
        body: "Alert packs are a mess of mismatched volumes — one sound clips your ears, the next is inaudible. Streammaxxing measures and re-levels every alert sound to a broadcast standard (−16 LUFS), so they all sit at one consistent level. It's non-destructive: your originals are kept and one click restores them.",
        visual: {
          kind: 'bars',
          bars: [
            { label: 'Raw alert sounds — wildly different volumes', value: '17.7 dB', ratio: 1.0 },
            { label: 'After one-click normalize', value: '0.4 dB', ratio: 0.12, emphasize: true },
          ],
          caption: 'Loudness spread across a real alert set · tighter is better',
        },
      },
      {
        eyebrow: '03 · The Voice',
        headline: 'Donations read aloud — in a voice you cloned.',
        body: "Generic robot TTS makes every read-out sound the same. Streammaxxing clones a voice from a short reference clip and reads each donor's actual message in it, synthesized locally on your GPU. It's consent-gated and never leaves your machine.",
        visual: {
          kind: 'bars',
          bars: [
            { label: 'Stock TTS — one robotic voice', value: 'canned', ratio: 0.5 },
            { label: 'Streammaxxing — your cloned voice, local', value: 'yours', ratio: 1.0, emphasize: true },
          ],
          caption: 'How donation messages get read · consent-gated, 100% on-device',
        },
      },
    ],
    howItWorks: {
      eyebrow: 'How it works',
      heading: { left: 'Your whole stream.', right: 'One app.' },
      steps: [
        {
          title: 'The Command Center',
          body: "Everything runs from one dashboard — go live, fire a test alert, clip the last moment, mark a highlight for your editor. No browser tabs, no cloud account, no fifteen logins. It all lives on your PC.",
          img: '/screenshots/streammaxxing/howto/command-center.webp',
          alt: 'Streammaxxing Command Center dashboard with quick actions and live session panels',
        },
        {
          title: 'Add every overlay to OBS in one click',
          body: "Connect OBS once, tick the overlays you want — or hit \"Essentials\" — and \"Add selected to OBS\" drops each one in as a browser source, named, sized and placed for you. No copy-pasting URLs into a dozen sources.",
          img: '/screenshots/streammaxxing/howto/obs-setup.webp',
          alt: 'One-click OBS setup with the Set up OBS for me overlay checklist',
        },
        {
          title: 'A whole overlay studio, with live previews',
          body: "Goal bars, a self-extending subathon timer, full-screen Starting Soon / BRB / Ending scenes, a death/win counter, social bar, webcam frame, Spotify now-playing — 21 overlays in all, each customizable with a live preview before it ever hits your stream.",
          img: '/screenshots/streammaxxing/howto/overlay-scene.webp',
          alt: 'Starting Soon full-screen scene overlay from the streammaxxing overlay studio',
        },
        {
          title: "Every platform's chat, one widget",
          body: "Twitch, Kick, YouTube and TikTok chat merged into a single overlay, each message tagged with where it came from. Drop it on stream or pop it out as an always-on-top window to read while you play. Moderation and a command bot are built in.",
          img: '/screenshots/streammaxxing/howto/merged-chat.webp',
          alt: 'Unified chat overlay merging Twitch, Kick, YouTube and TikTok',
        },
        {
          title: 'Donations read aloud — in a voice you cloned',
          body: "Generic robot TTS makes every read-out sound the same. Streammaxxing clones a voice from a short clip and reads each donor's message in it — synthesized locally on your GPU, consent-gated, never sent anywhere.",
          img: '/screenshots/streammaxxing/howto/voice.webp',
          alt: 'Message read-outs panel with the voice engine and voice picker',
        },
        {
          title: 'Bring your alerts — leveled and tested',
          body: "Import your existing alerts from Botrix or StreamElements in one click, or start from a built-in pack. Then one button normalizes every alert sound to a consistent loudness (−16 LUFS) so nothing blasts and nothing whispers.",
          img: '/screenshots/streammaxxing/howto/alerts.webp',
          alt: 'Starter alert packs grid with loudness normalization',
        },
      ],
    },
    primaryCta: { label: 'Download for Windows', href: installerUrlFor('streammaxxing'), external: true },
    secondaryCta: undefined,
    glyph: '⚡',
    logo: '/logos/streammaxxing.png?v=2',
    icon: '/logos/streammaxxing-icon.png',
    accentHex: '#22d3a0',
    // Real hero shot: the Command Center dashboard — the "everything in one app" proof.
    screenshots: ['/screenshots/streammaxxing/howto/command-center.webp'],
    // Product trailer — a music-scored showcase of the Command Center + overlay
    // studio. Renders full-width under the hero (streammaxxing keeps the wide
    // shot, not the aside), replacing the static command-center still.
    demoVideo: {
      src: '/screenshots/streammaxxing/demo-cut-trailer.mp4?v=3',
      src720: '/screenshots/streammaxxing/demo-cut-trailer-720.mp4?v=3',
      poster: '/screenshots/streammaxxing/demo-cut-trailer-poster.jpg?v=3',
    },
  },
  {
    slug: 'snipemaxxer',
    name: 'Snipemaxxer',
    category: 'Fortnite + Valorant',
    status: 'beta',
    version: releaseRegistry.snipemaxxer.version ?? undefined,
    tagline: 'Read the lobby. Review the round.',
    description:
      'Pick the game you play: Fortnite gets a tournament desk for live standing, replay scouting, Strategy Lab, and coaching; Valorant gets read-only Riot context, match reports, teammate intel, crosshairs, and alerts. One focused Windows app, two different toolkits.',
    longDescription:
      'Use the mode for the game you play. Fortnite is the tournament desk: Epic standing, qualify math, replay-backed Scout, full-map Strategy Lab review, Reports, and a voice coach. Valorant is the session desk: rank, RR, peak, completed-match history, live phase and full lobby, teammate intel and skins, friends, personal offers, watchlists, alerts, and a local crosshair vault. Both modes keep reports in the same window and label live, delayed, cached, and unavailable data honestly.',
    features: [
      {
        title: 'Fortnite tournament desk.',
        body: 'Keep Epic standing, points, rank, games left, cutoff, event timing, freshness, and the placement-vs-push call in one view. Standing data stays current; replay data is slower by design.',
      },
      {
        title: 'Fortnite replay scout.',
        body: 'When Epic\'s official server replay lands, name the field, pin pros and live streamers, map drops, and surface keyable targets, threats, survivors, and loadout reads.',
      },
      {
        title: 'Strategy Lab + voice coach.',
        body: 'Compare official replay IDs, isolate a team, and scrub the full map from landing to endgame: player landings, observed pre-rotate loot paths, route timing, team shape, killfeed moments, captured zone rings, and the decision spine. Exact item pickups stay labeled unavailable when the replay packet does not expose them.',
      },
      {
        title: 'Valorant session intelligence.',
        body: 'Track rank, RR, peak, and completed matches, then attach read-only to Riot Client for agent select or in-match phase, the full lobby split, teammate intel, friends, personal offers, and teammate skins when Riot returns them.',
      },
      {
        title: 'Reports, crosshairs, alerts.',
        body: 'Open Fortnite and Valorant reports in one window. Keep a local crosshair vault, persistent watchlists, and notifications for friends, players, matches, and skins.',
      },
      {
        title: 'Boundaries you can see.',
        body: 'Live, delayed, cached, offline, and unavailable are separate states. No game-memory reading, no Riot password collection, no login automation, and no session tokens exposed to the renderer.',
      },
    ],
    zones: [
      {
        eyebrow: '01 / THE SPLIT',
        headline: 'Two games. One command desk.',
        body: 'Snipemaxxer keeps each game\'s real data path visible: Fortnite tournament standing and replay intelligence on one side, Valorant Riot context and match history on the other. Reports stay in the same window.',
        visual: {
          kind: 'chips',
          chips: [
            { label: 'Fortnite', value: 'standing + replay', emphasize: true },
            { label: 'Valorant', value: 'Riot + matches', emphasize: true },
            { label: 'Reports', value: 'one window' },
            { label: 'Freshness', value: 'always labeled' },
          ],
          caption: 'Different data paths. One honest read.',
        },
      },
      {
        eyebrow: '02 / FORTNITE',
        headline: 'Know the lobby before your next drop.',
        body: 'Use the official replay to see who shared your game, where they landed, who survived, and how much pressure your drop faced. Track exact names, compare routes, and turn the evidence into a smarter next-game call.',
        visual: { kind: 'image', src: '/screenshots/snipemaxxer/fortnite-home.webp', alt: 'Snipemaxxer Fortnite tournament desk captured from the current app.' },
      },
      {
        eyebrow: '03 / FORTNITE REPLAY',
        headline: 'See the lobby the game hides.',
        body: 'When Epic\'s official server replay becomes available, Snipemaxxer names the field, flags pros and live streamers, maps drops, and gives you a Right Now read on keyable targets, threats, survivors, and loadouts.',
        visual: { kind: 'image', src: '/screenshots/snipemaxxer/fortnite-scout.webp', alt: 'Snipemaxxer Fortnite Scout surface captured from the current app.' },
      },
      {
        eyebrow: '04 / STRATEGY LAB',
        headline: 'Copy decisions. Not just drops.',
        body: 'Study tournament replays by team or player in an interactive map scrub. Compare where each player lands, observed movement and loot paths, route timing, team shape, contest pressure, killfeed moments, captured zone rings, and endgame position. The board separates replay facts from inference.',
        visual: {
          kind: 'image',
          src: '/screenshots/snipemaxxer/fortnite-strategy-lab.webp',
          alt: 'Snipemaxxer Strategy Lab replay comparison surface captured from the current app.',
        },
      },
      {
        eyebrow: '05 / VALORANT LINK',
        headline: 'Live context, read-only.',
        body: 'Attach to Riot Client on the same PC or through the one-time gaming-PC link. Read the current phase, lobby, team split, ranks, friends, personal offers, and teammate skins when Riot returns them.',
        visual: {
          kind: 'chips',
          chips: [
            { label: 'Same PC', value: 'local lockfile', emphasize: true },
            { label: 'Two PCs', value: 'one-time relay', emphasize: true },
            { label: 'Riot access', value: 'read-only' },
            { label: 'Credentials', value: 'stay on-device' },
          ],
          caption: 'No Riot password. No login automation. No session token in the renderer.',
        },
      },
      {
        eyebrow: '06 / VALORANT REPORTS',
        headline: 'Review the round with receipts.',
        body: 'Completed-match reports carry map, agent, K/D/A, score, headshots, and a full lobby. The round spine adds KAST, trades, first deaths, clutches, and economy when the provider includes those fields.',
        visual: {
          kind: 'image',
          src: '/screenshots/snipemaxxer/valorant-live-report.webp',
          alt: 'Snipemaxxer Valorant live full-lobby report captured from the current app.',
        },
      },
    ],
    stats: [
      { label: 'Modes', value: '2' },
      { label: 'Reports', value: '1 window' },
      { label: 'Riot path', value: 'Read-only' },
      { label: 'Freshness', value: 'Labeled' },
    ],
    primaryCta: { label: 'Download for Windows', href: installerUrlFor('snipemaxxer'), external: true },
    secondaryCta: { label: 'Get launch updates', href: waitlistUrl('snipemaxxer'), external: true },
    mobileCompanion: {
      installerUrl: 'https://dl.maxxtopia.com/maxxtopia-companion/Maxxtopia-Companion-Setup-0.1.5.exe',
      mobileUrl: 'https://mobile.maxxtopia.com/',
    },
    glyph: '⌖',
    logo: '/logos/snipemaxxer-brand.svg',
    accentHex: '#ffb547',
    updateAccentHex: '#ff3f69',
    accent2Hex: '#ff6472',
    screenshots: ['/screenshots/snipemaxxer/valorant-home-live.webp', '/screenshots/snipemaxxer/fortnite-home.webp'],
    demoVideo: {
      src: '/screenshots/snipemaxxer/demo.mp4',
      src720: '/screenshots/snipemaxxer/demo-720.mp4',
      poster: '/screenshots/snipemaxxer/demo-poster.jpg',
      hasAudio: false,
    },
    heroStat: { value: '2', label: 'games · one local command desk' },
  },
  {
    slug: 'crosshairmaxxing',
    name: 'Crosshairmaxxing',
    category: 'Competitive Overlay',
    status: 'preview',
    tagline: 'Zero-Delay Custom Crosshairs. Built for Every Slot.',
    description:
      'A native Windows crosshair studio for competitive players: build a reticle, assign it to gameplay states, and keep the runtime separate from the editor.',
    longDescription:
      'Create a centered crosshair with vector layers or imported media, assign different looks to slots and ADS, then launch the small Runtime when you play. The current preview is portable and intentionally non-invasive: no injection, game-memory reads, DirectX hooks, or synthetic input.',
    features: [
      {
        title: 'Build it without a mystery box.',
        body: 'Edit arms, gaps, thickness, outline, opacity, full-range color, and layered effects with a live preview that keeps the center locked by default.',
      },
      {
        title: 'Give every state a read.',
        body: 'Assign crosshairs to gameplay slots and an ADS override, so the reticle can change when your current weapon or aim state changes.',
      },
      {
        title: 'Bring your own art.',
        body: 'Import PNG, JPG, SVG, or GIF assets, scale them inside the bounded preview, and keep animation clearly labeled as an optional extra workload.',
      },
      {
        title: 'Keep Studio out of the fast path.',
        body: 'Studio edits and saves. Runtime stays tiny, click-through, event-driven, and independent when you close the editor for Tournament Mode.',
      },
      {
        title: 'Use the input you already use.',
        body: 'Keyboard bindings use the native Raw Input path; controller cycling is configured separately so the editor does not pretend a controller is a keyboard.',
      },
      {
        title: 'Boundaries stay visible.',
        body: 'The architecture avoids DLL injection, DirectX/Present hooks, process-memory reads, kernel drivers, synthetic input, and virtual controllers. That is a design boundary, not an Epic endorsement.',
      },
    ],
    stats: [
      { label: 'Release state', value: 'Preview' },
      { label: 'Package', value: 'Portable ZIP' },
      { label: 'Target', value: 'Windows x64' },
      { label: 'Editor path', value: 'Build → assign → save' },
    ],
    primaryCta: { label: 'See the Windows preview', href: '#download' },
    secondaryCta: { label: 'See how it works', href: '#inside' },
    glyph: '◎',
    logo: '/logos/crosshairmaxxing.png',
    icon: '/logos/crosshairmaxxing.png',
    accentHex: '#00e5ff',
    accent2Hex: '#e25bff',
    zones: [
      {
        eyebrow: '01 / BUILD',
        headline: 'Start with one clean reticle.',
        body: 'The first screen should answer one question: what do I want to see? Pick a preset or build from the centered default, then use the deeper layer editor only when you need it.',
        visual: {
          kind: 'chips',
          chips: [
            { label: 'Vector layers', value: 'Arms, dot, ring and outline', emphasize: true },
            { label: 'Color Lab', value: 'Hue, saturation, value and alpha', emphasize: true },
            { label: 'Import', value: 'PNG · JPG · SVG · GIF' },
            { label: 'Alignment', value: 'Centered by default' },
          ],
          caption: 'Simple starting point. Deep editor when you want it.',
        },
      },
      {
        eyebrow: '02 / ASSIGN',
        headline: 'One profile. Every moment that matters.',
        body: 'Keep your normal and ADS looks together, then map them to the gameplay slots you actually use. The editor shows the assignment before you save it.',
        visual: {
          kind: 'chips',
          chips: [
            { label: 'Normal', value: 'Primary slot crosshair', emphasize: true },
            { label: 'ADS override', value: 'Optional held-state look', emphasize: true },
            { label: 'Keyboard', value: 'Raw Input slot bindings' },
            { label: 'Controller', value: 'Cycle path configured separately' },
          ],
          caption: 'A visible assignment beats a hidden rule.',
        },
      },
      {
        eyebrow: '03 / RUNTIME',
        headline: 'Close the editor. Keep the reticle.',
        body: 'Studio and Runtime are separate on purpose. Runtime uses a small bounded overlay and redraws on state changes; animation is opt-in and clearly marked as a different performance class.',
        visual: {
          kind: 'tiles',
          tiles: [
            { label: 'Studio', value: 'Create · preview · save', mark: 'EDIT' },
            { label: 'Runtime', value: 'Show · hide · switch', mark: 'PLAY' },
            { label: 'Tournament mode', value: 'Studio closes', mark: 'FOCUS' },
            { label: 'Visibility', value: 'Matched profile only', mark: 'SAFE' },
          ],
          caption: 'The editor is optional while you play.',
        },
      },
      {
        eyebrow: '04 / RELEASE',
        headline: 'A preview you can actually inspect.',
        body: 'v0.1.14 is published as a portable Windows x64 ZIP. The public download and updater manifest are live; package integrity, app installation, and the physical pass-through acceptance are verified separately.',
        visual: {
          kind: 'bars',
          bars: [
            { label: 'Source + release build', value: 'Passed', ratio: 1, emphasize: true },
            { label: 'Extracted package smoke', value: 'Passed', ratio: 1, emphasize: true },
            { label: 'Public download host', value: 'Live', ratio: 1 },
            { label: 'Real Fortnite + Notepad', value: 'Passed', ratio: 1 },
          ],
          caption: 'The download, manifest, updater, and physical pass are all named gates.',
        },
      },
    ],
  },
  {
    slug: 'playlistmaxxing',
    name: 'Playlistmaxxing',
    category: 'Music',
    status: 'live',
    tagline: 'Every platform. One music library.',
    description:
      'A browser music library for Spotify, SoundCloud and YouTube. Paste tracks or playlists, discover new music, and keep it all in one place.',
    longDescription:
      'Bring Spotify, SoundCloud and YouTube into one browser library. Paste tracks or whole playlists, discover music from your own library, and manage it with search, playlists, shuffle, lyrics and a pop-out player. No account or install; Copy code and Paste code move your library to another device.',
    features: [
      {
        title: 'Three sources. One library.',
        body: 'Keep Spotify, SoundCloud and YouTube together. Search, sort, shuffle and build playlists without switching tabs.',
      },
      {
        title: 'Paste what you already use.',
        body: 'Add a track, playlist, album or set. Spotify imports look for full-song matches, and anything unresolved stays visible so you can fix it.',
      },
      {
        title: 'Discover from your own taste.',
        body: 'Get recommendations from artists already in your library. Preview, hide or mute what you do not want, then add what fits.',
      },
      {
        title: 'Keep playback within reach.',
        body: 'Pop out a floating vinyl player, scrub, pause, skip and adjust volume while you browse other tabs.',
      },
      {
        title: 'Lyrics that move with the song.',
        body: 'Synced lyrics advance line by line and pull colors from the cover art, all in the same window.',
      },
      {
        title: 'No account or lock-in.',
        body: 'Your library stays on this device. Copy code, Paste code or Export a file when you want to move or back it up.',
      },
    ],
    stats: [
      { label: 'Platforms, one page', value: '3' },
      { label: 'Accounts needed', value: '0' },
      { label: 'To install', value: 'Nothing' },
      { label: 'Cost', value: 'Free' },
    ],
    primaryCta: { label: 'Open Playlistmaxxing', href: 'https://music.maxxtopia.com', external: true },
    glyph: '♫',
    logo: '/logos/playlistmaxxing.webp',
    icon: '/logos/playlistmaxxing.webp',
    accentHex: '#ff2e88',
    accent2Hex: '#00d4ff',
    screenshots: ['/screenshots/playlistmaxxing/hero.webp'],
    heroStat: { value: '3-in-1', label: 'Spotify · SoundCloud · YouTube' },
    zones: [
      {
        eyebrow: '01 · The Library',
        headline: 'Three sources. One library.',
        body: 'Keep Spotify, SoundCloud and YouTube together. Search, sort, shuffle and build playlists without switching tabs.',
        visual: {
          kind: 'chips',
          chips: [
            { label: 'Spotify', value: 'One page', emphasize: true },
            { label: 'SoundCloud', value: 'One page', emphasize: true },
            { label: 'YouTube', value: 'One page', emphasize: true },
          ],
          caption: 'Three platforms, side by side · one turning page.',
        },
      },
      {
        eyebrow: '02 · The Paste',
        headline: 'Paste a link. Keep the song.',
        body: 'Paste a track, playlist, album or set. Playlistmaxxing finds a playable source; if a Spotify song needs help, it stays in Transfer issues with its original link and a fix path.',
        visual: {
          kind: 'chips',
          chips: [
            { label: 'Paste it in', value: 'Track, playlist, album or set', emphasize: true },
            { label: 'Match the song', value: 'Find a full-song source', emphasize: true },
            { label: 'Fix what needs help', value: 'Nothing disappears', emphasize: true },
          ],
          caption: 'Paste it in · playable when matched · fix it when not.',
        },
      },
      {
        eyebrow: '03 · The Discover',
        headline: 'Discover music from your library.',
        body: 'Use artists already in your library as seeds. Preview a recommendation, hide a song, mute an artist or add what you want to keep.',
        visual: {
          kind: 'chips',
          chips: [
            { label: 'Start with your artists', value: 'Recommendations use your library', emphasize: true },
            { label: 'Preview a pick', value: 'Add it if it fits', emphasize: true },
            { label: 'Control the mix', value: 'Hide a song or mute an artist', emphasize: true },
          ],
          caption: 'Your taste is the starting point.',
        },
      },
      {
        eyebrow: '04 · The Mini-Player',
        headline: 'Keep playback within reach.',
        body: 'Pop out a floating vinyl player that stays visible while you browse other tabs. Scrub, pause, skip and adjust volume without losing your place.',
        visual: {
          kind: 'chips',
          chips: [
            { label: 'Pop-out player', value: 'Stays visible while you browse', emphasize: true },
            { label: 'Scrub + skip', value: 'Find the exact moment', emphasize: true },
            { label: 'Volume + now playing', value: 'Keep playback in reach', emphasize: true },
          ],
          caption: 'Your music stays with you.',
        },
      },
      {
        eyebrow: '05 · The Lyrics',
        headline: 'Lyrics that move with the song.',
        body: 'Synced lyrics advance line by line and pull colors from the cover art, so the words stay with the music in the same window.',
        visual: {
          kind: 'chips',
          chips: [
            { label: 'Synced lines', value: 'Follow along as the song plays', emphasize: true },
            { label: 'Artwork palette', value: 'Colors pulled from the cover', emphasize: true },
            { label: 'Karaoke mode', value: 'Sing without leaving the page', emphasize: true },
          ],
          caption: 'Music and words in the same view.',
        },
      },
      {
        eyebrow: '06 · The Controls',
        headline: 'Run the library your way.',
        body: 'Create and rename playlists, reorder songs, search, shuffle, find duplicates, clear the library and fix songs that get stuck.',
        visual: {
          kind: 'chips',
          chips: [
            { label: 'Build playlists', value: 'Create, rename and reorder', emphasize: true },
            { label: 'Keep it clean', value: 'Search, shuffle and find duplicates', emphasize: true },
            { label: 'Repair playback', value: 'Fix stuck songs or clear all', emphasize: true },
          ],
          caption: 'Useful controls, not clutter.',
        },
      },
      {
        eyebrow: '07 · No Account',
        headline: 'Your library goes with you.',
        body: 'No login or sign-up. Your library stays saved on this device; Copy code and Paste code move it to another device, including your phone, while Export keeps a file backup.',
        visual: {
          kind: 'chips',
          chips: [
            { label: 'No account', value: 'Start using it immediately', emphasize: true },
            { label: 'Copy + Paste code', value: 'Move it to your phone or another device', emphasize: true },
            { label: 'Export file', value: 'Keep your own backup', emphasize: true },
          ],
          caption: 'Your library stays yours.',
        },
      },
    ],
  },
];

export const liveProducts = products.filter((p) => p.status === 'live');
export const upcomingProducts = products.filter((p) => p.status !== 'live');

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function statusLabel(status: ProductStatus): string {
  switch (status) {
    case 'live':
      return 'Live';
    case 'preview':
      return 'Preview';
    case 'beta':
      return 'Beta';
    case 'waitlist':
      return 'Waitlist';
    case 'soon':
      return 'Coming soon';
    case 'dev':
      return 'In development';
  }
}

/** Two-letter monogram from product name (e.g., "Optimizationmaxxing" → "OM"). */
export function monogram(name: string): string {
  const root = name.replace(/maxx(er|ing)$/i, '');
  return (root[0] + 'M').toUpperCase();
}
