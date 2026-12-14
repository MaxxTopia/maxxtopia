# Maxxtopia NA East region nomenclature correction - 2026-12-14

## Scope

The public standings page still exposed the retired `NAC` / `NA Central`
region in the selector, region labels, URL state, and event-window suffix
parsing. This isolated change makes `NAE` / `NA East` the active public code
and keeps the frontend and standings Worker contract aligned.

## Changed

- `src/pages/standings.astro` now uses `NAE` and `NA East (NAE)` everywhere in
  the visible selector and active region parsing. Legacy `NAC` query values and
  event-window suffixes normalize to `NAE` before they reach the UI.
- The Worker public region list and `/cutoffs` and `/mymatches` defaults now use
  `NAE`.
- Older `NAC` query values and historical event/account tokens normalize to
  `NAE` inside the Worker. `NAC` is retained only as a non-public compatibility
  alias; it is not an active selectable or returned public region.

## Verification

- `npm run test:standings-search` passed 6/6.
- `npm run test:standings-pagination` passed 3/3.
- `npm run build` passed, including release-truth and sitemap checks.
- Built and preview-served `/standings/` checks found `NA East (NAE)`, no
  `NA Central` text, and no visible `NAC` selector option.
- `node --check worker/src/index.js` passed.
- `npx wrangler deploy --dry-run --config worker/wrangler.toml` passed.
- Worker canonicalization checks passed for `NAC -> NAE`, `NAE -> NAE`, and
  unrelated regions remaining unchanged.

## Release state and next action

- Worktree: `C:\Users\Diggy\projects\maxxtopia-nae-region-fix-20261214`.
- Source is locally changed and ready to commit; no push, Pages deployment, or
  Worker deployment was performed for this follow-up.
- The canonical dirty Maxxtopia checkout was not edited.
- If published, deploy the Worker contract and site change together, then live
  check the standings selector, an `NAE` catalog request, an old `NAC` alias
  request, and a Finals board URL before calling it verified-live.
