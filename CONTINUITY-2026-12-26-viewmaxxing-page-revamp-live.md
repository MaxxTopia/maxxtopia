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

## Verification and deployment evidence

- `npm ci` completed in the release worktree. npm reported existing dependency advisories (30 vulnerabilities: 1 low, 8 moderate, 19 high, 2 critical); no audit fix was run as part of this scoped release.
- `npm run build` passed: release-truth check passed for 10 products, sitemap route check passed for 24 Astro routes plus the sprite route, and Astro generated 35 pages.
- `git diff --check` passed before this note was added.
- Functional release commit `2266a3c4d24e63c49defec8b12387f0d90af8810` was selectively staged and pushed as a fast-forward from `e572829` to `origin/main`; no force-push or canonical-checkout write was used.
- GitHub Actions run `51990283513` (`Deploy to Cloudflare Pages`, job `160746682800`) passed in 56 seconds for the exact release SHA, including the hosted build and Cloudflare Pages publish.
- Post-deploy HTTP checks passed: `/`, `/viewmaxxing/`, and `/snipemaxxer/` returned `200 OK` with Cloudflare, `nosniff`, strict-origin referrer, and no-cache revalidation headers. `/viewmaxxing-apk` returned `302 Found` to the latest `MaxxTopia/dt-streamz` APK artifact.
- Live body checks passed for `Get it on your box`, `Download PC App Beta`, `Launch PC Web Beta`, the setup anchor, and `maxxtopia.com/viewmaxxing-apk`; the retired `Get it free` / `Discord #free-stuff` install CTA is absent. The remaining site-wide Discord identity/navigation links are intentionally outside this scoped change.
- Live visual checks passed at the default desktop viewport and a temporary 390x844 mobile viewport. The three-button hero stack, responsive box setup card, and the box CTA jump to `#viewmaxxing-box-setup` were visibly verified on `https://maxxtopia.com/viewmaxxing/`.
- This note is being updated in a continuity-only follow-up commit; it does not change the functional page release described above.

## User-owed acceptance gates

- On a real VSeeBox/SuperBox or compatible Android TV box, enter `maxxtopia.com/viewmaxxing-apk` in Downloader, install the current APK, and open Viewmaxxing.
- On a real Windows PC, download the desktop beta from the hero, confirm the installer launches, and note the expected Windows SmartScreen/code-signing warning documented in the page's beta section.
- Confirm the production redirect, desktop installer, and live page still resolve from the intended network/device.

## Risks and locked decisions

- The stable APK route forwards to the latest `MaxxTopia/dt-streamz` GitHub release. Live redirect verification is required because source/build success does not prove the deployed redirect or the external artifact.
- The desktop beta remains the current registered `v0.1.1` release from `origin/main`; this page change does not create or relabel a desktop binary.
- Do not publish the dirty canonical checkout, force-push, or stage unrelated work.

## Exact next action

The page is live. The remaining acceptance gates are physical rather than source/deployment gates: install the APK on a real VSeeBox/SuperBox or compatible Android TV box, install and launch the Windows desktop beta on the target PC, and record the expected SmartScreen warning if it appears. Treat the real box install and real desktop run as user-owed proof; the live HTTP, build, and browser checks above do not substitute for those device tests.
