# lior.harav.fans

הרב דוב ליאור

This repository owns the Hebrew website, including its catalog, portrait, artwork, interactions and theme. It consumes one versioned [Rabbi Kit](https://github.com/doradsoft/rabbi-kit) release through `@rabbi-kit/react`. No other checkout is required.

## Run locally

Use Node.js 24 with the pnpm version pinned in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [the local site](http://localhost:3000/). Edit [the catalog](src/catalog.ts), [page composition](src/profile.tsx) or [theme](src/theme.css). The [Hebron scene](src/hebron.tsx) connects to the [panorama](src/israel.tsx). The [directory cover](src/cover.tsx) is exported separately for harav.fans.

## Verify

```sh
pnpm typecheck
pnpm build
```

The build checks the generated Hebrew pages, canonical URL, local assets, catalog links and artwork. The static site is in `out/`. The noindex `out/cover/` route is used only for directory assembly.

Rabbi Kit updates arrive as pull requests for the release URL and pnpm lockfile. Verify the static build and review the site before merging. Publication is separate.
