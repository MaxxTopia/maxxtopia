# Viewmaxxing page revamp release continuity

Date: 2026-12-26
Project: Maxxtopia / Viewmaxxing
Scope: Replace the retired Discord-based box install CTA, add the PC desktop beta download CTA, and clarify the desktop-versus-web beta experience.

## Recovered state and release boundary

- The canonical checkout at `C:\Users\Diggy\projects\maxxtopia` contains unrelated user work and remains untouched.
- This release is being prepared in the clean worktree at `C:\Users\Diggy\Documents\Codex\2026-12-25\all-right-we-need-to-completely\work\maxxtopia-viewmaxxing-release`.
- The release worktree was created from current `origin/main` at `e572829` (`sync: discordmaxxer v0.7.172`) so newer production history and the current Viewmaxxing desktop beta registry were preserved.
- Diggy explicitly authorized production release with “ok push it live”. The intended publish path is a normal fast-forward update of `origin/main`; the repository's GitHub Actions workflow deploys `main` to Cloudflare Pages.

## Implemented changes

- `ViewmaxxingHero.astro`: primary CTA is now `Get it on your box` and anchors to the on-page setup instructions; the desktop beta download CTA appears above the web beta CTA; hero copy identifies the Windows desktop app as the better PC experience and the web beta as the no-install fallback.
- `ViewmaxxingBoxSetup.astro`: adds the visible three-step Downloader flow, short address, APK download link, release-notes link, and an explicit no-Discord/no-login message.
- `public/_redirects` and `release-registry.ts`: add the stable `/viewmaxxing-apk` route to the current public APK release.
- `products.ts`, `[slug].astro`, `guides.ts`, and `guides/viewmaxxing-on-pc.astro`: remove the Viewmaxxing install flow's Discord dependency, update FAQs and guide copy, and expose Windows in the software metadata.
- `ViewmaxxingWindowsBeta.astro`: positions the native desktop beta as the better PC experience and the web beta as the quick no-install option while preserving the current installer-signing warning.
- The global Maxxtopia Discord navigation and unrelated product references were not changed; only the Viewmaxxing install path was removed from the Discord flow.

## Verification before publish

- `npm ci` completed in the release worktree. npm reported existing dependency advisories (30 vulnerabilities: 1 low, 8 moderate, 19 high, 2 critical); no audit fix was run as part of this scoped release.
- `npm run build` passed: release-truth check passed for 10 products, sitemap route check passed for 24 Astro routes plus the sprite route, and Astro generated 35 pages.
- `git diff --check` passed before this note was added.
- Pending at the time this note was written: selective staging, commit, fast-forward push to `origin/main`, matching GitHub Actions deployment, and live HTTP/visual verification.

## User-owed acceptance gates

- On a real VSeeBox/SuperBox or compatible Android TV box, enter `maxxtopia.com/viewmaxxing-apk` in Downloader, install the current APK, and open Viewmaxxing.
- On a real Windows PC, download the desktop beta from the hero, confirm the installer launches, and note the expected Windows SmartScreen/code-signing warning documented in the page's beta section.
- Confirm the production redirect, desktop installer, and live page still resolve from the intended network/device.

## Risks and locked decisions

- The stable APK route forwards to the latest `MaxxTopia/dt-streamz` GitHub release. Live redirect verification is required because source/build success does not prove the deployed redirect or the external artifact.
- The desktop beta remains the current registered `v0.1.1` release from `origin/main`; this page change does not create or relabel a desktop binary.
- Do not publish the dirty canonical checkout, force-push, or stage unrelated work.

## Exact next action

Stage only the listed Viewmaxxing files and this continuity note, review the staged diff, commit without an AI co-author trailer, verify that current `origin/main` is an ancestor of the commit, push `HEAD:main`, watch the matching deploy workflow, then verify the live page, redirect, and desktop/mobile presentation. After deployment, update this note with the final commit, workflow, and live verification evidence.
