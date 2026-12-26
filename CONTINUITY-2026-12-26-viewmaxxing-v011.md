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

- `npm ci`, `npm run build`, and `git diff --check` passed in this isolated
  checkout. Only the intended CTA source files and this continuity note were
  staged.
- Commit `3314054` (`Update Viewmaxxing Windows beta CTA for v0.1.1`) was pushed
  to `MaxxTopia/maxxtopia` `main`. GitHub Actions deployment run `51875625813`
  completed successfully.
- Live `https://maxxtopia.com/viewmaxxing/` returned HTTP 200 and points to the
  pinned v0.1.1 installer; the old v0.1.0 installer URL is absent. The browser
  beta copy accurately states that the updater bundle is signed while the
  installer is not Authenticode-signed.
- Viewmaxxing source commit `a2aed87` was pushed to `viewmaxxing` `main`, the
  Pages deployment is live, and standard GitHub Release `v0.1.1` is published
  with the installer, `.sig`, and `latest.json`. The public manifest returned
  HTTP 200 with version `0.1.1` and matching installer/signature fields.
- The installed v0.1.0 -> v0.1.1 updater canary completed after user
  confirmation: the app relaunched as v0.1.1, loaded the catalog, and the
  manual check reported `Up to date`.

## Recovery and next action

Keep this checkout isolated and preserve the canonical dirty checkout. The
v0.1.1 CTA and release publication are complete. The next useful work is a
separately scoped post-update playback canary if a native route needs more
proof; do not treat the updater result as a complete catalog playback audit.
