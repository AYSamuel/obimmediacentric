# Build roadmap

Obimmediacentric launches when build stages S1 to S46 are done in order, alongside a publisher track
P1 to P8. Every session takes its next task from this file, and this file is updated as stages
finish. It is the only tracker.

Last updated 24 December 2026.

| Field | Value |
| --- | --- |
| Product | Obimmediacentric.com, a daily Nigerian news site |
| Period | Now to launch, no fixed date; dates are added once pace is known |
| Stage size | One working session, ending in one pull request |
| Cadence | 1-week sprints, each covering however many stages fit |
| Sources | `docs/spec.md`, `docs/content-model.md`, `docs/components.md`, `docs/design-system.md`, `CLAUDE.md` |

---

## How this plan works

**Linear order.** Build stages run in number order. A stage starts only when every stage and
publisher item in its "Depends on" line is Done. Nothing depends on a later stage.

**Two tracks.** The build track (S) is the developer's work, done together in sessions. The
publisher track (P) is what only the publisher can do. A build stage waits for a P item only when
it names it in "Depends on"; otherwise building continues while the publisher works.

**One stage, one session, one PR.** Each build stage is sized for one sitting and lands as one pull
request on a `feat/`, `fix/` or `chore/` branch named after the stage, for example
`feat/s13-image-atom`.

**Statuses.** Not started, In progress, Blocked (with the reason), Done (with date and PR).

### Updating the tracker

1. **Starting a stage:** set its status to In progress in the progress table.
2. **During the stage:** tick each task as it is finished. Work discovered that is not listed is
   added to the right stage first (this one if it belongs here, a later one if not), never done
   unlisted.
3. **Finishing a stage:** run every "Done when" check and report the evidence. The developer
   confirms. Then mark the stage Done with the date and PR number, in that same PR, before merging.
4. **A stage that cannot finish:** mark it Blocked with the reason, and record any decision it
   needs in the open questions.
5. **Publisher items:** update their status whenever news arrives, in the next PR.
6. **Decisions:** any decision made during a stage goes in the decision log with its date.
7. **Triggered items (T):** checked at the start of every session. They run when their trigger is
   met, whatever stage is in progress, in their own `fix/` or `chore/` PR.

---

## Progress

### Build track

| # | Stage | Depends on | Status |
| --- | --- | --- | --- |
| S0 | Repository and Sanity studio | None | Done, 22 Dec 2026, PR #1 |
| S1 | Content model decisions and freeze | S0 | Done, 22 Dec 2026, PR #4 |
| S2 | Seed the studio and click-through test | S1 | Done, 23 Dec 2026, PR #5 |
| S3 | Publisher guide | S2 | Done, 24 Dec 2026, PR #6 |
| S4 | Dataset backups | S2 | Done, 25 Dec 2026, PR #8 |
| S5 | Repository hygiene and studio CI | S4 | Done, 25 Dec 2026, PR #11 |
| S6 | Design token audit | S5 | Not started |
| S7 | Design direction sign-off | S6, P4 | Not started |
| S8 | Astro scaffold and tooling | S7 | Not started |
| S9 | Tailwind, tokens and the headline font | S8 | Not started |
| S10 | Sanity client and a test article at its real URL | S9 | Not started |
| S11 | Cloudflare deploys and CI | S10, P2 | Not started |
| S12 | Date and section visibility logic | S11 | Not started |
| S13 | Image atom and the image pipeline | S12 | Not started |
| S14 | Atoms, batch 1 | S13 | Not started |
| S15 | Atoms, batch 2 | S14 | Not started |
| S16 | Base layout and containers | S15 | Not started |
| S17 | Header, nav and theme toggle | S16 | Not started |
| S18 | Mobile menu, footer and 404 | S17 | Not started |
| S19 | Story card and shared composed parts | S18 | Not started |
| S20 | Article route and article header | S19 | Not started |
| S21 | Article body, every block type | S20 | Not started |
| S22 | Author block, related stories, share bar | S21 | Not started |
| S23 | Audio player | S22, P4 | Not started |
| S24 | Article fixture and phone review | S23 | Not started |
| S25 | Search decision and list parts | S24 | Not started |
| S26 | Section, tag and author pages | S25 | Not started |
| S27 | Search page | S26 | Not started |
| S28 | Static pages | S27 | Not started |
| S29 | Homepage | S28 | Not started |
| S30 | Edge caching and the signed purge endpoint | S29 | Not started |
| S31 | Publish webhook, end to end | S30 | Not started |
| S32 | Draft preview | S31 | Not started |
| S33 | Breaking banner and publisher rehearsal | S32, P3 | Not started |
| S34 | Structured data and share previews | S33 | Not started |
| S35 | Sitemaps, news sitemap, RSS, robots | S34 | Not started |
| S36 | Redirects on section change | S35 | Not started |
| S37 | Newsletter | S36 | Not started |
| S38 | Island budget and accessibility pass | S37 | Not started |
| S39 | Analytics and privacy | S38 | Not started |
| S40 | Security hardening | S39 | Not started |
| S41 | Monitoring and alerts | S40 | Not started |
| S42 | Performance pass on a real device | S41 | Not started |
| S43 | Restore drill | S42 | Not started |
| S44 | Launch readiness review | S43, P5, P6, P7 | Not started |
| S45 | Production launch on the domain | S44, P1 | Not started |
| S46 | First-week watch and retro | S45, P8 | Not started |

### Triggered items

| # | Item | Trigger | Status |
| --- | --- | --- | --- |
| T1 | Real-data backup round trip | 20 published articles with photos (the backup run log prints the count and a notice) | Not started |

### Publisher track

| # | Item | Depends on | Needed by | Status |
| --- | --- | --- | --- | --- |
| P1 | Accounts with 2FA and recovery | None | S11 (via P2), S45 | Not started |
| P2 | Ownership moves and account inventory | P1 | S11 | Not started |
| P3 | Studio access and first article | P1, S3 | S33 | Not started |
| P4 | Research session | P3 | S7, S23 | Not started |
| P5 | Pre-launch archive of 30 to 50 stories | P4 | S44 | Not started |
| P6 | The six static pages | P3 | S44 | Not started |
| P7 | Privacy and Terms review | P6, S39 | S44 | Not started |
| P8 | Launch announcement | S45 | S46 | Not started |

---

## Build stages

### Part A. Studio and foundations

#### S0. Repository and Sanity studio

Depends on: None. Status: Done, 22 Dec 2026, PR #1.

- [x] Repository created and pushed, `.env` excluded
- [x] Studio scaffolded in `sanity/`, full content model, Settings singleton, slug locking
- [x] Studio deployed at obimmediacentric.sanity.studio

**Done when:** the studio is reachable at its URL with the full schema. Met; the click-through test
moved to S2 because the browser was unavailable.

#### S1. Content model decisions and freeze

Depends on: S0. Status: Done, 22 Dec 2026, PR #4.

The dataset is empty, so this is the last moment a field rename is free.

- [x] Decide whether `captionedImage.asset` is renamed: renamed to `image`
- [x] Rename `audioClip.asset` to `file` (same `audio.asset.asset` problem; added during S1)
- [x] Decide whether tag slugs lock after publish: they lock
- [x] Decide how a published article that changes section redirects: slug lookup and a 301, so no
      new field is needed
- [x] Apply the decisions to the schema; typecheck, lint, schema validate and build pass
- [x] Update `docs/content-model.md`, including its differences table
- [x] Redeploy the studio

**Done when:** all three decisions are in the decision log, the schema matches the doc, and the
studio is redeployed. Any later field change is treated as a migration. Met: the deployed schema
was read back and matches.

#### S2. Seed the studio and click-through test

Depends on: S1. Status: Done, 23 Dec 2026, PR #5.

- [x] Create the seven launch sections: News, Politics, Business, Sports, Entertainment, Features
      and Interviews, Opinion, with sort order and colour
- [x] Create and publish the Settings document (site name, description, banner off), both seeded
      from `sanity/seed/launch.ndjson`
- [x] Click-through in the deployed studio with a test author and article: create, add image with
      alt text, pick section and author, publish
- [x] Check publishing is blocked when alt text is empty
- [x] Check the slug locks after publish and stays locked after reload
- [x] Fix the slug lock so it engages the moment a document is published, not only after a reload
      (found in the click-through; added during S2), then redeploy the studio and retest
- [x] Apply the PR review fixes: document the seed import command, reset the slug lock per
      document, show a note when publish state cannot be read, key release versions like the form
      (from the review of PR #5; added during S2), then redeploy the studio and retest
- [x] Check a section slug and a page slug cannot collide
- [x] Delete the test author and article

**Done when:** every check above passes in the deployed studio and only real content remains. Met:
the dataset holds only the seven sections and Settings.

#### S3. Publisher guide

Depends on: S2. Status: Done, 24 Dec 2026, PR #6.

- [x] Write `docs/publisher-guide.md` in plain language: sign in, write, add photos and alt text,
      publish, schedule with the publish date, correct a story, feature on the homepage, breaking
      banner, what not to draft in Sanity (drafts are readable)
- [x] Screenshots from the real studio where a step is not obvious
- [x] Scheduling was promised by spec section 8 but built by no stage: add the tasks to S12 and S30
      and log the decision (added during S3)
- [x] Document where Unpublish lives in Sanity 7 (the Published perspective) in the guide and
      `content-model.md`, and replace the tag-typo instruction, which fails once a tag is on a
      published article (found after PR #6; added to S3, done in PR #7)

**Done when:** a person who has never seen Sanity can follow it to publish an article. Tested for
real in P3. Met for this stage: every step was walked in the deployed studio with a test article,
since deleted.

#### S4. Dataset backups

Depends on: S2. Status: Done, 25 Dec 2026, PR #8.

- [x] Decide where exports live off-platform and for how long (decided: private Cloudflare R2
      bucket, 90 days; see the decision log)
- [x] Automate a weekly `sanity dataset export`, token stored as a secret, never in the repo
- [x] Run it once and confirm the file is complete
- [x] Check each export against the live dataset before upload, and read the stored size back
      (added during S4: the CLI silently skips assets it cannot download)
- [x] Record the setup, secrets and limits in `docs/backups.md` (added during S4)
- [x] Refuse any upload that would leave R2's free tier, and keep one scheduled copy a week (added
      during S4: no charges allowed)
- [x] Remove `feat/s4-dataset-backups` from the `backups` environment (done 25 Dec 2026, before
      merge; only `main` can read the secrets)
- [x] Fail the job loudly from 7 GB, while still storing the copy, so the cap is a decision made in
      advance and never a silent stop when the archive is biggest (added after PR #8; done in
      PR #9, its merge run 51748430367 green)
- [x] Cloudflare budget alert "Any spend (backup guard)" at $0.01, to the developer's login email,
      as the backstop for any spend; the default $10 alert left as it was (done 25 Dec 2026)
- [x] Restore rehearsal: import the newest backup with `sanity datasets import` into a second
      dataset (the free plan allows two; production uses one), open the studio against it and check
      content renders, then delete that dataset. Proves the archive restores, not only that it is
      intact (added after PR #8; before S43). Done 25 Dec 2026: 8 of 8 documents identical, studio
      rendered from `restore-test`, dataset deleted; steps in `docs/backups.md`

**Done when:** a dated export exists outside Sanity and the next one runs without anyone touching it.
Met for the first half: run 51743559432 stored and read back `production-2026-12-25T0658Z.tar.gz`,
matching the live dataset. The schedule only fires from `main`, so the first unattended run is the
Sunday after merge. Proven only on a near-empty dataset (8 documents, no images); the restore
rehearsal below and T1 (real articles with photos) prove the round trip.

#### S5. Repository hygiene and studio CI

Depends on: S4. Status: Done, 25 Dec 2026, PR #11.

- [x] Branch protection on `main`: pull request required, no direct pushes (ruleset "Protect main",
      id 30520392: Studio and Workflows checks required, no force push or deletion, no bypass)
- [x] CI on pull requests for `sanity/`: lint, typecheck, schema validate, build
- [x] CI also typechecks the backup scripts in `tools/` and lints every workflow with actionlint
      (both deferred from S4: no Node types and no local Docker at the time)
- [x] Update `README.md`: status, layout, how to run the studio, link to this roadmap

**Done when:** a direct push to `main` is refused and a broken schema fails CI.
Met: a direct push to `main` was refused with GH013 and `main` stayed at b4f246b; a planted unknown
field type failed "Validate the schema" in run 51846771816, and its revert passed in run 51848030967.

#### S6. Design token audit

Depends on: S5. Status: Not started.

- [ ] Audit `src/styles/tokens.css` against `design-system.md` and every component in `components.md`
- [ ] Add any missing token; no component in the plan needs a value without one
- [ ] Contrast table: every semantic text and surface pairing, light and dark, with its ratio

**Done when:** the audit finds no gap and every pairing meets WCAG AA.

#### S7. Design direction sign-off

Depends on: S6, P4. Status: Not started.

- [ ] Fold the publisher's Punch answers into the direction (stacked headlines, clear section
      blocks, not the density)
- [ ] Static sample of a homepage section block and an article top, light and dark, at 360px and desktop
- [ ] Show the publisher and record his answer

**Done when:** the publisher accepts the direction, or the changes he names are applied and accepted.

### Part B. Frontend skeleton

#### S8. Astro scaffold and tooling

Depends on: S7. Status: Not started.

- [ ] Verify Astro 7 and `@astrojs/cloudflare` 15 against current documentation; note the findings in the PR
- [ ] Scaffold Astro at the repo root: `output: 'server'`, TypeScript strict, pnpm
- [ ] ESLint and Prettier, Vitest and Testing Library with one passing test
- [ ] Folder structure from `components.md`

**Done when:** the dev server runs and lint, typecheck and tests pass locally.

#### S9. Tailwind, tokens and the headline font

Depends on: S8. Status: Not started.

- [ ] Tailwind 4 through `@theme`, referencing `tokens.css`; no JS config, no restated values
- [ ] Self-host `@fontsource-variable/newsreader`, Latin subset, imported once in the base layout

**Done when:** a utility class renders a token value and the font loads from the site with no
third-party request.

#### S10. Sanity client and a test article at its real URL

Depends on: S9. Status: Not started.

- [ ] `lib/sanity.ts` client with a pinned API version, values from `.env`
- [ ] `lib/queries.ts` with named, typed GROQ
- [ ] Route `/<section>/<slug>/` rendering a real article's headline and body, unstyled

**Done when:** a real article from the dataset renders at its real URL locally.

#### S11. Cloudflare deploys and CI

Depends on: S10, P2. Status: Not started.

- [ ] Cloudflare Workers project on the publisher's account; secrets in the Cloudflare store
- [ ] A preview deployment for every pull request
- [ ] CI on pull requests for the site: lint, typecheck, test, build; a failure blocks merge

**Done when:** a pull request gets a preview URL where the test article renders, and a failing test
blocks the merge.

### Part C. Components and the site shell

#### S12. Date and section visibility logic

Depends on: S11. Status: Not started.

- [ ] `lib/date.ts`: Africa/Lagos time, relative within 24 hours, absolute beyond
- [ ] `lib/sections.ts`: the one visibility function, threshold 3 in one constant
- [ ] Scheduling: an article whose `publishedAt` is in the future is hidden everywhere (article
      route returns 404, lists, feeds, sitemaps, section counts) until that time; the rule lives in
      one shared query filter (added during S3)
- [ ] Unit tests: 0, 2 and 3 articles; date edges at 24 hours and across midnight; an article
      dated one minute in the future is hidden and counts towards no section

**Done when:** tests pass in CI.

#### S13. Image atom and the image pipeline

Depends on: S12. Status: Not started.

- [ ] `Image` atom on the Sanity URL builder: srcset, sizes, width, height, alt, lazy, hotspot crop
- [ ] Component test

**Done when:** a 4MB photograph serves under 150KB at 360px on a preview deploy, cropped by its
hotspot, with no layout shift.

#### S14. Atoms, batch 1

Depends on: S13. Status: Not started.

- [ ] Logo, Icon sprite, SectionTag, Badge, Timestamp, Divider
- [ ] Tests for Timestamp and Badge

**Done when:** each renders correctly in light and dark at 360px and desktop.

#### S15. Atoms, batch 2

Depends on: S14. Status: Not started.

- [ ] Avatar (initials fallback), Button, TextLink, Input, Skeleton
- [ ] Interactive atoms at 44px minimum targets, visible focus

**Done when:** each renders in light and dark, and every interactive atom is keyboard usable.

#### S16. Base layout and containers

Depends on: S15. Status: Not started.

- [ ] BaseLayout: head, meta and structured data slots, skip link, inline theme script
- [ ] WideContainer, ProseColumn, IndexGrid, Sidebar

**Done when:** no wrong-theme flash on load, and the grid is one column at 360px.

#### S17. Header, nav and theme toggle

Depends on: S16. Status: Not started.

- [ ] Header with scroll condense (island), Nav with More menu fed by `sections.ts`
- [ ] Theme toggle (island)

**Done when:** the sticky header works on a phone, nav shows only visible sections, and both
islands leave working HTML if hydration fails.

#### S18. Mobile menu, footer and 404

Depends on: S17. Status: Not started.

- [ ] MobileMenu island over a details element, focus trapped, closes on Escape
- [ ] Footer with section directory and policy links, fed by `sections.ts`
- [ ] 404 page, prerendered; a hidden section's URL returns 404

**Done when:** the shell renders on every route, the menu works with JavaScript off, and a section
with two articles is invisible everywhere while the third makes it appear.

### Part D. The article page

#### S19. Story card and shared composed parts

Depends on: S18. Status: Not started.

- [ ] StoryCard with hero, standard and compact densities: one component
- [ ] Breadcrumb, EmptyState
- [ ] AdSlot: reserved height, labelled Advertisement, house placeholder

**Done when:** cards look right with 3 items and with 30, and AdSlot causes no layout shift.

#### S20. Article route and article header

Depends on: S19. Status: Not started.

- [ ] Article page composition per `components.md`
- [ ] ArticleHeader: section tag, h1, standfirst, byline, published and corrected stamps,
      correction note when present

**Done when:** a real article shows its header correctly on phone and desktop, with and without a
correction.

#### S21. Article body, every block type

Depends on: S20. Status: Not started.

- [ ] ArticleBody: paragraph, h2, h3, blockquote, bullet and numbered lists, inline image, pull
      quote, video embed, social embed; strong, em, link
- [ ] An unknown block type throws in development
- [ ] In-article ad slots at fixed paragraph intervals

**Done when:** every block type renders, the unknown-type test passes, and ad slots do not shift
the page.

#### S22. Author block, related stories, share bar

Depends on: S21. Status: Not started.

- [ ] AuthorBlock
- [ ] RelatedStories, tag-matched
- [ ] ShareBar island: WhatsApp first, then X, Facebook, copy link

**Done when:** share links work with JavaScript off and copy works with it on.

#### S23. Audio player

Depends on: S22, P4. Status: Not started.

- [ ] AudioPlayer island, `client:visible`, mounted only when the article has audio (scope per the
      publisher's answer in P4)

**Done when:** play, pause and scrub work, and nothing renders for an article without audio.

#### S24. Article fixture and phone review

Depends on: S23. Status: Not started.

- [ ] A fixture article in the dataset that uses every block type, kept for regression checks
- [ ] Review on a real mid-range Android phone and on desktop

**Done when:** the fixture renders correctly on both, with differences from the design listed and
fixed.

### Part E. Index pages and the homepage

#### S25. Search decision and list parts

Depends on: S24. Status: Not started.

- [ ] Decide search: Pagefind or a Sanity query, recorded with archive-size reasoning
- [ ] HeadlineList, Pagination (plain, crawlable links)

**Done when:** the decision is in the decision log and both parts render with 3 and 30 items.

#### S26. Section, tag and author pages

Depends on: S25. Status: Not started.

- [ ] SectionIndex at `/<section>/`, hidden sections return 404
- [ ] Tag index at `/tag/<slug>/`
- [ ] AuthorProfile at `/author/<slug>/`

**Done when:** all three come from one design with no per-section code and look right with three
stories.

#### S27. Search page

Depends on: S26. Status: Not started.

- [ ] `/search/` with SearchBox island and SearchResults, using the S25 decision
- [ ] EmptyState for zero results

**Done when:** a query returns the right stories, and zero results shows a useful empty state.

#### S28. Static pages

Depends on: S27. Status: Not started.

- [ ] Prerendered routes for About, Contact, Privacy, Terms, Editorial Standards, Corrections,
      rendered from `page` documents

**Done when:** each route renders from its document (test content until P6 delivers the real text).

#### S29. Homepage

Depends on: S28. Status: Not started.

- [ ] HomepageLead from the `featured` story, plus second and third leads
- [ ] Rule for several featured stories at once, tested
- [ ] LatestFeed, strictly chronological
- [ ] SectionBlock for each visible section, in sort order
- [ ] TrendingList with a "most recent" fallback until analytics exists (S39)
- [ ] NewsletterForm placeholder position reserved

**Done when:** toggling featured in the studio changes the lead, and the homepage is under 1MB on
first load.

### Part F. The publishing loop

#### S30. Edge caching and the signed purge endpoint

Depends on: S29. Status: Not started.

- [ ] Short-TTL edge caching on server-rendered routes
- [ ] A scheduled article appears within the cache TTL of its `publishedAt`, with no publish event
      to trigger a purge; decide whether the TTL alone is enough or a scheduled job purges (added
      during S3)
- [ ] Purge endpoint verifying the `SANITY_WEBHOOK_SECRET` signature
- [ ] Tests: unsigned and wrongly signed requests are rejected

**Done when:** an unsigned request gets 401, a signed one purges the article, homepage, section
index and sitemaps, and an article published with a `publishedAt` five minutes ahead appears on
its own once that time passes.

#### S31. Publish webhook, end to end

Depends on: S30. Status: Not started.

- [ ] Sanity webhook on create, update and delete for article, section, page and siteSettings
- [ ] Section visibility changes purge the nav, footer and homepage

**Done when:** a story published in the studio is live on every affected page in under 60 seconds,
and a third article makes its section appear with no manual purge.

#### S32. Draft preview

Depends on: S31. Status: Not started.

- [ ] Presentation tool or preview URL, using `SANITY_READ_TOKEN` server-side only

**Done when:** a draft shows on the real layout from the studio, and the token never reaches the
browser.

#### S33. Breaking banner and publisher rehearsal

Depends on: S32, P3. Status: Not started.

- [ ] BreakingBanner island, dismissed per session
- [ ] Publisher rehearses publish, correct, feature, banner and preview on a preview deploy

**Done when:** the publisher does all five unaided while observed once.

### Part G. SEO and distribution

#### S34. Structured data and share previews

Depends on: S33. Status: Not started.

- [ ] `lib/schema-org.ts`: NewsArticle with headline, image, author, publisher, dates
- [ ] Open Graph and Twitter Card tags, default share image fallback, canonical URLs

**Done when:** an article passes Google's Rich Results test and a WhatsApp share shows headline and
image.

#### S35. Sitemaps, news sitemap, RSS, robots

Depends on: S34. Status: Not started.

- [ ] `/sitemap.xml` excluding hidden sections
- [ ] `/news-sitemap.xml` covering the last 48 hours
- [ ] `/rss.xml`, site-wide and per section
- [ ] `robots.txt` pointing to the sitemaps

**Done when:** all four validate, and hidden sections are absent from the sitemap.

#### S36. Redirects on section change

Depends on: S35. Status: Not started.

- [ ] Implement the S1 mechanism: the article route finds the article by slug alone and 301s any
      URL whose section segment is not the current section; the canonical URL uses the current one
- [ ] Add `sectionBefore` and `sectionAfter` to the webhook projection and purge the old article
      URL and old section index when they differ

**Done when:** the old URL returns a 301 to the new one, and the purge covers both.

### Part H. Reader extras and quality

#### S37. Newsletter

Depends on: S36. Status: Not started.

- [ ] Choose the provider: cost, embed weight, where data is stored
- [ ] NewsletterForm island, `client:visible`, posts normally without JavaScript

**Done when:** idle, submitting, success and error all work, including with JavaScript off.

#### S38. Island budget and accessibility pass

Depends on: S37. Status: Not started.

- [ ] Count islands: eight or fewer; any ninth is written into `components.md` with its reason
- [ ] Keyboard-only pass, screen reader spot check, 360px, large text scale, dark mode

**Done when:** the budget holds and no blocking accessibility issue remains.

### Part I. Hardening

#### S39. Analytics and privacy

Depends on: S38. Status: Not started.

- [ ] Choose privacy-friendly analytics; decide whether consent is needed
- [ ] Check Nigeria Data Protection Act obligations for analytics and the newsletter
- [ ] Swap TrendingList to view data if the chosen analytics can supply it

**Done when:** analytics records visits, and the facts the Privacy page needs are written down for P7.

#### S40. Security hardening

Depends on: S39. Status: Not started.

- [ ] Cloudflare WAF and rate limiting, including on the purge endpoint
- [ ] Security review of purge, preview, secrets and headers

**Done when:** rules are active and tested, and every review finding is fixed.

#### S41. Monitoring and alerts

Depends on: S40. Status: Not started.

- [ ] Uptime and error monitoring, alerts to the developer
- [ ] Alert when the newest dataset backup in R2 is more than 8 days old: a silent stop, such as
      GitHub disabling the schedule after 60 quiet days, alerts by its silence (added during S4)
- [ ] Alert when the backup bucket passes 7 GB, 80% of its 9 GB free-tier cap (added during S4)

**Done when:** a test alert arrives.

#### S42. Performance pass on a real device

Depends on: S41. Status: Not started.

- [ ] Measure on a mid-range Android over 4G; fix what misses

**Done when:** LCP under 2.5s, CLS under 0.1, INP under 200ms, homepage under 1MB.

#### S43. Restore drill

Depends on: S42. Status: Not started.

- [ ] Import the latest S4 export into a scratch dataset and point a preview at it

**Done when:** the restored dataset renders the site correctly.

### Part J. Launch

#### S44. Launch readiness review

Depends on: S43, P5, P6, P7. Status: Not started.

- [ ] Run `launch-checklist.md` through the reviewer agent
- [ ] Archive check: 30 to 50 stories, dates staggered
- [ ] Static pages are real text, Privacy and Terms reviewed

**Done when:** every checklist item passes or is consciously waived in the decision log.

#### S45. Production launch on the domain

Depends on: S44, P1. Status: Not started.

- [ ] Production deploy on obimmediacentric.com, HTTPS, `PUBLIC_SITE_URL` set
- [ ] Submit sitemaps to Google Search Console, Bing Webmaster Tools, Google Publisher Center

**Done when:** the site is live on the domain and the sitemaps are accepted.

#### S46. First-week watch and retro

Depends on: S45, P8. Status: Not started.

- [ ] Daily check for 7 days: errors, speed, cache purges
- [ ] Retro; set targets for the "baseline in month 1" metrics

**Done when:** seven clean days, and the retro's actions are added to this file.

---

## Triggered items

#### T1. Real-data backup round trip

Trigger: 20 published articles with photos. Expected about three weeks into daily publishing, long
before S43. Status: Not started.

S4 and its restore rehearsal were proven on 8 documents and no images. Assets are where the cap and
the restore are really tested.

- [ ] Confirm the newest export's asset count matches the dataset
- [ ] Restore it into a second dataset, check every image renders, then delete that dataset
- [ ] Record the export size, the growth per week and the projected weeks until the 7 GB warning
      and 9 GB cap in `docs/backups.md`; if under six months, decide how backups stay free (the
      open question below)

**Done when:** a real backup with photos has been restored and the cap date is known.

## Publisher track

#### P1. Accounts with 2FA and recovery

Depends on: None. Status: Not started.

- [ ] Register obimmediacentric.com to his email, auto-renew on
- [ ] Create Cloudflare, GitHub and Sanity accounts on his email
- [ ] 2FA and a recovery method on the registrar, Cloudflare, GitHub and Sanity
- [ ] Add the domain to Cloudflare and switch the nameservers

**Done when:** all four accounts are his, each with 2FA and recovery, and the Cloudflare zone is active.

#### P2. Ownership moves and account inventory

Depends on: P1. Status: Not started.

- [ ] Transfer the GitHub repo to his account or organisation, developer as collaborator; re-check
      branch protection after the transfer
- [ ] Make him owner of the Sanity project, developer stays admin
- [ ] Give the developer access to the Cloudflare account
- [ ] Recreate the backup bucket and its R2 token in his Cloudflare account, replace the GitHub
      secrets, and delete the developer-account bucket after 90 days (added during S4; see
      `docs/backups.md`)
- [ ] Account inventory kept outside the repo: account, owner email, 2FA, recovery, who has access

**Done when:** he owns every account and the inventory is shared with him.

#### P3. Studio access and first article

Depends on: P1, S3. Status: Not started.

- [ ] Invite him to the Sanity project as Editor
- [ ] Create his author document with him (name, role, bio, photo)
- [ ] He publishes his first real article using the publisher guide

**Done when:** he publishes an article unaided. This is the spec's step 2 acceptance test.

#### P4. Research session

Depends on: P3. Status: Not started.

Run with the User Research template.

- [ ] His writing and publishing workflow, and where the studio slowed him down
- [ ] Audio: does he want it, and in what form
- [ ] Punch: what specifically he likes
- [ ] Radio affiliation on his author page
- [ ] Writing commitment: stories per week until launch
- [ ] Agree the proposed success metrics

**Done when:** answers are recorded in spec section 14 and the success metrics table.

#### P5. Pre-launch archive of 30 to 50 stories

Depends on: P4. Status: Not started.

- [ ] Writing at the agreed weekly rhythm, counted at every sprint review
- [ ] Publish dates staggered across the pre-launch weeks

**Done when:** 30 to 50 stories are published.

#### P6. The six static pages

Depends on: P3. Status: Not started.

- [ ] About, Contact, Privacy, Terms, Editorial Standards, Corrections written in the studio

**Done when:** all six are published.

#### P7. Privacy and Terms review

Depends on: P6, S39. Status: Not started.

- [ ] Privacy reflects what S39 says is actually collected
- [ ] Decide whether a lawyer reviews Privacy and Terms

**Done when:** both pages are final and the review decision is recorded.

#### P8. Launch announcement

Depends on: S45. Status: Not started.

- [ ] Announce on WhatsApp and his social channels

**Done when:** the first shares go out and preview correctly.

---

## Strategic context

The site wins on two things a one-person newsroom can control: a publisher who never needs a
developer, and pages that load fast on Nigerian mobile data. Speed and volume against Punch or
Premium Times are not winnable, so the plan does not chase them.

**Goals**

- The publisher writes, illustrates, publishes, corrects and promotes a story with no developer
  involved, ever.
- Readers arriving from WhatsApp, Facebook and Google get a fast, light page that previews correctly
  when shared.
- The site launches with a real archive of 30 to 50 stories, not an empty shell.

**Key bets**

- **Content before code.** The studio goes live first so the publisher writes throughout the build.
  If he cannot sustain writing, week two is the time to learn it, not launch day.
- **SSR on Cloudflare with edge caching.** Publishing is instant and there is no build ceiling, at
  the cost of a purge webhook that must be right.
- **The content model is the expensive decision.** Field names are frozen in S1, before content
  accumulates.
- **Audio is the differentiator.** The field ships now even if unused, because the publisher is a
  broadcaster and print-first competitors cannot match it.

## Success metrics

The spec sets performance targets but no measure of whether the site works as a publication. Targets
marked proposed are agreed with the publisher in P4.

| Area | Metric | Target | When measured |
| --- | --- | --- | --- |
| Publisher independence | Stories published with no developer help | 100% after P3 | Every sprint review |
| Writing habit | Stories published per week during the build | Proposed: 5 | Every sprint review |
| Archive | Published stories at launch | 30 to 50 (spec) | S44 |
| Publishing speed | Time from Publish to live on the homepage | Under 60 seconds | S31, then spot checks |
| Page speed | LCP on mid-range Android, 4G | Under 2.5s (spec) | S42, then monthly |
| Stability | CLS / INP | Under 0.1 / under 200ms (spec) | S42, then monthly |
| Weight | Homepage first load | Under 1MB (spec) | S29 and S42 |
| Distribution | Share of visits from WhatsApp, Facebook and Google | Proposed: baseline in month 1, then a target | S46 |
| Readership | Weekly returning visitors | Proposed: baseline in month 1, then a target | S46 |
| Search | Articles indexed by Google within 24 hours | Proposed: 80% | 30 days after launch |

## Risks and assumptions

The largest risk is not technical: it is the publisher not sustaining daily writing.

| Risk or assumption | Likelihood | Impact | Mitigation |
| --- | --- | --- | --- |
| Publisher does not sustain writing during the build | Med | High | Studio first, weekly count at every sprint review, raise it early if the rhythm is not there |
| Publisher track stalls and blocks S7, S11 or S23 | Med | High | Start P1 now; S1 to S6 need nothing from him |
| A content model change after the archive grows | Med | High | S1 settles the open decisions while the dataset is empty |
| Accounts stay under developer ownership | Med | High | P2 before any deploy infrastructure is built |
| Drafts are readable in the public dataset | High | Med | Sensitive stories drafted outside Sanity; upgrade to private datasets when the trigger in `content-model.md` is met |
| Edge cache serves stale stories | Med | High | S30 and S31 before launch, measured against the 60-second target |
| Astro 7 or the adapter is too new and has gaps | Med | Med | Verify against docs in S8; prerender static pages |
| Search choice does not fit SSR (Pagefind indexes at build time) | Med | Med | Decide in S25 against real archive size |
| Cloudflare or Sanity free tiers change | Low | Med | Check current plan limits in S44 |
| Single developer and single publisher | High | Med | Account inventory, publisher guide and this file kept current |
| Ad network approval takes months | High | Low | House placeholders ship; network applied for after launch |

## Out of scope

Nothing below is built before launch; each is cheap to add later and adds something the publisher
would have to maintain.

- Comments, reader accounts, paywall or membership
- Native apps
- Live blog (a later `liveBlog` document type, not an `article` variant)
- Polls
- Newsletters sent from the site itself (the provider sends them)
- Multi-language editions
- Advertising sales tooling, and the ad network itself until after launch
- Tables in article bodies
- View counters in the CMS (trending comes from analytics)

## Decision log

Newest first.

| Date | Decision | Rationale |
| --- | --- | --- |
| 25 Dec 2026 | `main` is protected by a ruleset with no bypass, admins included; CI checks required, 0 approvals | One maintainer cannot approve their own PRs; a bypass for the owner would make "no direct pushes" a habit, not a rule (S5) |
| 25 Dec 2026 | CI runs on every pull request with no path filter; schema validation blocks on errors, not warnings | A required check that never starts blocks docs-only PRs forever; a run costs about 30 seconds of free minutes (S5) |
| 25 Dec 2026 | From 7 GB the backup job stores its copy, then fails on purpose; Cloudflare budget alert at $0.01 as backstop | A stop at the cap must be decided weeks ahead, never discovered; Cloudflare alerts inform but never cap |
| 25 Dec 2026 | Triggered items (T) run on an event, not in stage order | The real-data backup check is due in about three weeks of publishing; S43 is far later |
| 24 Dec 2026 | Dataset exports go to a private Cloudflare R2 bucket, kept 90 days, on the developer's account until P2 | The repo is public, so its artifacts are downloadable by anyone; private Actions storage is too small once images accumulate; R2 is in the stack already. Rolling backups make the later move lossless (S4) |
| 24 Dec 2026 | Backups must stay inside R2's free tier: uploads past 9 GB are refused | The publisher pays nothing for backups; at the cap backups stop loudly rather than bill (S4) |
| 24 Dec 2026 | Backups scheduled twice a week, the second only a fallback, so one copy a week | GitHub schedules are best-effort and can drop a run; one copy a week halves storage against the free tier (S4) |
| 24 Dec 2026 | Backup secrets live in a `backups` GitHub environment limited to `main` | A pushed branch cannot read them (S4) |
| 24 Dec 2026 | A typo in a tag slug that is already in use is fixed by a new tag swapped onto its articles, not by unpublishing | Sanity refuses to unpublish a document that published articles reference, so the earlier instruction could not work (S3 follow-up) |
| 24 Dec 2026 | Scheduling is a future `publishedAt`: the site hides the article until then, and the cache lets it appear without a publish event | Spec section 8 promises it, but no stage built it; a future-dated story would otherwise go live at once with a future date (S3; tasks added to S12 and S30) |
| 23 Dec 2026 | The slug lock reads publish state from the studio's document store, not its own listener | The separate listener never fired in the deployed studio, so slugs stayed editable until a reload; the store is what the Published badge uses (S2) |
| 22 Dec 2026 | The Features and Interviews section slug is `features` | Section slugs sit in every article URL and lock on publish; the short form shares better on phones and survives a later rename of the title (S2) |
| 22 Dec 2026 | Launch sections and Settings are seeded from a committed NDJSON file, imported with `--missing` | Repeatable if the dataset is ever rebuilt, and a re-run never overwrites the publisher's edits (S2) |
| 22 Dec 2026 | The image object's photo field is `image`, not `asset` | Removes the `featuredImage.asset.asset` path while the dataset is empty (S1) |
| 22 Dec 2026 | The audio object's file field is `file`, not `asset` | Same doubled-path problem as images; dataset verified empty (S1) |
| 22 Dec 2026 | Tag slugs lock after first publish | Tag pages are public URLs; a renamed tag would break shared and indexed links (S1) |
| 22 Dec 2026 | A section change redirects by slug lookup, no stored previous paths | Article slugs are unique site-wide, so the slug finds the article; nothing to keep in sync, nothing for the publisher to do (S1) |
| 22 Dec 2026 | This file is the only tracker; the Claude doc copy is no longer maintained | Two copies drift |
| 22 Dec 2026 | Stages sized to one session and one PR; publisher work on its own track | Small verifiable steps; building continues while the publisher works |
| 22 Dec 2026 | A stage is marked Done only after its checks are reported and the developer confirms | Done means verified, not written |
| 22 Dec 2026 | AdSlot built in S19, TrendingList ships with a fallback | Removes the two dependencies that pointed forward |
| 22 Dec 2026 | Image pipeline, visibility rule and purge webhook earlier than the spec's sequence | Each is consumed by work the spec places before it |
| 22 Dec 2026 | 1-week sprints, no launch date yet | Dates follow measured pace |
| 22 Dec 2026 | Slug locking through a custom input, not a `readOnly` callback | Callbacks cannot query published state in Sanity 7; recorded in `content-model.md` |
| 22 Dec 2026 | Section and page slugs share one uniqueness namespace | Both sit at the top level of the URL |
| 22 Dec 2026 | Query tool hidden from the deployed studio | Developer tool; clutter for the publisher |
| 22 Dec 2026 | Studio in `sanity/` as its own package, no pnpm workspaces yet | Premature until two packages share dependencies |
| Dec 2026 | Dataset stays public; private datasets only when the trigger is met | Free plan; drafts handled outside Sanity when sensitive |
| Dec 2026 | `updatedAt` is manual and paired with `correctionNote` | `_updatedAt` changes on every trivial edit |
| Dec 2026 | Tables excluded from block content | Plugin dependency, poor editing, rarely needed |

## Open questions

Each question is closed in the stage or item named.

| Question | Closed in |
| --- | --- |
| When the image library nears 650 MB, how do backups stay free (images once, fewer weeks)? | T1, or the first 7 GB warning |
| Which publisher-owned GitHub account or organisation holds the repo? | P2 |
| Does the publisher want audio, and in what form? | P4 |
| What does the publisher like about Punch? | P4 |
| Radio affiliation on his author page? | P4 |
| Will he commit to 30 to 50 pre-launch stories, at what weekly rhythm? | P4 |
| Search: Pagefind or Sanity query? | S25 |
| When several stories are marked featured, which leads? | S29 |
| Newsletter provider? | S37 |
| Analytics provider, and is consent needed? | S39 |
| Does a lawyer review Privacy and Terms? | P7 |
