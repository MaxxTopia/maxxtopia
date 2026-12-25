# Viewmaxxing Windows desktop beta release preparation

Date: 2026-12-24
Repository: `C:\Users\Diggy\projects\maxxtopia`
Related repository: `C:\Users\Diggy\projects\viewmaxxing`

## Scope and decisions

- Added a dedicated Windows Desktop App (Beta) section to the Viewmaxxing product page. It is visible on the public web page and removed when the page is running inside Tauri.
- Kept the existing Android release registry separate from the desktop beta metadata. The desktop CTA points to the intended GitHub Release `v0.1.0` installer, release notes, and updater manifest.
- The CTA is deliberately marked as beta and warns that the first NSIS installer is unsigned and may trigger Windows SmartScreen.
- No GitHub push, GitHub Release, or Cloudflare Pages deployment was performed because `dtman-gif/viewmaxxing` is private. The CTA is therefore local source/build work only until the repository is made public or a different approved download host is chosen.

## Files changed for this work

- `src/components/ViewmaxxingWindowsBeta.astro`
- `src/data/release-registry.ts`
- `src/pages/[slug].astro`

The registry and page files already contained unrelated dirty work; only the desktop beta hunks belong to this task and must be staged selectively. Do not use `git add .`.

## Verification

- `npm run build` passed in this repository.
- The local preview rendered the new section at desktop and 390x844 mobile sizes. The section showed the Windows 10/11, 64-bit, free facts, installer CTA, release-notes link, and SmartScreen note.
- The generated `dist/viewmaxxing/index.html` contains the beta section, exact installer URL, release URL, and Tauri-runtime hide guard.
- `public/logos/viewmaxxing-icon.png` is present and used by the card.

## Current live state and risks

- The source change is not live. The website remains the previously deployed version until the intended Maxxtopia changes are committed, pushed, and deployed.
- The GitHub download URL will return a missing release until `v0.1.0` is created and the private repository visibility is changed or an approved public host is substituted.
- The Viewmaxxing build has a local signed installer, `.sig`, and `latest.json` template, but the updater has not been tested against a published release.

## Exact next action

1. Selectively stage only the three files above and this continuity note, excluding unrelated hunks in the two already-dirty files.
2. Commit locally with `Add Windows Desktop Beta download banner and verify v0.1.0 release config`.
3. After Diggy approves the visibility/release decision, make the repository public, create `v0.1.0` with the installer, `.sig`, and `latest.json`, push/deploy, and verify the live CTA plus one clean updater canary.

## Publication completed

- The website release commit `cd77deb` (`Add Windows Desktop Beta download banner and verify v0.1.0 release config`) was pushed to `MaxxTopia/maxxtopia` `main`.
- GitHub Actions deployment run `51629601903` completed successfully. The canonical public product page is live at `https://maxxtopia.com/viewmaxxing/` and contains the Windows Desktop App (Beta) panel with the public v0.1.0 installer and release-notes links.
- The Viewmaxxing source repository is now public and the release is live at `https://github.com/dtman-gif/viewmaxxing/releases/tag/v0.1.0`. The download URL in the page returns the published NSIS installer. `https://view.maxxtopia.com/viewmaxxing/` is a separate older SPA shell and is not the canonical Astro product page for this CTA.
- The website release tree was built successfully with the release-truth and sitemap checks. The browser version remains available as a fallback; this beta should not retire it until Diggy installs the desktop build and confirms audio and normal day-to-day playback.
- The page correctly describes the first installer as beta and warns that the installer has no Authenticode publisher signature, so Windows SmartScreen may show “Unknown publisher.” Tauri updater signing is present through `latest.json` and the `.sig` asset.
- Remaining release work is acceptance rather than publication: install from the public link, confirm audible output on a successful route, and test an actual update with a future higher-version release. The updater is configured to fail quietly when no newer release exists, and the same-version startup showed no updater error.
