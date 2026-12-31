# CrosshairMaxxing v0.1.20 release continuity

## Scope

This release publishes the CrosshairMaxxing v0.1.20 Windows x64 preview and
the matching Maxxtopia product/download-page copy. The release adds the quiet
Studio startup update check and compact verified-update banner while keeping
the existing manual Settings updater.

## Source and package evidence

- Canonical native checkout:
  `C:\Users\Diggy\Documents\Codex\2026-12-30\uhh\work\crosshairmaxxing-v016-release`.
- Native feature commit: `495057b` (`feat: add startup update banner`).
- Published ZIP:
  `CrosshairMaxxing-v0.1.20-windows-x64.zip`.
- ZIP size: `4,879,983` bytes.
- ZIP SHA-256:
  `cce37144989559c65452e10c895898857fc904e917255207170c0d1d20790556`.
- The extracted package launch gate passed per-user installation, Desktop and
  Start Menu shortcut creation, first and second launch, clean Studio/Runtime
  shutdown, and zero package-process leaks.

## Updater publication

- Public manifest:
  `https://dl.maxxtopia.com/crosshairmaxxing/latest.json`.
- Public ZIP:
  `https://dl.maxxtopia.com/crosshairmaxxing/CrosshairMaxxing-v0.1.20-windows-x64.zip`.
- The manifest was uploaded after the versioned ZIP and reports the exact
  public URL, byte count, SHA-256, and `mandatory: false`.
- An independent public ZIP download matched the local byte count and
  SHA-256. Public HEAD/body checks returned HTTP 200 with the expected content
  type and cache policy.

## Website publication

- Site source commit: `1965189` (`release: publish CrosshairMaxxing v0.1.20 site`).
- The commit was pushed to `MaxxTopia/maxxtopia` `origin/main`.
- GitHub Actions Pages workflow run: `53043933561`.
- The workflow completed successfully, including the Astro build, release
  truth check, sitemap check, and Cloudflare Pages deployment.
- The live product route is:
  `https://maxxtopia.com/crosshairmaxxing/`.
- The live route shows v0.1.20, the exact public ZIP URL, the startup-banner
  copy, and the Settings fallback. Live `/updates.json` contains the matching
  v0.1.20 release entry.

## Verification boundary

Built, tested, packaged, published, deployed, and web/artifact verified-live
are complete for v0.1.20. The visible in-app update flow was not exercised
from an older installed package against a newer manifest in this release
session, and no real-game or second-PC acceptance is claimed here.

## Diggy-owed tests and next move

1. On the other Windows PC, download the public v0.1.20 ZIP, extract it, and
   open only the top-level `CrosshairMaxxing.exe`.
2. Confirm the per-user install, Desktop shortcut, no visible command window,
   clean close from the top-right X, and relaunch behavior.
3. If an older installed build is available, confirm the startup banner,
   verified download, `Later`, and `Restart & Install` flow. Otherwise, the
   banner's newer-version path still needs a controlled future-manifest test.
4. Separately test the crosshair in the intended games and record physical
   keyboard/controller evidence; this release does not claim universal
   fullscreen or anti-cheat compatibility.

## Recovery

The source repositories, release ZIP, manifest, build commands, and exact
checksums are recorded in the native CrosshairMaxxing `CONTINUITY.md` and
`docs/PUBLIC-RELEASE-CHECKLIST.md`. The site checkout retains the focused
release commit and this addendum. Keep an off-machine copy of these continuity
records for disaster recovery.
