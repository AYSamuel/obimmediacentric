# Component hierarchy

Stage 2 and 3 of the bootstrap process. Written before any component exists, so that no screen
invents a one-off version of something that belongs in the library.

Last updated 14 December 2026.

## The dependency rule

Four tiers. A component may only import from tiers below its own.

| Tier | May import | Owns |
| --- | --- | --- |
| **Atom** | tokens only | One element. No knowledge of the site's data shapes |
| **Composed** | atoms | A small assembly with a single job |
| **Layout** | atoms, composed | Structure and chrome. No page-specific content |
| **Feature** | everything below | A data-aware region of a page |
| **Page** | feature, layout | Data fetching and composition. No styling of its own |

If a page needs markup that is not in the library, the answer is to add it to the library at the
right tier, never to write it inline. The test: would a second page ever want this? For a news site
the answer is almost always yes.

## Atoms

| Component | Notes | Ships JS |
| --- | --- | --- |
| `Logo` | Wraps the outlined SVG. Props: variant (light/dark/mono), width. Never retypes the wordmark | no |
| `SectionTag` | Section name, uppercase, wide tracking, coloured from the section token | no |
| `Timestamp` | Relative inside 24 hours, absolute beyond. Renders a real `<time datetime>` | no |
| `Badge` | LIVE, BREAKING, UPDATED, SPONSORED, OPINION. Carries a word, never colour alone | no |
| `Avatar` | Author photo, sizes sm/md/lg, falls back to initials | no |
| `Button` | primary / secondary / ghost. Minimum 44px tap target at every size | no |
| `TextLink` | Inline link, accent colour, underline on hover and focus | no |
| `Input` | Text and email. Paired label, error state, 48px tall | no |
| `Icon` | One sprite: menu, close, search, share, copy, chevron, sun, moon, play, pause, WhatsApp, X, Facebook | no |
| `Image` | Wraps the Sanity URL builder. Emits srcset, sizes, width, height, alt, lazy. Width and height always set, or the page shifts as images land | no |
| `Divider` | Hairline rule using border tokens | no |
| `Skeleton` | Placeholder block for the few async regions | no |

`Image` is the most important atom on the site. Every image goes through it so that no component
can accidentally ship a 4MB photograph to a phone.

## Composed

| Component | Notes | Ships JS |
| --- | --- | --- |
| `StoryCard` | Three densities: `hero`, `standard`, `compact`. One component, not three. Props control image, standfirst and section tag | no |
| `HeadlineList` | Stack of compact cards, optionally numbered | no |
| `SectionBlock` | Section heading, one featured card, four headline links, "see all". Reused for every section | no |
| `TrendingList` | Numbered 1 to 5, ranked by recent views | no |
| `RelatedStories` | Three or four cards, tag-matched with editor override | no |
| `AuthorBlock` | Avatar, name, role, bio, links. Used on articles and author pages | no |
| `ShareBar` | WhatsApp first, then X, Facebook, copy link | yes, copy only |
| `AudioPlayer` | Play, pause, scrub, elapsed and total. Only mounts if the article carries audio | yes |
| `NewsletterForm` | Input, button, consent line, four states: idle, submitting, success, error | yes |
| `SearchBox` | Input plus submit. Expands from the header icon on mobile | yes |
| `AdSlot` | Reserves its height before anything loads so the page never jumps. Labelled "Advertisement". Renders a house placeholder until a network is live | no |
| `BreakingBanner` | Reads text, link and on/off from siteSettings. Dismissible per session | yes, dismiss only |
| `Pagination` | Numbered pages on index routes. Plain links, crawlable | no |
| `Breadcrumb` | Home › Section › story | no |
| `EmptyState` | For zero search results and thin archives | no |

## Layout

| Component | Notes | Ships JS |
| --- | --- | --- |
| `BaseLayout` | html shell, head, meta, structured data slot, skip link, theme script | theme only |
| `Header` | Logo, nav, search, theme toggle, mobile menu trigger. Condenses on scroll | yes |
| `Nav` | Desktop section links plus a More menu | no |
| `MobileMenu` | Full-height drawer, focus trapped, closes on Escape and on route change | yes |
| `Footer` | About line, section directory, policy pages, social, copyright | no |
| `ProseColumn` | The 42rem reading measure. Article body and static pages | no |
| `WideContainer` | The 75rem container. Homepage and index routes | no |
| `IndexGrid` | Responsive card grid, one column at 360px | no |
| `Sidebar` | Sticky rail for trending, newsletter and ads. Collapses below the content on mobile | no |

## Feature

| Component | Notes |
| --- | --- |
| `HomepageLead` | Hero plus second and third leads. Reads the editor-chosen featured story |
| `LatestFeed` | Strictly chronological, timestamped |
| `ArticleHeader` | Section tag, H1, standfirst, byline, published and updated stamps, share bar |
| `ArticleBody` | The portable text renderer. Maps every block type in `docs/content-model.md`: paragraph, H2, H3, blockquote, bullet and numbered lists, inline image, pull quote, video embed, social embed, plus the strong, em and link marks. Injects in-article ad slots at fixed paragraph intervals |
| `SectionIndex` | Section header, featured strip, paginated list |
| `AuthorProfile` | Author block plus their stories |
| `SearchResults` | Query echo, result list, filters, empty state |

`ArticleBody` is where most of the risk sits. Every block type in the Sanity schema needs a renderer
here, and a type with no renderer must fail loudly in development rather than silently rendering
nothing in production. `docs/content-model.md` is the authoritative list; tables are deliberately
not in it.

## Pages

Pages fetch data and compose. They contain no styling and no markup that could live in a component.

| Route | Composition | Rendering |
| --- | --- | --- |
| `/` | BaseLayout, Header, HomepageLead, LatestFeed, TrendingList, SectionBlock per visible section, NewsletterForm, Footer | server |
| `/<section>/` | BaseLayout, Header, SectionIndex, Sidebar, Pagination, Footer | server |
| `/<section>/<slug>/` | BaseLayout, Header, Breadcrumb, ArticleHeader, ProseColumn, ArticleBody, AuthorBlock, RelatedStories, Sidebar, Footer | server |
| `/tag/<slug>/` | Same as section index | server |
| `/author/<slug>/` | BaseLayout, Header, AuthorProfile, IndexGrid, Footer | server |
| `/search/` | BaseLayout, Header, SearchBox, SearchResults, Footer | server |
| `/about/`, `/contact/`, `/privacy/`, `/terms/`, `/editorial-standards/`, `/corrections/` | BaseLayout, Header, ProseColumn, Footer | `prerender = true` |
| `/404` | BaseLayout, Header, EmptyState, LatestFeed, Footer | `prerender = true` |
| `/rss.xml`, `/sitemap.xml`, `/news-sitemap.xml` | endpoints, no components | server |

`output: 'server'` in the Astro config, with `export const prerender = true` on the handful of
routes above that never change. Astro removed the `hybrid` mode; per-page `prerender` is the
mechanism now.

Server rendering is cached at the Cloudflare edge with a short TTL and purged by webhook on
publish. The pages are dynamic; the delivery is not.

## The JavaScript budget

This is the point of choosing Astro, so it gets stated explicitly rather than assumed.

Everything on the list above ships zero JavaScript except: the theme toggle, the header's scroll
condense, the mobile menu, the search box, the share bar's copy button, the newsletter form, the
breaking banner's dismiss, and the audio player. Eight islands.

Rules:

- `client:idle` by default. `client:visible` for the audio player and newsletter form, which sit
  below the fold. `client:load` for nothing, unless a measurement justifies it.
- An island that fails to hydrate must leave usable HTML behind. Share links work as plain links.
  The newsletter form posts normally. The menu is a details element underneath.
- Adding a ninth island is a decision, not a detail. Note it in this file with its reason.

## State

No global state library. None is needed and adding one would be the single easiest way to undo the
performance work.

- Server data flows down as props from page frontmatter. There is no client-side store.
- Island state is local to that island.
- Theme preference lives in `localStorage`, read by a small inline script in `<head>` before paint,
  so the page never flashes the wrong theme.
- Banner dismissal lives in `sessionStorage`.
- The only client-side network calls are the newsletter submit and search. Nothing else fetches.

## Shared logic

One rule worth naming because it is the most likely thing to get duplicated:

**Section visibility lives in exactly one function.** `lib/sections.ts` exports the list of sections
that currently clear the three-article threshold. `Nav`, `MobileMenu`, `Footer`, the homepage's
section blocks and the sitemap all consume that one function. Three separate implementations of this
rule is how a section ends up in the navigation but 404ing when clicked.

## Folder structure

```
src/
  assets/logo/          the outlined SVGs and PNG exports
  components/
    atoms/
    composed/
    layout/
    feature/
  layouts/              BaseLayout and its variants
  pages/                routes, mirroring the table above
  lib/
    sanity.ts           client and config
    queries.ts          every GROQ query, named and typed
    image.ts            the Sanity image URL builder
    sections.ts         the visibility rule
    date.ts             formatting, timezone-aware
    schema-org.ts       NewsArticle structured data
  styles/
    tokens.css
sanity/                 studio and schemas
tools/                  build-logo.py and friends
docs/
```

## Conventions

- One component per file, PascalCase filename matching the component name.
- `.astro` by default. A framework component only where an island genuinely needs one.
- Styles are scoped inside the component file. Global CSS is `tokens.css` and nothing else.
- Props typed with TypeScript interfaces, exported so pages can use them.
- Every query lives in `lib/queries.ts` with a name. No inline GROQ in a page.
- No component reaches past its tier for data. If an atom needs site data, the design is wrong.

## Next: stage 5, the component library

Atoms first, then composed, then layout, then feature. `Image`, `StoryCard` and `ArticleBody` are
the three that carry the most risk and deserve building first within their tiers.
