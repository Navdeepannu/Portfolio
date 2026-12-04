# Adding work and Lab entries

The homepage contains the introduction, selected work and contact. Lab is a
separate `/lab` gallery. Both reuse the same shell, navigation, theme, media,
caption components and grid overlay. See [editorial-grid.md](./editorial-grid.md)
for the grid calculation and token reference.

## Authoring files

- `src/content/work.tsx`: add, remove or reorder `selectedWork`. Existing entries
  reuse facts from `src/content/portfolio.ts`; new records can be authored directly.
- `src/content/experiments.tsx`: add Lab entries to the typed `experiments` collection.
  All four existing exploration images and the RailNav preview are retained here.
- `public/projects/`: store real image, video, poster and caption assets.
- `src/content/contact.ts`: shared Email, LinkedIn, GitHub and X link configuration,
  derived from the existing verified URLs in `src/content/portfolio.ts`.
- `src/components/projects/project-detail.tsx`: extend the shared case-study layout
  with confirmed information. No outcomes or client details are generated.

Entries automatically receive `/projects/[slug]` routes and sitemap entries. Keep
slugs stable. `destination` can override a caption URL; `externalUrl` adds a separate
external link on the detail page. Existing project facts remain in `portfolio.ts`.

## Record shape

```tsx
{
  slug: 'project-slug',
  title: 'Project name',
  context: 'Short contextual label',
  media: { type: 'placeholder', label: 'Project name' },
  layout: 'square',
  // description: 'Optional verified project context.',
}
```

For a Lab entry, also supply a category:

```tsx
category: 'components' // or 'motion', 'design', 'branding', 'code'
```

The All filter always appears. Other text filters appear only when they have real
entries. `getLabFilters()` and `filterExperiments()` in `src/lib/lab.ts` preserve the
collection order. Controls are native buttons with `aria-pressed`, visible focus
and a result-count announcement. Filtering unmounts excluded previews rather than
keeping hidden expensive components running.

## Reusable components

| Component        | Props                                                  | Responsibility                                             |
| ---------------- | ------------------------------------------------------ | ---------------------------------------------------------- |
| `ProjectGrid`    | `projects`, `label`                                    | Work list using the same one/two tracks as the hero        |
| `LabGallery`     | `entries: readonly ExperimentEntry[]`                  | Category controls and one/two/four-column compact gallery  |
| `ProjectCard`    | `project`, `showDescription?`, `compact?`              | A single natural-height media/caption composition          |
| `ProjectMedia`   | `media`, `aspectRatio?`, `sizes?`                      | Dimension reservation, images, native video, React content |
| `ProjectCaption` | `title`, `context`, `href`, `description?`, `compact?` | Minimal caption navigation                                 |
| `ProjectDetail`  | `project`                                              | Shared project header, description and preview             |

Types live in `src/lib/project-types.ts`. Work cards always occupy one content
column, including NavUI. No variant spans the full desktop width or stretches
across rows. The retained `layout` values provide fallback aspect ratios:
`featured` 16/9, `landscape` 16/10, `portrait` 3/4, `square` 1/1. They no longer
change column spans.

Known image dimensions take priority over a fallback ratio. An explicit
`aspectRatio` overrides both. This lets website screenshots retain their entire
composition while a logo or art-directed crop can use a deliberate square frame.

## Media variants

- Image: `{ type: 'image', src, alt, width?, height?, fit?: 'contain' | 'cover' }`.
  Supply the asset's real width and height to preserve its natural ratio and
  reserve dimensions. Existing screenshots use `contain`. `next/image` retains
  responsive sizing and lazy loading. No images are artificially stretched.
- Video: `{ type: 'video', src, poster, label, captions?: { src, language, label } }`.
  Videos keep native controls, no autoplay, `playsInline` and `preload="none"`.
  Supply a real poster and captions for meaningful audio. The catalog currently
  has no video asset, so no fabricated clip is shown.
- React: `{ type: 'custom', label, children: <YourPreview /> }`.
  Media is a named group with no link or navigation overlay. Caption navigation
  stays separate from controls. Respect reduced motion in the preview itself.
- Placeholder: `{ type: 'placeholder', label }`. Beam currently uses this because
  no local preview asset exists.

`RailPreview` loads the existing RailNav/motion module only after activation. Its
activation control stays mounted while loading or stopping, errors can be retried,
and stopping unmounts the demo. The grid overlay is non-interactive and sits above
isolated media stacking contexts.

## Navigation and contact

Navigation contains Work, Lab and Contact. Work is current on `/` and project
detail routes; Lab is current on `/lab`. Contact targets `/#contact`. The desktop
sidebar includes a compact social group. The hero includes a small contact link.
All external contact destinations come from the shared contact configuration.

Next.js links retain ordinary browser history and scroll behavior. The shared
shell's 150ms fade is limited to `prefers-reduced-motion: no-preference`; no custom
history replacement, scroll reset, transition provider or new dependency is used.

## Verification boundary

Lint, TypeScript, tests and production builds are run for this work. Formatting
and generated route/CSS checks supplement source review. No browser inspection,
Playwright or browser screenshots are used. Visual behavior, actual playback,
keyboard/pointer interactions and history restoration require later browser QA.
