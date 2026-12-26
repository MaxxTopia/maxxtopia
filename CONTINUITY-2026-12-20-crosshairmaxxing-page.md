# Crosshairmaxxing product page checkpoint (2026-12-20)

## Done locally

- Added the Crosshairmaxxing product entry with `preview` status, an honest
  Windows portable-ZIP release state, safety-boundary copy, four workflow
  zones, and the exact supplied logo at `public/logos/crosshairmaxxing.png`
  plus the Open Graph copy at `public/og/crosshairmaxxing.png`.
- Added the product launch section with one primary path: Download, Design,
  Play. The download control remains intentionally disabled because no
  approved public host or public URL exists yet.
- Added release-registry version `0.1.3`; the page does not invent an installer
  URL or a publication date.
- Reused the existing Maxxtopia rail and design tokens. The product page hides
  only the site-wide DailyQuote card because it covered release/workflow copy.

## Verification

- `npm run build` passed: release truth for 11 products, sitemap route check for
  19 Astro page routes, and 30 static pages built.
- Generated `dist/crosshairmaxxing/index.html` contains the product logo,
  `0.1.3`, launch copy, and trust strip, and does not contain `daily-quote`.
- The native package is local only; its actual packaged `.bat` launcher was
  smoke-tested separately and opened both Runtime and Studio successfully.

## State and next step

- Changes are local and uncommitted. No deploy or push occurred. The native
  `CrosshairMaxxing-v0.1.3` portable package is also local only and is not yet
  hosted by this site.
- Next action after user acceptance is to choose and explicitly authorize the
  public hosting/release destination; do not enable a download link before
  that decision.

## 2026-12-26 Hybrid Pro Library page and v0.1.14 manifest (LOCAL ONLY)

- Replaced the launch-only Crosshairmaxxing section with the selected hybrid
  page direction: a Studio-like Concept A hero with the exact headline
  "Zero-Delay Custom Crosshairs. Built for Every Slot.", the interactive Dark /
  Sky / Builds preview surface, the Pro Library and 1-Click Loadout Packs,
  quick-assign pills for Slots 1-5 + ADS, the clean safety boundary, and the
  updater/release card.
- Added src/components/CrosshairMaxxingHero.astro and rebuilt
  src/components/CrosshairMaxxingLaunch.astro as the lower library, workflow,
  boundary, and release experience. Updated src/pages/[slug].astro to use the
  bespoke hero and avoid the generic hero stat and feature-zone duplication on
  this page.
- Updated the Crosshairmaxxing product tagline to the approved hero headline,
  removed the old giant 0 hero stat, and moved the site release registry to
  0.1.14. No native runtime source was changed.
- Generated the ready-to-upload manifest at
  C:\Users\Diggy\Documents\Codex\2026-12-25\run-a-quick-surgical-polish-pass-3\outputs\latest.json.
  It targets
  https://dl.maxxtopia.com/crosshairmaxxing/CrosshairMaxxing-v0.1.14-windows-x64.zip,
  with size 3215898 bytes and SHA-256
  559f5aefc6ad7d15a8737ffd2b18e99374c64a45dce946bf42b41e4c1aaf31f6.
  The manifest size and hash match the local package exactly.

## Verification and release state

- npm run build passed: release truth for 11 products, sitemap route check
  for 19 Astro page routes, and 30 static pages built.
- Local production preview was checked at desktop 1280x720 and mobile 390x844.
  Both had no horizontal overflow; the exact hero headline was visible, the old
  giant stat was absent, and the Pro Library, release card, and mobile stack
  were readable.
- Browser interaction checks passed for the Dark / Sky / Builds surface,
  category filtering, pack application, ADS quick assignment, and the disabled
  release control. Browser console warnings/errors were empty.
- Changes remain local and uncommitted. The ZIP and latest.json have not been
  uploaded to dl.maxxtopia.com, and no site or native release was pushed or
  deployed. The remaining gates are Diggy's physical Fortnite + Notepad
  pass-through test and the final explicit push command.

## 2026-12-26 v0.1.14 authorized release

- Diggy explicitly authorized the release after the physical Fortnite and
  Notepad pass-through acceptance passed.
- Uploaded the exact package and manifest to the R2-backed public release rail:
  `https://dl.maxxtopia.com/crosshairmaxxing/`.
- Verified both public objects returned HTTP 200. The downloaded ZIP is
  3,215,898 bytes and hashes to
  `559f5aefc6ad7d15a8737ffd2b18e99374c64a45dce946bf42b41e4c1aaf31f6`.
  The public manifest reports version `0.1.14`, the exact URL, size, and hash.
- Enabled the Crosshairmaxxing page download CTA, set the release registry to
  the public ZIP, and kept the product status as `preview` because this is a
  portable preview package rather than a signed installer.
- `npm run build` passed after the live CTA change: release truth for 11
  products, sitemap route check for 19 Astro routes, and 30 static pages.
- Local visual checks passed at desktop 1280x720 and mobile 390x844. The live
  release card, CTA, safety boundary, and mobile stacking were readable with
  no observed overlap in the checked viewport.

## Remaining release gates

- The Maxxtopia site commit still needs to be pushed to `main`; GitHub Actions
  must complete the normal Cloudflare Pages deployment before the production
  page is called live.
- The native Crosshairmaxxing repository still needs its explicit local
  v0.1.14 commit/tag, installation, Windows Search, taskbar-icon, and in-app
  updater acceptance checks. Keep `src/runtime.rs` untouched.
