# Navdeep Singh — Portfolio

A single-page portfolio highlighting selected client work, independent products, and open-source interface engineering. Built with Next.js, React, TypeScript, and plain CSS; no external services are required for rendering.

- Portfolio: https://navdeepsingh.dev
- NavUI: https://navui.dev (a separate project and repository)

## Development

Use Bun, as pinned in package.json.

```sh
bun install --frozen-lockfile
bun run dev
bun run check
bun run build
```

Project descriptions and links live in `src/content/portfolio.ts`. Place approved screenshots in `public/projects` and update the associated project entry. The old NavUI host and registry routes only redirect; there is no registry, shared application, or host rewrite in this repository.

Production is intended to run on Vercel with navdeepsingh.dev as its custom domain.
