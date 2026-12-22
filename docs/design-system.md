# Design system

Stage 1 of the bootstrap process. Tokens live in `src/styles/tokens.css`; this file holds the
reasoning and the verification.

Last updated 10 December 2026.

## The one architectural rule

Components reference semantic tokens only: `--surface`, `--text-primary`, `--accent`,
`--border-default`. They never reference the raw ramps. The ramps map to semantic names once per
theme, which is what makes dark mode a mapping instead of a rewrite, and what lets the brand hue be
swapped in one place.

If a component needs a value that is not a semantic token, the answer is to add a semantic token,
never to reach into the ramp or write a literal.

## Decisions and why

**Warm neutrals, not cold.** Cold grey reads as a dashboard. Warm grey reads as print. The ramp is a
warm stone scale.

**The brand hue is deep petrol, and deliberately not red.** Red is reserved for `--live`, used on
breaking and live states and nothing else. When the brand colour is also red, as on Punch, the
breaking banner has no power left to spend. Keeping them separate means the alert still reads as an
alert.

**Serif headlines, system sans body.** Newsreader, self-hosted, variable, Latin subset, roughly
25KB, and it is the entire font budget. It was drawn for news. Body and UI text use the system stack
and cost zero bytes, which matters on Nigerian mobile data where most of the audience reads. The
serif also separates the site from a field of Nigerian news sites that are uniformly sans.

**Low radii, borders not shadows.** Sharp corners read serious. One shadow token exists, for
overlays. Shadows and gradients are what make a news site look like a template.

**Moderate density.** Roughly eight to twelve stories above the fold on desktop. Dense enough to
scan, loose enough that the homepage does not look abandoned while the archive is still small, which
it will be for the first months.

**360px is the design floor.** Not 375, not 390. A cheap Android is the device this is for.

## What is provisional

The brand ramp. It was chosen on its own merits and may need to move when the logo lands. If it
does, the change is `--b-50` through `--b-900` in one file and nothing else, because of the
semantic layer rule above.

Everything else, the neutrals, type, spacing, radii, layout and the dark mapping, is independent of
the logo and is settled.

## Contrast verification

Measured, not estimated. WCAG AA needs 4.5:1 for body text and 3:1 for interactive boundaries.

| Pairing | Light | Dark |
| --- | --- | --- |
| Body text on surface | 16.6:1 | 17.7:1 |
| Secondary text on surface | 7.3:1 | 7.9:1 |
| Muted text on surface | 5.2:1 | 7.9:1 |
| Link (accent) on surface | 8.0:1 | 8.4:1 |
| Text on accent fill | 8.4:1 | n/a |
| Live/breaking text on surface | 5.9:1 | 7.3:1 |
| Control border on surface | 5.2:1 | 3.7:1 |
| Focus ring on surface | 5.7:1 | 8.4:1 |
| Raised surface against base | 1.2:1 | 1.3:1 |

Three values moved during verification rather than being accepted by eye: neutral-500 darkened from
`#78736B` (it failed body text at 4.47:1), the default border moved from neutral-200 to neutral-300,
and the dark raised surface moved to `#262220` so it separates visibly from the base.

Section tag colours are verified separately, all at 6.4:1 or better in both themes.

## Type scale in use

| Role | Token | Notes |
| --- | --- | --- |
| Homepage lead headline | `--text-4xl` → `--text-5xl` | Serif, tight leading, tight tracking |
| Article H1 | `--text-3xl` → `--text-4xl` | Serif |
| Card headline | `--text-lg` → `--text-xl` | Serif |
| Section heading | `--text-xl` | Serif |
| Article body | `--text-article` | System sans, 1.65 leading, 68ch measure |
| Standfirst | `--text-lg` | Sans, secondary colour |
| Byline and timestamp | `--text-sm` | Sans, muted |
| Section tag | `--text-xs` | Sans, uppercase, wide tracking, section colour |
| Photo credit | `--text-2xs` | Sans, muted |

Article body is its own token so it can scale independently of UI text. It steps up at 768px.

## Section colours

One hue per section, used on the section tag and nothing else. Never as a page background, never as
a header colour. News carries the brand hue; the rest are distinct enough to be told apart at tag
size without turning the homepage into a colour chart.

News, Politics, Business, Sports, Entertainment, Features, Opinion. Values in `tokens.css`.

## Accessibility baseline

Set here, not retrofitted:

- Touch targets 44px minimum, 48px preferred
- Visible focus ring on every interactive element, 2px with 2px offset
- `prefers-reduced-motion` honoured globally
- Colour never the sole carrier of meaning: section tags carry their name, live states carry a word
- Every layout must hold with three items in a list, not only thirty

## Next: stage 2, component hierarchy

Not yet decided. The shape it will take:

- **Atomic:** section tag, timestamp, byline, button, link, input, avatar, audio player
- **Composed:** story card in three densities, headline list item, author block, share bar, ad slot,
  newsletter form, breaking banner
- **Layout:** page shell, header, nav, mobile menu, footer, prose column, index grid, sidebar
- **Feature:** homepage lead block, section block, article body renderer, related stories, search
  results

Pages are compositions of these, not designs in their own right. That is why the component map comes
before any page work.
