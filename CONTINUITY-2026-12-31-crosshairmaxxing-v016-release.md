# CrosshairMaxxing v0.1.16 site release

## Scope and decisions

- Updated the public CrosshairMaxxing page to make the first launch obvious:
  extract the ZIP, open the top-level `CrosshairMaxxing.exe`, and let it start
  Runtime plus Studio together.
- Kept optional setup and shortcut helpers in `support\\`; users do not need to
  find or run the updater manually. Future updates are initiated in Studio at
  `Settings -> Check for Updates`, where the existing verified update path
  remains the source of truth.
- The public release rail is the exact v0.1.16 package and manifest below. The
  product remains an unsigned portable Windows preview; no signing or Epic /
  anti-cheat approval claim is made.

## Changed site files

- `src/components/CrosshairMaxxingHero.astro`
- `src/components/CrosshairMaxxingLaunch.astro`
- `src/data/changelog.json`
- `src/data/products.ts`
- `src/data/release-registry.ts`

## Verification

- `npm ci` passed. npm reported the repository's existing audit summary of 30
  vulnerabilities (1 low, 8 moderate, 19 high, 2 critical); no audit-fix
  mutation was run as part of this release.
- `npm run build` passed: release-truth, sitemap checks, and 35 generated Astro
  pages including `/crosshairmaxxing/`.
- Local route returned HTTP 200. Desktop 1440x900 and mobile 390x844 browser
  checks showed the new v0.1.16 launch guidance and no console errors.
- CI uses Node 20; the local build was run with Node 24.14.1 / npm 11.11.0.

## Release state

- ZIP: `https://dl.maxxtopia.com/crosshairmaxxing/CrosshairMaxxing-v0.1.16-windows-x64.zip`
- Manifest: `https://dl.maxxtopia.com/crosshairmaxxing/latest.json`
- ZIP size: `3365657` bytes
- ZIP SHA-256: `9c10c6ddcc832c063dd074d0e0aeda9e7b272aa6f2288cd3fd1935558c7c8be9`
- Both public objects were independently fetched and verified against the
  staged package and manifest.
- Site changes are committed from this isolated worktree and are intended for
  `origin/main`; GitHub Actions must complete the normal Cloudflare Pages
  deployment before the page is called live.

## Remaining acceptance boundary

- Diggy still needs to run the exact v0.1.16 ZIP on the other PC or a clean
  Windows profile, confirm the top-level launcher behavior, and perform the
  real Fortnite acceptance pass. Local Windows launch, duplicate-launch,
  setup, migration, uninstall, source tests, and website checks do not prove
  that separate-machine/gameplay gate.

## Recovery and next move

From the site repository root, run `npm ci` and `npm run build`. Deploys are
performed by pushing the intended commit to `main`; then verify the production
route, `updates.json`, the R2 manifest, and the versioned ZIP independently.
The next useful action after publication is Diggy's other-PC / clean-profile
and Fortnite acceptance, followed by collecting first-user reports rather than
adding another onboarding surface.
