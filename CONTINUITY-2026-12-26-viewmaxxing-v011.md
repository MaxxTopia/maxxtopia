# Viewmaxxing v0.1.1 Windows Beta CTA -- 2026-12-26

## Scope

This isolated checkout contains only the public `maxxtopia.com/viewmaxxing/`
CTA and release-copy portion of the Viewmaxxing v0.1.1 Windows Beta polish
pass. The canonical `C:\Users\Diggy\projects\maxxtopia` checkout remains
untouched and may contain unrelated user work.

## Changes

- Updated `src/data/release-registry.ts` from Viewmaxxing `0.1.0` to `0.1.1`.
  The download remains the stable `/releases/latest/download/` asset and the
  release page remains the GitHub Releases page.
- Updated `src/components/ViewmaxxingWindowsBeta.astro` so the page copy keeps
  the browser beta available while the desktop beta matures and accurately
  explains that the updater bundle is signed while the installer is not
  Authenticode-signed.
- No product security, relay, cookie/header stripping, or telemetry code is in
  this checkout.

## Verification and publication

- Pending in this checkout: `npm ci`, `npm run build`, `git diff --check`, an
  explicit-only commit, push to `MaxxTopia/maxxtopia` main, and live GET/CTA
  verification.
- Viewmaxxing source commit already published from the companion isolated
  checkout: `a2aed87` (`codex/viewmaxxing-v011`), pushed to `viewmaxxing` main.
- Viewmaxxing Pages deployment already completed from the companion checkout;
  the live bundle contains the desktop-beta banner and v0.1.1 release CTA.
- The GitHub `v0.1.1` release and updater manifest publication remain pending.

## Recovery and next action

Keep this checkout isolated and stage only the two CTA source files plus this
continuity note. After the Maxxtopia deployment is live, publish the signed
Viewmaxxing installer, `.sig`, and `latest.json`, then verify the public
manifest and the installed v0.1.0 -> v0.1.1 updater loop separately.
