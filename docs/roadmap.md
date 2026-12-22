# Build roadmap

Obimmediacentric launches when 15 phases are done in order, starting with accounts and a usable
studio. Every build session takes its next task from this plan, not from instinct.

Last updated 22 December 2026.

| Field | Value |
| --- | --- |
| Product | Obimmediacentric.com, a daily Nigerian news site |
| Period | Now to launch, no fixed date; dates are added once sprint pace is known |
| Cadence | 1-week sprints |
| Audience | The build team only |
| Sources | `docs/spec.md`, `docs/content-model.md`, `docs/components.md`, `docs/design-system.md`, `CLAUDE.md` |

**How to use it.** Work the phases top to bottom. A phase is done when every "done when" test in it
passes, not when its code exists. A task that is not in this plan is a decision: add it here at the
right phase first, with its reason.

This file is the source of truth. A shareable copy exists as a Claude doc; when the two differ, this
file wins and the doc is updated from it.

---

## Strategic context

The site wins on two things a one-person newsroom can control: a publisher who never needs a
developer, and pages that load fast on Nigerian mobile data. Speed and volume against Punch or
Premium Times are not winnable, so the plan does not chase them.

**Goals this plan serves**

- The publisher writes, illustrates, publishes, corrects and promotes a story with no developer
  involved, ever.
- Readers arriving from WhatsApp, Facebook and Google get a fast, light page that previews correctly
  when shared.
- The site launches with a real archive of 30 to 50 stories, not an empty shell.

**Key bets**

- **Content before code.** The studio goes live first so the publisher writes throughout the build.
  If he cannot sustain writing, week two is the time to learn it, not launch day.
- **SSR on Cloudflare with edge caching.** Publishing is instant and there is no build ceiling, at
  the cost of a cache-purge webhook that must be right.
- **The content model is the expensive decision.** Field names are frozen before content
  accumulates; everything else can change later.
- **Audio is the differentiator.** The field ships now even if unused, because the publisher is a
  broadcaster and print-first competitors cannot match it.

## Where we are today

The studio is deployed and the docs are written, but the publisher cannot use it yet: he has no
login and the dataset is empty.

| Item | State |
| --- | --- |
| Spec, content model, components, design system, logo docs | Written, in `docs/` |
| Design tokens (`src/styles/tokens.css`) and outlined logo SVGs | In the repo |
| GitHub repo `obimmediacentric` | Public, `main` protected by convention only |
| Sanity studio | Deployed at obimmediacentric.sanity.studio, full schema, slug locking, Settings singleton |
| Studio click-through test | Not done: create, publish and slug-lock never tested in the UI |
| Dataset content | Empty: no sections, author or Settings document |
| Publisher access | Not invited to the Sanity project |
| Domain, Cloudflare, 2FA, account ownership | Not started |
| Astro frontend | Not started |

The repo and the Sanity project currently sit under the developer's accounts. The spec requires
them to be owned by the publisher, so phase 1 includes moving them.

## Roadmap overview

The build runs in 15 gated phases; phases 1 to 3 are the current sprint, and writing runs alongside
everything from phase 3 to launch.

**Now: this sprint**

1. Accounts and ownership (start here)
2. Studio ready for the publisher
3. Publisher research and writing habit

**Next: build the site**

4. Design foundations
5. Frontend skeleton on Cloudflare
6. Atoms and the image pipeline
7. Site shell and visibility rule
8. Article page, every block type
9. Index pages and search
10. Homepage with editor-led lead

**Later: make it publishable, then launch**

11. Publishing loop: purge and preview
12. SEO and distribution
13. Newsletter and ad slots
14. Hardening and restore drill
15. Launch on the domain

From phase 3 to launch, the publisher writes, counted at every sprint review.

Three phases move earlier than the spec's step order: the image pipeline (phase 6), the section
visibility rule (phase 7) and the purge webhook (phase 11), because work before them depends on
each.

## Work breakdown by phase

Each phase lists its tasks in working order. Owner is Dev (a build session), Publisher, or Both. A
phase closes only when its gate passes.

### Phase 1. Accounts and ownership (spec step 1)

Gate: every account is registered to the publisher's email, with 2FA and recovery set, and recorded
in an inventory.

| Task | Done when | Owner | Blocked by |
| --- | --- | --- | --- |
| Register obimmediacentric.com | Domain registered to the publisher's email, auto-renew on | Publisher | None |
| Create Cloudflare account, add the domain, move DNS | Nameservers point to Cloudflare, zone active | Both | Domain |
| Turn on 2FA and recovery: registrar, Cloudflare, Sanity, GitHub | Each account shows 2FA on and a recovery method | Publisher | Accounts exist |
| Move the GitHub repo to a publisher-owned account or organisation, developer as collaborator | Repo lives under the publisher; developer pushes by invite | Both | Publisher GitHub account |
| Move Sanity project ownership to the publisher, developer stays admin | Publisher is project owner in sanity.io/manage | Both | Publisher Sanity account |
| Add branch protection on `main`: pull request required | A direct push to `main` is refused | Dev | Repo moved |
| Write the account inventory (account, owner email, 2FA, recovery, who has access) | Inventory stored outside the repo, shared with the publisher | Dev | All above |

### Phase 2. Studio ready for the publisher (spec step 2)

Gate: the publisher logs in and publishes a real article with headline, body, image with alt text,
section and author, without help.

| Task | Done when | Owner | Blocked by |
| --- | --- | --- | --- |
| Decide the `captionedImage.asset` naming (double-nested image path) | Kept or renamed, recorded in the decision log | Dev | None |
| Decide whether tag slugs lock after publish | Decided and recorded; code matches | Dev | None |
| Decide how a section change redirects (no field stores the original section) | Mechanism chosen, field added if needed | Dev | None |
| Freeze the content model | All three decisions above applied and deployed; any later change is a migration | Dev | Decisions above |
| Create the seven launch sections with sort order and colour | News, Politics, Business, Sports, Entertainment, Features and Interviews, Opinion exist | Dev | Model frozen |
| Create the publisher's author document and the Settings document | Both published; Settings has site name and description | Both | Model frozen |
| Invite the publisher to the Sanity project as Editor | He signs in at the studio URL | Both | Phase 1 Sanity ownership |
| Click-through test in the deployed studio | Article published; slug locks after publish; alt text blocks publish when empty | Dev | Sections, author |
| Write a one-page publisher guide (write, image, publish, correct, banner) | He follows it unaided | Dev | Click-through test |
| Schedule a weekly dataset export kept off-platform | First export exists outside Sanity | Dev | Content exists |

### Phase 3. Publisher research and the writing habit (continuous from here)

Gate: open publisher questions are answered and he publishes on a steady weekly rhythm.

| Task | Done when | Owner | Blocked by |
| --- | --- | --- | --- |
| Run a publisher session (User Research template): workflow, audio, what he likes about Punch, radio affiliation on his author page | Answers recorded in spec section 14 | Both | Phase 2 gate |
| Agree the pre-launch writing target and weekly rhythm | A written commitment, for example stories per week | Publisher | Session |
| Weekly check-in on stories published | Count tracked each sprint review | Both | Writing starts |
| Stagger `publishedAt` across the pre-launch weeks | Archive dates spread, not all on launch day | Publisher | Writing starts |

### Phase 4. Design foundations confirmed (spec step 3)

Gate: the token set covers every colour, space and type value a component will need, and the
publisher has seen and accepted the direction.

| Task | Done when | Owner | Blocked by |
| --- | --- | --- | --- |
| Audit `tokens.css` against `design-system.md` and `components.md` | No component in the plan needs a value with no token | Dev | None |
| Fold the Punch findings into the direction (stacked headlines, section blocks, not the density) | Changes, if any, applied to tokens and documented | Dev | Phase 3 session |
| Confirm dark mode and WCAG AA pairings | Every semantic pairing listed with its contrast ratio | Dev | Token audit |
| Show the publisher a static sample: homepage block and article top, light and dark | He accepts the direction or names changes | Both | Above |

### Phase 5. Frontend skeleton on Cloudflare (spec step 4)

Gate: a hardcoded test article renders at its real URL on a Cloudflare preview deployment.

| Task | Done when | Owner | Blocked by |
| --- | --- | --- | --- |
| Verify Astro 7 and `@astrojs/cloudflare` 15 against current docs | Rendering and adapter config confirmed, notes in the PR | Dev | None |
| Scaffold Astro at the repo root: `output: 'server'`, TypeScript strict, pnpm | Dev server runs | Dev | Above |
| Tailwind 4 through `@theme` referencing `tokens.css`, no JS config | One utility class renders a token value | Dev | Scaffold |
| Self-host Newsreader (Latin subset) in the base layout | Headline font loads from the site, no third-party request | Dev | Scaffold |
| `lib/sanity.ts` client and `lib/queries.ts` with typed GROQ | One query returns the test article | Dev | Phase 2 content |
| Cloudflare Workers project, secrets in the Cloudflare store, preview per pull request | A PR gets a preview URL | Dev | Phase 1 Cloudflare |
| CI on pull requests: lint, typecheck, test, build | A failing check blocks merge | Dev | Scaffold |
| Vitest and Testing Library set up with one passing test | `pnpm test` passes in CI | Dev | Scaffold |

### Phase 6. Core atoms and the image pipeline (spec step 10, moved up)

Gate: a 4MB photograph serves under 150KB on a phone, correctly cropped by its hotspot, with width
and height set.

The spec puts the image pipeline at step 10, but every card and article uses the `Image` atom, so it
is built first.

| Task | Done when | Owner | Blocked by |
| --- | --- | --- | --- |
| `Image` atom on the Sanity URL builder: srcset, sizes, width, height, alt, lazy | 4MB test photo under 150KB at 360px; no layout shift | Dev | Phase 5 |
| Remaining atoms: Logo, SectionTag, Timestamp, Badge, Avatar, Button, TextLink, Input, Icon sprite, Divider, Skeleton | Each renders in light and dark, 44px targets where interactive | Dev | Phase 4 tokens |
| `lib/date.ts`, timezone-aware (Africa/Lagos) | Relative within 24 hours, absolute beyond, tested | Dev | Phase 5 |
| Component tests for Image, Timestamp, Badge | Tests pass in CI | Dev | Atoms |

### Phase 7. Site shell and the section visibility rule (spec steps 5 and 9)

Gate: the shell renders on every template, the sticky header works on a phone, and a section with
two articles is invisible everywhere while the third makes it appear.

The visibility rule moves up from step 9 because the nav and footer consume it; building them first
means building the rule twice.

| Task | Done when | Owner | Blocked by |
| --- | --- | --- | --- |
| `lib/sections.ts`: the one visibility function, threshold 3 in one constant | Unit tests cover 2, 3 and 0 articles | Dev | Phase 5 |
| BaseLayout: head, meta slot, skip link, inline theme script | No wrong-theme flash on load | Dev | Phase 6 |
| Header with scroll condense, Nav with More menu, theme toggle | Works at 360px and desktop; keyboard reachable | Dev | BaseLayout |
| MobileMenu: details element underneath, focus trap, Escape closes | Usable with JavaScript off | Dev | Header |
| Footer with section directory and policy links | Section list comes from `sections.ts` | Dev | `sections.ts` |
| 404 page, prerendered; empty section URL returns 404 | Both return status 404 | Dev | Shell |
| Islands so far: theme toggle, header condense, mobile menu | Each leaves working HTML if hydration fails | Dev | Shell |

### Phase 8. Article page (spec step 6)

Gate: a test article using every block type renders correctly on phone and desktop, and an unknown
block type throws in development.

| Task | Done when | Owner | Blocked by |
| --- | --- | --- | --- |
| Article route `/<section>/<slug>/` with typed query | Real article renders at its URL | Dev | Phase 7 |
| ArticleHeader: section tag, h1, standfirst, byline, published and corrected stamps | Correction note renders when present | Dev | Atoms |
| ArticleBody: paragraph, h2, h3, blockquote, lists, inline image, pull quote, video, social embed, strong, em, link | Every type renders; unknown type throws in dev | Dev | Atoms |
| In-article ad slot injection at fixed paragraph intervals | Slots reserve height, no layout shift | Dev | AdSlot |
| AuthorBlock, Breadcrumb, RelatedStories (tag-matched) | Render with real data | Dev | Atoms |
| ShareBar island: WhatsApp first, copy link | Links work with JavaScript off; copy works with it on | Dev | Atoms |
| AudioPlayer island, `client:visible`, only when audio exists | Plays, pauses, scrubs; absent when no audio | Dev | Phase 3 audio answer |
| Test article with every block, kept in the dataset as a fixture | Reviewed on a real phone | Both | All above |

### Phase 9. Index pages and search (spec step 7)

Gate: section, tag, author and search pages all come from one design, with no per-section code, and
look right with three stories as well as thirty.

| Task | Done when | Owner | Blocked by |
| --- | --- | --- | --- |
| Decide search: Pagefind or a Sanity query | Decision recorded with archive-size reasoning | Dev | Phase 3 writing volume |
| StoryCard (hero, standard, compact), HeadlineList, IndexGrid, Pagination | One component per job, tested at 3 and 30 items | Dev | Phase 6 |
| Section index `/<section>/` | Hidden sections return 404 | Dev | `sections.ts` |
| Tag index `/tag/<slug>/` and author page `/author/<slug>/` | Render from the same index design | Dev | StoryCard |
| Search page and SearchBox island, EmptyState for no results | Zero results shows a useful empty state | Dev | Search decision |
| Static pages, prerendered: About, Contact, Privacy, Terms, Editorial Standards, Corrections | Each renders from a `page` document | Dev | ProseColumn |
| Publisher writes the six static pages | All six published in the studio | Publisher | Phase 2 |

### Phase 10. Homepage (spec step 8)

Gate: the publisher changes the lead story from the studio without help and it shows on the
homepage.

| Task | Done when | Owner | Blocked by |
| --- | --- | --- | --- |
| HomepageLead reading the `featured` story, with second and third leads | Toggling featured changes the lead | Dev | Phase 9 cards |
| Rule for several featured stories at once | Defined (for example newest featured wins) and tested | Dev | None |
| LatestFeed, strictly chronological | Timestamps correct in Lagos time | Dev | `date.ts` |
| SectionBlock per visible section | Order follows `sortOrder`; hidden sections absent | Dev | `sections.ts` |
| TrendingList: decide a fallback until analytics exists | Shows latest or editor picks until view data is available | Dev | Phase 14 analytics |
| Homepage weight check | Under 1MB on first load | Dev | All above |

### Phase 11. The publishing loop: caching, purge, preview, banner (spec steps 12 and 13, in part)

Gate: a published story is live on every affected page within seconds, the publisher previews a
draft on the real layout, and he toggles the breaking banner unaided.

The spec lists the webhook with performance work at the end. It moves here because edge caching
without purge means published stories stay invisible, which breaks the core promise.

| Task | Done when | Owner | Blocked by |
| --- | --- | --- | --- |
| Edge caching with short TTL on server-rendered routes | Cache headers verified on a preview deploy | Dev | Phase 10 |
| Purge endpoint, signed with `SANITY_WEBHOOK_SECRET`, rejects unsigned calls | Unsigned request gets 401; signed purges article, homepage, section, sitemaps | Dev | Caching |
| Sanity webhook on create, update, delete for article, section, page, siteSettings | Publish shows on the live site within seconds | Dev | Purge endpoint |
| Section visibility included in purge | Third article makes a section appear without a manual purge | Dev | Webhook |
| Draft preview: Presentation tool or preview URL with `SANITY_READ_TOKEN` | Publisher sees a draft on the real layout | Dev | Phase 8 |
| BreakingBanner island, dismiss per session | Banner on and off from Settings within seconds | Dev | Webhook |
| Publisher rehearses: publish, correct, banner, preview | Done unaided, observed once | Both | All above |

### Phase 12. SEO and distribution (spec step 11)

Gate: articles validate in Google Rich Results and a WhatsApp share shows headline and image.

| Task | Done when | Owner | Blocked by |
| --- | --- | --- | --- |
| `lib/schema-org.ts`: NewsArticle with headline, image, author, publisher, dates | Rich Results test passes | Dev | Phase 8 |
| Open Graph and Twitter Card tags, default share image fallback | WhatsApp and Facebook previews render correctly | Dev | Phase 8 |
| `/sitemap.xml` excluding hidden sections | Validates; empty sections absent | Dev | `sections.ts` |
| `/news-sitemap.xml` covering the last 48 hours | Validates against Google News format | Dev | Phase 8 |
| `/rss.xml`, site-wide and per section | Feeds validate | Dev | Phase 9 |
| Canonical URLs and redirects on section change | Old URL 301s to the new one | Dev | Phase 2 redirect decision |
| `robots.txt` | Allows crawl, points to sitemaps | Dev | Sitemaps |

### Phase 13. Reader extras: newsletter and ad slots (spec step 12, rest)

Gate: a reader signs up for the newsletter in all four states, and ad slots hold their space without
shifting the page.

| Task | Done when | Owner | Blocked by |
| --- | --- | --- | --- |
| Choose the newsletter provider | Decision recorded: cost, embed weight, data location | Dev | None |
| NewsletterForm island, `client:visible`; posts normally without JavaScript | Idle, submitting, success and error all work | Dev | Provider |
| AdSlot with house placeholder, labelled Advertisement | Reserved height, CLS under 0.1 | Dev | Phase 6 |
| Count islands against the budget of eight | Eight or fewer; any ninth is written into `components.md` with a reason | Dev | All islands |

### Phase 14. Hardening: performance, security, privacy, backups (spec steps 13 and 14)

Gate: performance targets are met on a real mid-range Android over 4G, and a restore from export
succeeds.

| Task | Done when | Owner | Blocked by |
| --- | --- | --- | --- |
| Performance pass on a real device | LCP under 2.5s, CLS under 0.1, INP under 200ms, homepage under 1MB | Dev | Phases 10 to 13 |
| Choose privacy-friendly analytics; decide whether consent is needed | Analytics live; consent handled per the decision | Dev | None |
| Check Nigeria Data Protection Act obligations for analytics and the newsletter | Privacy page reflects what is actually collected | Both | Analytics, provider |
| Cloudflare WAF and rate limiting on, purge endpoint rate limited | Rules active and tested | Dev | Phase 11 |
| Security review of the purge endpoint, preview and secrets | No secrets in the repo; findings fixed | Dev | Phase 11 |
| Uptime and error monitoring with alerts to the developer | A test alert arrives | Dev | Deploy |
| Restore drill: import the latest export into a scratch dataset | Restored dataset renders the site | Dev | Phase 2 exports |

### Phase 15. Launch (spec step 15)

Gate: the site is live on the domain, sitemaps are submitted, monitoring is armed, and 30 to 50
stories are published.

| Task | Done when | Owner | Blocked by |
| --- | --- | --- | --- |
| Run `launch-checklist.md` through the reviewer agent | Every item passes or is consciously waived | Dev | Phase 14 |
| Archive check | 30 to 50 stories published, dates staggered | Publisher | Phase 3 |
| Production deploy on the domain, HTTPS, `PUBLIC_SITE_URL` set | Site loads at obimmediacentric.com | Dev | Checklist |
| Submit to Google Search Console, Bing Webmaster Tools, Google Publisher Center | Sitemaps accepted | Both | Deploy |
| Announce on WhatsApp and social | First shares preview correctly | Publisher | Deploy |
| First-week watch: errors, speed, cache purges | Daily check for 7 days, issues fixed | Dev | Deploy |

## Success metrics

The spec sets performance targets but no measure of whether the site works as a publication. The
targets below marked proposed need agreeing with the publisher in the phase 3 session.

| Area | Metric | Target | When measured |
| --- | --- | --- | --- |
| Publisher independence | Stories published with no developer help | 100% after phase 2 | Every sprint review |
| Writing habit | Stories published per week during the build | Proposed: 5 | Every sprint review |
| Archive | Published stories at launch | 30 to 50 (spec) | Launch gate |
| Publishing speed | Time from Publish to live on the homepage | Under 60 seconds | Phase 11 gate, then spot checks |
| Page speed | LCP on mid-range Android, 4G | Under 2.5s (spec) | Phase 14, then monthly |
| Stability | CLS / INP | Under 0.1 / under 200ms (spec) | Phase 14, then monthly |
| Weight | Homepage first load | Under 1MB (spec) | Phases 10 and 14 |
| Distribution | Share of visits from WhatsApp, Facebook and Google | Proposed: baseline in month 1, then set a target | 30 days after launch |
| Readership | Weekly returning visitors | Proposed: baseline in month 1, then set a target | 30 days after launch |
| Search | Articles indexed by Google within 24 hours | Proposed: 80% | 30 days after launch |

## Dependencies

Most external dependencies sit on the publisher, and the earliest ones block everything after them.

| Dependency | Type | Owner | Risk if delayed |
| --- | --- | --- | --- |
| Publisher creates accounts and completes 2FA | External | Publisher | Phase 1 stalls; ownership moves get harder once content exists |
| Publisher answers the phase 3 questions (audio, Punch, writing commitment) | External | Publisher | Audio player and design direction guessed rather than known |
| Publisher writes steadily through the build | External | Publisher | Launch with a thin archive, the main threat named in the spec |
| Publisher writes the six static pages | External | Publisher | Launch blocked: Privacy, Terms and Corrections are required |
| Content model frozen before content accumulates | Internal | Dev | Every later field change becomes a migration |
| Cloudflare account and DNS | External | Both | No preview deploys in phase 5 |
| Newsletter provider and analytics choice | Internal | Dev | Phases 13 and 14 slip |
| Astro 7 and Cloudflare adapter 15 behave as documented | External | Dev | Phase 5 rework if the APIs differ |

## Risks and assumptions

The largest risk is not technical: it is the publisher not sustaining daily writing.

| Risk or assumption | Likelihood | Impact | Mitigation |
| --- | --- | --- | --- |
| Publisher does not sustain writing during the build | Med | High | Studio first, weekly count at every sprint review, raise it in week 2 if the rhythm is not there |
| A content model change after the archive grows | Med | High | Freeze the model in phase 2 with the three open decisions settled first |
| Accounts stay under developer ownership | Med | High | Phase 1 moves them before launch work begins |
| Drafts are readable in the public dataset | High | Med | Sensitive stories drafted outside Sanity; upgrade to private datasets when the trigger in `content-model.md` is met |
| Edge cache serves stale stories | Med | High | Purge webhook built in phase 11, before any public launch, and rehearsed |
| Astro 7 or the adapter is too new and has gaps | Med | Med | Verify against docs at phase 5; prerender static pages to limit exposure |
| Search choice does not fit SSR (Pagefind indexes at build time) | Med | Med | Decide in phase 9 against real archive size |
| Cloudflare or Sanity free tiers change | Low | Med | Check current plan limits before launch |
| Single developer and single publisher | High | Med | Account inventory, publisher guide and this plan kept current |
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
| 22 Dec 2026 | Plan in 15 gated phases, 1-week sprints, no launch date yet | Dates follow measured pace, not guesses |
| 22 Dec 2026 | Image pipeline, visibility rule and purge webhook move earlier than the spec's sequence | Each is consumed by work the spec places before it |
| 22 Dec 2026 | Slug locking through a custom input, not a `readOnly` callback | Callbacks cannot query published state in Sanity 7; recorded in `content-model.md` |
| 22 Dec 2026 | Section and page slugs share one uniqueness namespace | Both sit at the top level of the URL |
| 22 Dec 2026 | Query tool hidden from the deployed studio | Developer tool; clutter for the publisher |
| 22 Dec 2026 | Studio in `sanity/` as its own package, no pnpm workspaces yet | Premature until two packages share dependencies |
| Dec 2026 | Dataset stays public; private datasets only when the trigger is met | Free plan; drafts handled outside Sanity when sensitive |
| Dec 2026 | `updatedAt` is manual and paired with `correctionNote` | `_updatedAt` changes on every trivial edit |
| Dec 2026 | Tables excluded from block content | Plugin dependency, poor editing, rarely needed |

## Open questions

The first four block phases 1 and 2 and should close this sprint.

| Question | Owner | Needed by |
| --- | --- | --- |
| Rename `captionedImage.asset` to avoid the `featuredImage.asset.asset` path? | Dev | Phase 2 model freeze |
| Should tag slugs lock after publish? | Dev | Phase 2 model freeze |
| How does a section change on a published article redirect, given no field stores the original section? | Dev | Phase 2 model freeze |
| Which publisher-owned GitHub account or organisation will hold the repo? | Publisher | Phase 1 |
| Does the publisher want audio, and in what form? | Publisher | Phase 8 |
| What does the publisher like about Punch? | Publisher | Phase 4 |
| Will he commit to 30 to 50 pre-launch stories, at what weekly rhythm? | Publisher | Phase 3 |
| Radio affiliation on his author page? | Publisher | Phase 9 |
| When several stories are marked featured, which leads? | Dev | Phase 10 |
| Search: Pagefind or Sanity query? | Dev | Phase 9 |
| Newsletter provider? | Dev | Phase 13 |
| Analytics provider, and is a consent banner needed? | Dev | Phase 14 |
| Who writes Privacy and Terms, and does a lawyer review them? | Publisher | Phase 9 |
