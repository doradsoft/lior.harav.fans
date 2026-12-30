# lior.harav.fans

הרב דוב ליאור

This repository owns the Hebrew website, including its catalog, portrait, artwork, interactions and theme. It consumes one versioned [Rabbi Kit](https://github.com/doradsoft/rabbi-kit) release through `@rabbi-kit/react`. No other checkout is required.

## Run locally

Use Node.js 24 with the pnpm version pinned in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [the local site](http://localhost:3000/). Edit the [public page](src/landscape.tsx) and [theme](src/theme.css). The reading room and its catalog are kept out of the client build. The [Hebron scene](src/hebron.tsx) connects to the [panorama](src/israel.tsx). The [directory cover](src/cover.tsx) is exported separately for harav.fans.

## Verify

```sh
pnpm typecheck
pnpm build
```

The build checks the generated Hebrew pages, canonical URL, local assets, artwork and absence of unpublished content. The static site is in `out/`. The noindex `out/cover/` route is used only for directory assembly.

Rabbi Kit updates arrive as pull requests for the release URL and pnpm lockfile. GitHub merges them after the required `verify` check passes.

## Publish

A push to `main` builds the site and sends the checked page and its assets to the [shared publisher](https://github.com/doradsoft/rabbi-kit/blob/main/infra/nginx/setup-harav-fans.md#4-continuous-deployment). The server keeps the previous release for rollback. Compare [release.txt](https://lior.harav.fans/release.txt) with the commit on `main`. Run **Verify** manually on `main` to retry. Revert a change to publish the previous content.
