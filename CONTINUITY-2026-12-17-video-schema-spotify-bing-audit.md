# Video schema, Spotify, and Bing audit — 2026-12-17

## Scope

Investigated the reported Google Search Console video `uploadDate` error, the
Bing crawl-rate warning, and the Spotify developer-tier deadline. The focused
release was rebased onto the current `origin/main` head in the isolated
worktree `C:\Users\Diggy\.codex\worktrees\seo-video-schema\maxxtopia`.

## Source change

- Updated `src/pages/[slug].astro` so a `VideoObject` is emitted only when the
  product has both demo video media and a verified release `publishedAt`.
- A video without a verified date now omits the structured-data object instead
  of emitting incomplete markup that violates Google's required field.
- Snipemaxxer remains without a fabricated publication date; its release
  registry has `publishedAt: null`.

## Verification before publish

- `npm ci` completed in the isolated worktree. npm reported 25 pre-existing
  dependency advisories; no dependency update was attempted.
- `npm run build` passed on the current remote base, including release-truth
  and sitemap checks. Astro built 34 pages.
- Generated output contains three `VideoObject` blocks, all with `uploadDate`:
  Optimizationmaxxing, Discordmaxxer, and Streammaxxing. Snipemaxxer contains
  no `VideoObject` block.
- `git diff --check` passed.

## Dashboard state

- Diggy accepted the Spotify Developer Terms in Chrome. The Spotify dashboard
  now opens normally and shows the `DT` app on the Personal Web API tier.
- Bing Webmaster Tools is signed in for `maxxtopia.com`. Crawl Control is set
  to `Default`; no account setting was changed.

## Release state

- The canonical checkout `C:\Users\Diggy\projects\maxxtopia` was not edited.
- No worker deploy or credential change is in scope.
- The source repair and this note are staged for a focused push to `main`.
- After the push, GitHub Actions must finish the Cloudflare Pages deployment
  before the site can be called live.

## Remaining verification

- Confirm the matching GitHub Actions deploy succeeds.
- Recheck `https://maxxtopia.com/snipemaxxer/` and the other video routes for
  HTTP 200 and the expected JSON-LD.
- Request Google Search Console validation after the live fix is confirmed.
- Do not add a Snipemaxxer `uploadDate` until an independently verified
  publication timestamp exists.

## Best next action

Push the two intended files to `origin/main`, watch the Pages workflow, then
perform the live route and JSON-LD checks and report build, push, deployment,
and verified-live states separately.
