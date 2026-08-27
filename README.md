# Plan B Foundation GitHub Pages

VitePress site for `luganoplanb.github.io`, gathering the Plan B Foundation's
public mission, participation paths, knowledge resources, and open-source
projects. It consumes a pinned shared Plan B theme package.

## Commands

```sh
npm ci
npm run dev
npm test
npm run test:design
npm run build
npm run test:release
npm run preview
```

`npm run build` writes the deployable site to `docs/.vitepress/dist`. The
GitHub Pages workflow runs `npm ci`, tests, design checks, and that build before
uploading exactly this directory. Pull requests build and test only; deployment
continues to be reserved for non-PR events on the root-domain site.

## Directory map and architecture

- `docs/index.md` and `docs/.vitepress/theme/components/HomePage.vue` own the
  custom public homepage.
- `docs/foundation/`, `docs/projects/`, `docs/publications/`, and
  `docs/participate/` own the public information architecture;
  `docs/branding/` owns the living Foundation brand guide.
- `docs/.vitepress/config.mjs` owns root-domain routing, metadata, navigation,
  search, and VitePress configuration; `docs/.vitepress/theme/` owns only
  site-specific layout and CSS adaptation.
- `docs/public/` contains stable public assets. `test/fixtures/` records the
  homepage preservation contract; `scripts/` holds build and rendered-contract
  checks.

VitePress owns routing, local search, appearance state, and document chrome.
`lugano-planb-vite-theme` owns reusable presentation tokens, assets, and
component styling. This repository owns Foundation editorial content and the
custom homepage composition. Keep substantive content here; do not copy it
into the shared theme.

## Shared theme release status

The theme package is pinned to the immutable GitHub archive for
`b969923b3407fb85a46cf45a8e18385d239cf79e`, which descends from `c1dfc5c`
(the animated header appearance switch). This exact archive is reproducible in
CI and exports both the package root and `theme.css`.

When updating the shared theme, replace the archive URL only with an exact,
reviewed commit archive, run `npm install --package-lock-only`, then verify
`npm ci` from a clean directory and import both `lugano-planb-vite-theme` and
`lugano-planb-vite-theme/theme.css`. Do not use moving tags, `latest`, sibling
paths, or copied theme sources. Run `npm test`, `npm run test:design`, and
`npm run build` before opening the update for review.

## Rollback

The last production implementation before the VitePress cutover is commit
`17a94097b1c4f0fda44e430ce6beb1aa214b921a`. If the migration must be rolled
back, revert the cutover commits to restore that tree, then run its documented
clean install, test, design, and production-build gates before redeploying. Do
not mix the legacy `dist/` artifact with the VitePress
`docs/.vitepress/dist/` upload path.

## Content ownership

This repository owns the foundation's real editorial and project content. The
`vite-theme` repository owns reusable presentation and keeps its deployed demo
content-neutral. Project cards here link to their authoritative repositories;
update readiness or operational claims at the source before summarizing them
on this site.
