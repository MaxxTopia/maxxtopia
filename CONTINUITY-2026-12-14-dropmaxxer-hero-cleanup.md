# Dropmaxxer hero cleanup — 2026-12-14

## Scope

Refined the Dropmaxxer hero flight-planning tablet in `src/components/DropmaxxerHero.astro` after visual review of the current-season map presentation.

## Decisions and changes

- Replaced the oversized dark map callouts with three compact anchored markers for jump, cut, and target.
- Tightened the static route geometry so JUMP stays on the upper bus line and CUT/TARGET form a compact approach into Bluebell Bluffs, matching the denser rhythm of the app preview.
- Removed the decorative left radar/ring from the hero.
- Removed the bottom route-switch bar and the floating fastest-route HUD.
- Removed `FASTEST` from the hero's route label, fact row, stat copy, and lede; the hero now describes one `JUMP + CUT` flight path.
- Increased map saturation and brightness and replaced the heavy vignette with a restrained cyan/warm wash so the map remains the focal element.
- Kept the current-season map asset and the existing lower-page clickable walkthrough/feature frames unchanged.

## Repository and release state

- Canonical repository remains `C:\Users\Diggy\projects\maxxtopia`; it was not modified.
- Worktree: `C:\Users\Diggy\.codex\worktrees\dropmaxxer-hero-cleanup\maxxtopia`.
- Branch: `codex/dropmaxxer-hero-cleanup-20261214`, currently at `7823629` (`Fix QA worker build status reporting`) with the earlier `8133d63` map-visual commit in its history.
- Changed source is local and uncommitted in the isolated worktree.
- Nothing from this pass has been pushed, deployed, or verified on production.

## Verification

- `git diff --check` passed.
- `npm ci` completed in the isolated worktree. npm reported existing audit findings; no dependency changes were made.
- `npm run build` passed, including `check:release-truth` and `check:sitemap`.
- Local preview checked at 1440x900 and 390x844: the tightened marker path renders as three distinct, non-overlapping markers; no hero `FASTEST`, radar, HUD, or route-switch elements; body has no horizontal overflow; current-season map asset loads.
- Existing lower-page map walkthrough buttons were still present; the current-season map lightbox opened the 2048x2048 asset and closed with Escape.

## Known scope boundary

The lower-page Dropmaxxer app/how-to copy still explains the real Flight Plan as Fastest versus Safe. This pass removes the fastest treatment from the requested hero visual only; changing the explanatory content or embedded app behavior would be a separate product decision.

## Next action

Have Diggy review the local visual. If approved, commit only the hero source and this continuity note as appropriate, push the intended branch/main release, wait for Cloudflare Pages, and verify `/dropmaxxer/` production plus the clickable map walkthrough.

## Build and release commands

```powershell
npm ci
npm run build
npm run preview -- --host 127.0.0.1 --port 4321
```

Website release follows the repository's documented GitHub-to-Cloudflare Pages workflow; do not deploy a Worker for this website-only change.
