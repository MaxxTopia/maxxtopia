# Continuity - 2026-12-02 SEO hardening

## Scope

Improve Maxxtopia's public discoverability, search-result accuracy, internal
guide discovery, structured data, and measurement readiness without restoring
the removed homepage `Find your fix` block or changing product claims.

## Recovered state

- Canonical checkout: `C:\Users\Diggy\projects\maxxtopia` is dirty and was
  not edited.
- Isolated worktree: `C:\Users\Diggy\projects\maxxtopia-seo-20261117`.
- Branch: `codex/seo-maxxtopia-20261117`, now at `d2998d2` on
  `origin/main` after the homepage cleanup.
- Release commit: `62977d5` (`Improve Maxxtopia SEO discoverability`) was
  pushed to `origin/main` and deployed to the Cloudflare Pages production
  project `maxxtopia`.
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
- Review and remove the homepage Guide Desk after design review; preserve the
  Guides header/footer links, the `/guides/` hub, related-guide links, and the
  sitemap as the durable discovery paths.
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
  for homepage and guides, and a visual desktop preview. The cleanup build
  passed the release-truth check for 10 products, the sitemap check for 24
  Astro page routes plus `/play/spritecannon/`, and generated 34 pages.
- Production verified: GitHub Actions run `47068409847` completed successfully
  for `d2998d2`. `https://maxxtopia.com/`, the guides index, the Snipemaxxer
  guide, and `/sitemap.xml` returned HTTP 200. Live homepage HTML no longer
  contains the homepage Guide Desk, `Browse all guides`, or `home-guide-card`;
  the top navigation and footer still link to `/guides/`, and the guides index
  still exposes the current guide set. The live homepage was visually
  inspected in-browser with no console errors or warnings. The article's
  intentional `More from the guide desk` related-content heading remains on
  guide pages and was not part of the homepage removal.
- Security note: `npm audit --omit=dev --audit-level=high` still reports 18
  advisories, including a critical Astro family requiring a breaking Astro 7
  upgrade. Do not run `npm audit fix --force` inside this SEO release; handle
  the framework upgrade as a separate tested dependency-security project.
- The canonical checkout remains untouched and the untracked
  `_IF-YOU-LOSE-CLAUDE.txt` was preserved outside the release.

## Best next move

Request Google recrawl for the changed homepage and guide URLs, then compare
Search Console after 7-14 days. The current baseline remains 156 clicks, 5.75K
impressions, 2.7% CTR, and average position 8.3 over the last three months.
Decide separately whether Maxxtopia should add privacy-preserving analytics;
GA4 remains unconfigured, so visitor and referral totals are still unavailable.
Track the Astro/dependency security upgrade as its own tested release rather
than mixing it into SEO work.
