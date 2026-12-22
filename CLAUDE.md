# Project conventions

## Read these first, in this order

1. `docs/spec.md`: what the site is, routes, build sequence, acceptance criteria
2. `docs/content-model.md`: the exact Sanity schema, field by field, plus studio configuration
3. `docs/components.md`: the component hierarchy, the import rule, the JavaScript budget, folder structure
4. `docs/design-system.md`: the token architecture and the reasoning behind it
5. `docs/logo.md`: logo usage, minimum sizes, the never-do list
6. `docs/roadmap.md`: the build plan and the only progress tracker. See "Working in stages" below

`docs/content-model.md` supersedes section 5 of the spec, which covers the same model in summary.
Where they differ, the content model file wins and lists the differences at its end.

The spec is the source of truth. If code and spec disagree, raise it rather than silently picking
one. If a component you are about to write is not in `docs/components.md`, that is a decision, not a
detail: add it there at the right tier first.

## Working in stages

All build work follows `docs/roadmap.md`, one stage at a time, in number order.

- **Start of a session:** read the progress table, name the next stage whose dependencies are all
  Done, and confirm it with the developer before starting. Set it to In progress.
- **One stage, one branch, one pull request,** named after the stage, for example
  `feat/s13-image-atom`. Do not start a second stage in the same branch.
- **Nothing unlisted.** Work that is not in the stage gets added to the roadmap first, in this stage
  or a later one, then done.
- **Finishing:** run every "Done when" check and report the evidence. Only after the developer
  confirms, tick the tasks and mark the stage Done with the date and PR number, in the same PR,
  before it merges.
- **Blocked:** mark the stage Blocked with the reason and add the question to the roadmap's open
  questions.
- **Decisions** made during a stage go in the roadmap's decision log the same day.
- **Publisher track** statuses are updated in the next PR after news arrives.

## What this is

A daily Nigerian news site run by one non-technical journalist. Two constraints drive every
decision:

1. **The publisher must never need a developer to publish.** Writing, illustrating, publishing,
   correcting and promoting a story all happen in the Sanity Studio. Anything that puts a developer
   in the weekly loop is a design failure, not a convenience.
2. **Readers are on phones, on Nigerian mobile data, arriving from WhatsApp and Google.** Weight and
   latency are product features. Mobile first is literal, not a slogan.

## Stack

| Thing | Choice | Version at time of writing |
| --- | --- | --- |
| Framework | Astro, `output: 'server'` | 7.x |
| Adapter | `@astrojs/cloudflare` | 15.x |
| CMS | Sanity | latest |
| Styling | Tailwind | 4.x |
| Headline font | `@fontsource-variable/newsreader` | 5.x |
| Package manager | pnpm | |
| Tests | Vitest plus Testing Library | |

TypeScript strict throughout.

**Astro 7 is recent. Verify the rendering API against current documentation before writing config.**
As of this writing the model is `output: 'server'` with `export const prerender = true` on
individual routes; `hybrid` was removed in an earlier major. Confirm rather than trusting this line.

**Tailwind is v4, which is CSS-first.** There is no `tailwind.config.js`. Design tokens integrate
through `@theme` in CSS, referencing the custom properties already defined in
`src/styles/tokens.css`. Do not create a JS config and do not restate token values in it; that would
give the project two sources of truth for every colour.

**The headline font is not in the repo yet.** `tokens.css` declares `--font-headline: "Newsreader"`
but nothing provides it. Install `@fontsource-variable/newsreader` and import the Latin subset once
in the base layout. Self-hosted, not a Google Fonts link: a render-blocking request to a third party
is exactly the cost this site cannot afford. Body and UI text use the system stack and load nothing.

The logo is already outlined to SVG paths in `src/assets/logo/` and does not depend on the font.

## Environment

Copy `.env.example` to `.env` and fill it. `.env` is untracked and stays that way.

## Rules

- **No em dashes.** Anywhere: code, comments, commit messages, content, documentation. Use a comma,
  colon, semicolon, parentheses or two sentences.
- **No AI attribution.** No `Co-Authored-By`, no "generated with" lines, no mention of an AI
  assistant in commits, pull requests, branch names, documentation or published copy.
- **No secrets in the repo.** Local values in untracked `.env`. Deployed values in the Cloudflare
  secret store. An exposed secret gets rotated, not just deleted.
- **Never commit or push to `main`.** Branch first (`feat/`, `fix/`, `chore/`), then open a pull
  request. The initial commit that creates the repository is the one exception.
- **Design tokens only.** No raw hex values, no raw pixel values. Components reference semantic
  tokens (`--surface`, `--text-primary`, `--accent`), never the raw ramps. If a value is not a
  token, make it one.
- **Change exactly what was asked.** A layout change touches layout, not colours or fonts. If
  something next door looks wrong, raise it rather than fixing it unasked.
- **Check current library documentation before writing code against Sanity, Astro or Tailwind APIs**
  rather than working from memory.

## Content model

`docs/content-model.md` is the schema, field by field. Do not improvise field names from the spec's
summary. The publisher accumulates articles from week one, so schema changes become migrations
quickly, and names are the part that cannot be changed cheaply.

The rules most likely to be broken by accident:

- `author` is a reference to an author document, never a typed string
- slugs lock after first publish so shared links never die
- `alt` text on images is required at schema level
- `publishedAt` is editable and separate from the creation date
- the `audio` field ships from the start even while unused
- `siteSettings` is a singleton registered through Sanity 7's `document.singletons` API, not the
  older `newDocumentOptions` workaround. Skip this and the publisher can create fifteen of them

## The JavaScript budget

Eight islands, listed in `docs/components.md`. Everything else ships zero JavaScript. Each island
must leave working HTML behind if it fails to hydrate. A ninth island is a decision that gets
written down with its reason, not a detail.

## Section visibility

Sections are hidden everywhere until they carry at least three published articles. The rule lives in
exactly one function, `src/lib/sections.ts`, consumed by the nav, mobile menu, footer, homepage
blocks and sitemap. Three implementations of this rule is how a section ends up in the navigation
and 404s when tapped. An empty section's URL returns 404. See spec section 7.

## Accessibility and responsiveness

Touch targets 44px minimum, 48px preferred. WCAG AA contrast, already verified for every token
pairing in `docs/design-system.md`. Dark mode is defined in tokens from the start. 360px is the
design floor. Every layout must look right with three items in a list, not only with thirty.
