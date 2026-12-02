# Navdeep Singh — Portfolio

A deliberately minimal portfolio foundation, ready for the next design pass. The landing canvas is empty; the header, GitHub link, searchable command palette and profile links remain functional. No NavUI application or registry code is served here.

- Portfolio: https://navdeepsingh.dev
- NavUI: https://navui.dev (separate repository)

## Development

Use Bun, as pinned in package.json.

```sh
bun install --frozen-lockfile
bun run dev
bun run check
bun run build
```

- `src/app/page.tsx`: minimal landing shell.
- `src/app/globals.css`: small set of global tokens and shell / command menu styles.
- `src/components/command-menu.tsx`: portfolio-specific search (click Search or press Cmd/Ctrl+K).
- `src/content/portfolio.ts`: existing profile, project, and exploration data retained for the next portfolio design.
- `public/projects` and `public/resume`: existing work previews and resume, preserved for reuse.

The old NavUI hostname and registry paths only redirect to the independent website. Production deployment and domain configuration are separate from this codebase.
