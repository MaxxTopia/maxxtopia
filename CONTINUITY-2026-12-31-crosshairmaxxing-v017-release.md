# CrosshairMaxxing v0.1.17 Site Release Continuity

Date: 2026-12-31

## Scope and decision

Make the public onboarding match the new Windows package behavior: a user extracts the ZIP, opens the top-level CrosshairMaxxing.exe once, and gets a per-user install with Desktop and Start Menu shortcuts. The launcher then opens Runtime and Studio. Future launches use the shortcut; updater checks remain in Studio Settings.

## Worktrees and source state

- Site worktree: `C:\Users\Diggy\Documents\Codex\2026-12-30\uhh\work\maxxtopia-v016-site`
- Site branch: `codex/crosshairmaxxing-v017-site`, based on site commit `f29118b`.
- Native release worktree: `C:\Users\Diggy\Documents\Codex\2026-12-30\uhh\work\crosshairmaxxing-v016-release`
- Native release commit: `30779f9` (`release: make CrosshairMaxxing first launch self-installing`).
- The canonical native repository remains dirty and was not edited, reset, cleaned, or staged.

## Site changes

- `src/data/release-registry.ts`: CrosshairMaxxing is now v0.1.17 and points at the v0.1.17 ZIP.
- `src/data/changelog.json`: adds the v0.1.17 one-click first-launch release entry.
- `src/components/CrosshairMaxxingHero.astro`: explains the one-time install and shortcut flow above the fold.
- `src/components/CrosshairMaxxingLaunch.astro`: makes the top-level launcher, shortcut creation, and Studio update path explicit.
- `src/data/products.ts`: updates the primary CTA and release copy to v0.1.17.

## Build and package evidence

- `npm run build` passed. Release truth passed for 10 products, sitemap passed for 24 Astro routes plus `/play/spritecannon/`, and Astro built 35 pages.
- Native formatting, tests, clippy, release build, package manifest validation, and packaged launch verification passed.
- Exact public package candidate: `CrosshairMaxxing-v0.1.17-windows-x64.zip`
- Package size: `3389391` bytes.
- SHA-256: `bfa69471db8639018bde7d3ba1b3761124809fa30e4bbb9563af296ddd162973`.
- Local package launch evidence: first launch opened Runtime and Studio, created two shortcuts, second launch opened both again, and `PACKAGE_PROCESS_LEAKS=0`.
- Native packaged-launch evidence was run from `tools/Verify-PackagedLaunch.ps1` against the exact publish candidate.

## Artifact publication

- Public ZIP: `https://dl.maxxtopia.com/crosshairmaxxing/CrosshairMaxxing-v0.1.17-windows-x64.zip`
- Public manifest: `https://dl.maxxtopia.com/crosshairmaxxing/latest.json`
- R2 upload completed to bucket `aimmaxxer-dist`.
- Read-only public GET verification returned HTTP 200, `application/zip`, the expected byte count and SHA-256; the manifest returned HTTP 200, `application/json`, `no-store, max-age=0`, and v0.1.17 with the same size and hash.

## Release and deployment state

- R2 artifact and manifest are published.
- Site release commit: `d133d33` (`release: publish CrosshairMaxxing v0.1.17 onboarding`) was pushed to `origin/main`.
- GitHub Actions / Cloudflare Pages run `52936433012` completed successfully.
- Production canary passed: `/crosshairmaxxing/` returned HTTP 200 and showed v0.1.17, the first-launch install message, the shortcut message, and the versioned ZIP link. `/updates.json` returned HTTP 200 and contained the v0.1.17 entry. A live browser snapshot showed the published hero and v0.1.17 Live badge.
- Previous v0.1.16 remains the known rollback artifact at `https://dl.maxxtopia.com/crosshairmaxxing/CrosshairMaxxing-v0.1.16-windows-x64.zip`.

## User-owned acceptance gates

- Diggy still needs to extract the exact v0.1.17 ZIP on the other PC or a clean Windows profile and verify that the first launch creates the shortcuts without exposing a confusing root full of helper files.
- Fortnite visual and real-use acceptance remain separate from package/website verification.
- The build is unsigned preview software. Do not claim Epic, anti-cheat, or Fortnite approval.

## Recovery commands

From the native worktree:

```powershell
cargo fmt --all -- --check
cargo test --all-targets --all-features
cargo clippy --all-targets --all-features -- -D warnings
cargo build --release --bins
.\tools\Package-CrosshairMaxxing.ps1 -SkipBuild -OutputDirectory .\work\crosshairmaxxing-v017-package-publish
.\tools\Verify-PackagedLaunch.ps1 -PackageDirectory .\work\crosshairmaxxing-v017-package-publish\CrosshairMaxxing-v0.1.17-windows-x64
```

From the site worktree:

```powershell
npm run build
```

## Best next move

Have Diggy perform the clean-PC or other-PC first-launch test against the published ZIP, then run the Fortnite acceptance pass and collect first-user reports.

## CrosshairMaxxing v0.1.18 cleaner setup release

Date: 2026-12-31

### Release scope

- Published the v0.1.18 native package with the existing fast event-driven
  Runtime and one-click Windows launch flow intact.
- Removed the decorative `K`, `C`, and `B` keycaps from the first-time setup
  cards because they were not actual shortcuts. The first-time setup remains a
  separate draggable popup above the unchanged Studio shell, with the normal
  close button and the existing setup/binding flow.
- The public page now tells users to open only the top-level launcher, explains
  that first launch installs per-user and creates Desktop/Start Menu shortcuts,
  and points future update checks to Studio Settings.

### Public artifact and verification

- ZIP: `https://dl.maxxtopia.com/crosshairmaxxing/CrosshairMaxxing-v0.1.18-windows-x64.zip`
- Manifest: `https://dl.maxxtopia.com/crosshairmaxxing/latest.json`
- ZIP size: `3394928` bytes.
- ZIP SHA-256:
  `eefba7af34c3286be9578187b78197cee1c1c8bf9936b588afc497a7585a89b5`.
- R2 public canary passed: manifest HTTP 200 with `application/json` and
  `no-store, max-age=0`; ZIP HTTP 200 with `application/zip` and immutable
  caching; downloaded bytes and SHA-256 matched the local package.
- Native gates passed: format check, cargo check, 204 tests, strict Clippy,
  optimized release build, manifest hash verification, exact packaged launch
  first/second launch, two shortcuts, and zero process leaks. Isolated Studio
  workflow smoke passed with crosshairs `105->106`, profiles `1->2`, and
  focus-toggle/remove/reload checks.
- The performance evidence remains bounded: event-driven runtime, one initial
  display render/upload with zero idle redraws/uploads, centered display-lab
  overlay, and visible/hidden/restored display matrix passed. The passive
  latency lab had no dropped samples but did not establish input-to-photon
  timing.

### Site publication

- Site release commit `76a1ab5` was pushed to `origin/main`. The site branch
  was safely fast-forwarded over unrelated remote AdBlock commit `71dacea`
  before applying the intended CrosshairMaxxing changes.
- Cloudflare Pages workflow `52951649341` completed successfully. The site
  build passed release-truth and sitemap checks and built 35 Astro pages.
- Production canaries passed for the CrosshairMaxxing page and `/updates.json`.
  A live browser check passed at desktop and 390px mobile widths with the
  v0.1.18 badge, download CTA, first-launch copy, shortcut copy, and updater
  path visible.

### Acceptance boundary and next move

- The other-PC or clean-profile install and Fortnite visual/real-use test are
  still user-owned gates. Do not treat the package labs or site canary as proof
  of zero lag, fullscreen behavior, Epic approval, anti-cheat compatibility,
  or input-to-photon latency on Diggy's gaming PC. The package is unsigned
  preview software.
- Best next move: Diggy should download the exact public v0.1.18 ZIP, extract
  it, open only the top-level launcher, and report whether the quiet startup,
  shortcuts, and popup feel flawless on the other PC; then run the separate
  Fortnite acceptance pass.
