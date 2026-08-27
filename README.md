# Plan B Foundation GitHub Pages

Vite website for `luganoplanb.github.io`, gathering the Plan B Foundation's
public mission, participation paths, knowledge resources, and open-source
projects. It uses a vendored copy of the shared Plan B Vite theme.

## Commands

```sh
npm install
npm run dev
npm test
npm run build
npm run docs:dev
npm run docs:build
npm run docs:preview
```

The legacy Vite homepage remains the default build until the later cutover.
The parallel VitePress source root is `docs/`: VitePress owns routing, local
search, appearance state, and document chrome; `lugano-planb-vite-theme` owns
shared presentation tokens, assets, and component styling; this repository
owns Foundation content and the custom homepage composition.

## Shared theme release status

The theme package is pinned to the immutable GitHub archive for
`b969923b3407fb85a46cf45a8e18385d239cf79e`, which descends from `c1dfc5c`
(the animated header appearance switch). This exact archive is reproducible in
CI and exports both the package root and `theme.css`.

When updating the shared theme, replace the archive URL only with an exact,
reviewed commit archive, run `npm install --package-lock-only`, then verify
`npm ci` from a clean directory and import both `lugano-planb-vite-theme` and
`lugano-planb-vite-theme/theme.css`. Do not use moving tags, `latest`, sibling
paths, or copied theme sources.

## Content ownership

This repository owns the foundation's real editorial and project content. The
`vite-theme` repository owns reusable presentation and keeps its deployed demo
content-neutral. Project cards here link to their authoritative repositories;
update readiness or operational claims at the source before summarizing them
on this site.
