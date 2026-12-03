# Continuity - 2026-12-02 SEO hardening

## Scope

Improve Maxxtopia's public discoverability, search-result accuracy, internal
guide discovery, structured data, and measurement readiness without restoring
the removed homepage `Find your fix` block or changing product claims.

## Recovered state

- Canonical checkout: `C:\Users\Diggy\projects\maxxtopia` is dirty and was
  not edited.
- Isolated worktree: `C:\Users\Diggy\projects\maxxtopia-seo-20261117`.
- Branch: `codex/seo-maxxtopia-20261117`, fast-forwarded to `origin/main`
  at `a0ff2e8` before this pass.
- Existing untracked `_IF-YOU-LOSE-CLAUDE.txt` is preserved and must not be
  staged as part of this work.
- Search Console evidence from the current live property: 156 clicks, 5.75K
  impressions, 2.7% CTR, average position 8.3 over the last three months;
  35 pages indexed in the full property and 27 of 34 sitemap URLs indexed.
- Google Analytics is not configured in the signed-in account, so visitor and
  referral totals are not currently available from GA4.

## Changes made

- Keep `Organization` structured data site-wide, but emit `WebSite` only on
  the homepage and remove the unsupported homepage search action.
- Improve guide article image selection and visible breadcrumb completeness.
- Add a restrained, data-backed guide desk section to the homepage.
- Add manifest/apple-touch metadata and keep measurement opt-in through the
  existing Cloudflare Web Analytics token gate; no new tracking code was added.
- Refresh the high-impression updates page and two guide titles/descriptions
  while keeping the underlying guide claims accurate.
- Make `SoftwareApplication` free/available markup conditional on a product
  being live, so beta and in-development pages do not advertise a false offer.
- Add Guides and Updates to the footer's internal-link network.

## Verification and release gate

- Required: `npm run build`, `git diff --check`, sitemap/release checks, local
  preview route checks, and changed-page metadata/asset checks.
- Completed: `npm ci`, `npm run build`, `git diff --check`, local preview checks
  for homepage, guides, updates, product, manifest, favicon, and guide OG image;
  the visual desktop preview showed the guide desk and existing homepage system
  rendering together.
- Security note: `npm audit --omit=dev --audit-level=high` still reports 18
  advisories, including a critical Astro family requiring a breaking Astro 7
  upgrade. Do not run `npm audit fix --force` inside this SEO release; handle
  the framework upgrade as a separate tested dependency-security project.
- Do not push or deploy in this pass without Diggy's explicit approval for
  this release. Report source, build, commit, push, deploy, and live states
  separately.

## Best next move

Complete the local hardening pass, inspect the homepage and guide output, then
ask for explicit publication approval. After publication, request Google
recrawl and compare Search Console plus configured analytics after 7-14 days.
