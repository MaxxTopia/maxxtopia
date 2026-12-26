# CrosshairMaxxing page audit and polish — 2026-12-26

## Scope

Audited and upgraded the public Astro product page at `/crosshairmaxxing/` after the v0.1.14 Studio release. The page now presents the product as a consumer-facing Windows utility, keeps the anti-cheat-safe boundary explicit, and removes internal concept/release-review copy.

This work is isolated in the `codex/crosshairmaxxing-page-polish-v2` worktree. The canonical Maxxtopia checkout was not edited directly. CrosshairMaxxing native runtime code, including `src/runtime.rs`, was not touched.

## Changed surface

- `src/components/CrosshairMaxxingHero.astro`: sharper zero-delay hero, direct v0.1.14 ZIP CTA, live Slot 1/ADS reticle switching, and in-window Dark/Sky/Builds controls.
- `src/components/CrosshairMaxxingLaunch.astro`: 95-preset Pro Library framing, search/filter/packs/quick-assign interaction, accurate featured reticle SVGs, safety architecture copy, release card, edge proof strip, and responsive layout polish.
- `src/components/CrosshairReticle.astro`: reusable bounded SVG reticle variants for the featured cards.
- `src/data/products.ts`, `src/data/release-registry.ts`, `src/pages/[slug].astro`: CrosshairMaxxing naming, public release copy, and v0.1.14 CTA truth.

## Decisions locked

- The primary download remains the live public artifact: `https://dl.maxxtopia.com/crosshairmaxxing/CrosshairMaxxing-v0.1.14-windows-x64.zip`.
- The page keeps `0ms Fullscreen · DX12 & Flip Model` as the public performance proof and moves `WM_INPUT`/no-injection language into the safety architecture section.
- The page uses soft ambient color fields, not a faint technical grid behind the bespoke hero.
- No Xbox Game Bar requirement is implied; the edge strip describes the optional legacy DX11 bridge accurately.

## Verification

- `npm ci` passed in the isolated worktree. npm reported existing audit findings (30 vulnerabilities: 1 low, 8 moderate, 19 high, 2 critical); no audit-fix mutation was run.
- `npm run build` passed after the final SVG label tweak.
- `check:release-truth` passed for 10 products.
- `check:sitemap` passed for 24 Astro page routes plus `/play/spritecannon/`.
- Astro generated 35 static pages and `/crosshairmaxxing/index.html`.
- Local browser review passed at 1280x720, 1440x900, and 390x844. Mobile and desktop had no horizontal overflow.
- Hero interaction passed: ADS changed the Studio readout to `TenZ`; Sky changed the active hero surface.
- Pro Library interaction passed: category filter, search, one-click Iconic FPS pack, ADS quick assign, and Builds background switcher.
- Local browser console had no error or warning entries during the interaction pass.
- Copy audit found no remaining `CONCEPT E`, `CONCEPT F`, `Real-game pass: Passed`, `Preview · v0.1.14`, `LIVE PREVIEW`, lowercase brand, `/ Library`, or `58+` leaks in the generated route.

## Release and deployment state

- Local page build: verified.
- Commit: pending at note creation.
- Push/deployment: pending at note creation.
- Live URL check: pending at note creation.
- v0.1.14 ZIP/latest manifest: already live and unchanged; ZIP SHA-256 is `559f5aefc6ad7d15a8737ffd2b18e99374c64a45dce946bf42b41e4c1aaf31f6`.

## Next action

Commit the isolated page polish, verify `origin/main` has not advanced, push the intended branch state to `main`, monitor the deployment, and verify the live `/crosshairmaxxing/` route plus the live ZIP CTA. Update this note with the final commit, deployment, and live-check evidence.
