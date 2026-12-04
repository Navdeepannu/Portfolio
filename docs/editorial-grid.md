# Portfolio editorial grid

The existing typography, texture, square corners and fixed desktop navigation are
preserved. The page grid controls asymmetry; the content grid controls both the
introduction columns and work cards. Guides are a separate overlay of those tracks.

## Page placement

Below 1024px, main content spans the four-column page grid with the existing page
margins. At desktop widths the page has twelve tracks: three narrower rail tracks
at `0.9fr`, followed by nine `1fr` tracks. Main content occupies grid lines `4 / 12`,
leaving the last page track empty. The sidebar remains independently fixed.

For viewport width `V`, margin `M`, gutter `G`, and one full fraction `U`:

```text
U = (V - 2M - 11G) / (3 × 0.9 + 9)
main left  = M + 3 × 0.9U + 3G
main right = V - M - U - G
main width = main right - main left
content column = (main width - G) / 2
```

CSS Grid performs these calculations; no JavaScript measurement is used in the app.

| Viewport | Main left | Main right | Viewport boundaries | Each content column |
| -------- | --------- | ---------- | ------------------- | ------------------- |
| 1440px   | 360.62px  | 1288.96px  | 25.04%–89.51%       | 452.17px            |
| 1920px   | 471.38px  | 1727.93px  | 24.55%–90.00%       | 616.27px            |
| 2560px   | 619.08px  | 2313.23px  | 24.18%–90.36%       | 835.08px            |

These are calculated expectations, not browser measurements.

## Shared content tracks

`--content-tracks` is `repeat(var(--content-columns), minmax(0, 1fr))`.
Below 640px there is one column. From 640px there are two columns, including on
tablets. `HeroSection`, `ProjectGrid` and the vertical overlay use that same token
and `--grid-gap`. Hero text and captions keep a 16px inset inside their columns;
media is edge-to-edge. Work cards do not span the full desktop content width,
span multiple rows, or stretch their media to match a neighbor.

The Lab shell uses the same page placement. Its gallery has one column on narrow
screens, two from 640px, and four when the actual main container is at least 960px
wide. Both its overlay and gallery inherit `--lab-tracks` from the same owner.
That track definition is declared on the Lab main element, where the container
query changes `--lab-columns`, so the custom property is recomputed in that scope.

## Guide ownership

`GridGuides` is the only vertical guide renderer. It is an absolute CSS Grid overlay
at z-index 30, sharing the content tracks and gaps. Each real column contributes
one 1px line at each side. For two columns, the four axes are:

```text
main left | end of left column | start of right column | main right
```

Both middle-gutter boundaries are visible. Guides remain continuous over all
content, including media and spanning headings. Media frames isolate their own
stacking contexts, keeping preview layers below the shared overlay. The overlay
is `aria-hidden` and uses `pointer-events: none`; it never captures an interaction.
Card-level vertical borders and the older half-gutter offsets were removed.

`RowGuides` now draws only horizontal row boundaries. `SectionDivider` marks real
media starts, caption rows and contact boundaries. Content determines row height;
there are no viewport-interval lines or fixed row heights. The guide color is a
10% mix of the current theme foreground.

Every guide uses `data-grid-guide`. The existing toggle changes only `visibility`,
so hiding guides changes neither dimensions nor spacing. Guide state remains
independent from theme state.

## Tokens

| Token                                                 | Purpose                                                           |
| ----------------------------------------------------- | ----------------------------------------------------------------- |
| `--page-tracks`, `--rail-track`                       | Outer track proportions; desktop rail tracks default to `0.9fr`   |
| `--content-placement`                                 | Main start/end page grid lines; desktop `4 / 12`                  |
| `--page-gutter`                                       | Outer margin: 16px on small phones, 24px otherwise, 32px desktop  |
| `--content-columns`, `--content-tracks`               | One/two shared introduction, work and guide tracks                |
| `--grid-gap`                                          | Shared gutter: 16px below desktop, 24px from 1024px               |
| `--lab-columns`, `--lab-tracks`                       | Lab gallery and guide tracks; locally scoped count/definition     |
| `--content-inset`                                     | 16px text inset, reusing `--text-row-gap`                         |
| `--heading-gap`, `--intro-work-gap`, `--section-gap`  | Row, intro-to-work, and trailing section space                    |
| `--grid-line`                                         | Theme-aware guide color                                           |
| `--portfolio-accent`, `--portfolio-accent-foreground` | Active navigation, indicator, selected filters and text selection |

The light accent is the existing selection burgundy `#8b1336`; the dark theme uses
its lighter relative `#e79ab1`. Calculated text contrast is 9.36:1 on the light
background and 8.47:1 on the dark background. These checks do not establish
whole-interface accessibility conformance.

## Verification boundary

This revision was checked through source, lint, TypeScript, tests, production
prerendering, generated CSS/HTML and direct calculations. No browser was opened or
automated. Actual visual alignment, playback, pointer/keyboard interaction, browser
history and device-level reduced-motion behavior remain unverified in a browser.
