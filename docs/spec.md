# Obimmediacentric.com Build Spec

Status: draft for build. Last updated 9 December 2026.

---

## 1. What this is

Obimmediacentric.com is a Nigerian general news site, published daily, run initially by a single
journalist with a radio background. The site is his platform and the intended foundation of a
publication that grows beyond him.

Positioning in one line: news you can rely on, told by someone you can hear.

The honest competitive reality shapes every decision below. A one-person site cannot beat Punch,
Premium Times or Channels on speed or volume, and a general news site that only rewrites what is
already published will not rank. The differentiator available here is that the publisher is a
broadcaster: he can carry audio that print-first competitors do not have, and he is trained to file
fast and get interviews. The product is built so that advantage is cheap to use and never blocks
publishing when he does not use it.

## 2. The two people this is built for

**The publisher.** Non-technical. Writes on a laptop, comfortable in a browser editor the way he is
comfortable with a social post. Publishes daily. Takes his own photographs. He must be able to
write, illustrate, publish, correct and promote a story with no developer involved, ever. Anything
that requires a developer in the normal weekly loop is a design failure.

**The reader.** On a phone, on Nigerian mobile data, arriving from WhatsApp, Facebook or Google
rather than the homepage. Pages must be fast and light, and must look right when pasted into a
WhatsApp chat.

## 3. Scope

### In v1

- Article publishing with rich text, images, and optional audio
- Sections, tags and author pages
- Homepage with editor-controlled lead story
- Breaking-news banner the publisher toggles himself
- Site search
- SEO: structured data, sitemaps, news sitemap, RSS, social previews
- Newsletter signup wired to an external provider
- Ad slots, rendering house placeholders until a network is approved
- Static pages: About, Contact, Privacy, Terms, Editorial Standards, Corrections
- Dark mode
- Draft preview so the publisher can see a story before it is live

### Explicitly deferred

Comments, reader accounts, paywall or membership, native apps, live blog, polls, newsletters sent
from the site itself, multi-language editions, and any advertising sales tooling. Each can be added
later. None is needed to launch, and each adds a thing the publisher would have to maintain.

The deferral principle: features are cheap to add later, the content model is not. Get section 5
right and everything else can wait.

## 4. Stack and architecture

| Layer | Choice | Why |
| --- | --- | --- |
| Site framework | Astro, SSR mode | Content-site strengths, minimal client JS, fast on poor networks |
| CMS | Sanity | Free tier covers this scale, editor a non-technical person can use, image CDN with transforms included |
| Hosting | Cloudflare Workers via Cloudflare Pages | Free tier, edge presence, no build ceiling |
| DNS, CDN, WAF | Cloudflare | Free tier |
| Images | Sanity asset pipeline | Format conversion, responsive sizes and cropping come free, which removes the largest chunk of custom work |
| Search | Pagefind or Sanity query | Decide at build time against archive size |
| Newsletter | External provider, embed only | Not the site's job |

**Why SSR rather than static.** Daily publishing plus corrections makes a rebuild-per-publish model
wrong: it puts every story a minute or two behind, which directly contradicts the site's promise of
speed, and it burns build quota. SSR on Cloudflare Workers with edge caching makes publishing
instant and removes the build ceiling. Pages are cached at the edge with a short TTL and purged on
publish.

**Cost.** Domain roughly $20 a year. Cloudflare and Sanity free tiers. Confirm current Sanity free
plan limits against sanity.io before relying on them; third-party summaries from mid-2026 reported
20 seats, 10,000 documents and 100GB of assets and bandwidth, which is far beyond this site's needs.

## 5. Content model

This is the section to get right. Changing it after the publisher has fifty articles in Sanity means
a migration.

### article

| Field | Type | Notes |
| --- | --- | --- |
| headline | string | Required |
| slug | slug | Generated from headline, editable, locked after first publish |
| standfirst | text | One-sentence summary, used in cards and meta description fallback |
| body | portable text | Paragraphs, subheadings, inline images, pull quotes, embeds, lists |
| featuredImage | image object | See below. Required |
| section | reference to section | Required |
| tags | array of references to tag | Optional |
| author | reference to author | Required. Never a typed name |
| audio | file plus caption | Optional. Present from day one even if unused |
| publishedAt | datetime | Editable, separate from creation date |
| updatedAt | datetime | Set automatically on edit after publish |
| featured | boolean | Pins the story as homepage lead |
| seoTitle | string | Defaults from headline |
| seoDescription | text | Defaults from standfirst |

### image object (reusable)

| Field | Type | Notes |
| --- | --- | --- |
| asset | image | |
| alt | string | **Required.** Publishing is blocked without it |
| caption | string | Optional |
| credit | string | Optional, defaults to the publication name |

### author

Name, slug, photo, short bio, role or title, email, social links. One document per writer. The site
is single-author today and multi-author by design.

### section

Title, slug, description, sort order. Sections are content, not code: the publisher adds, renames
and reorders them without a deploy.

### tag

Title, slug.

### siteSettings (singleton)

Site name, logo, social links, footer text, default share image, and the breaking-news banner as a
group: text, link, and an on/off toggle. The banner lives here so the publisher controls it himself.

### page

Title, slug, body. For About, Contact, Privacy, Terms, Editorial Standards and Corrections.

### Rules that bite later

1. **Author is a reference, never a string.** Retrofitting author pages onto typed names after an
   archive exists is a migration.
2. **Slugs lock after publish.** A shared link must never die. Changing a headline must not change
   the URL.
3. **Alt text is required.** Enforced in the schema, not in a style guide.
4. **publishedAt is editable.** This is what lets the pre-launch archive roll out over weeks instead
   of landing all on launch day.
5. **The audio field ships now.** An unused field costs nothing; adding one later means touching
   every article.

## 6. Site map

| Route | Page |
| --- | --- |
| `/` | Homepage |
| `/<section>/` | Section index |
| `/<section>/<slug>/` | Article |
| `/tag/<slug>/` | Tag index |
| `/author/<slug>/` | Author profile and their stories |
| `/search/` | Search |
| `/about/`, `/contact/`, `/privacy/`, `/terms/`, `/editorial-standards/`, `/corrections/` | Static pages |
| `/rss.xml`, `/sitemap.xml`, `/news-sitemap.xml` | Feeds and sitemaps |

Article URLs carry the section for readability and SEO. Section changes on a published article keep
the original URL and redirect.

### Sections at launch

News, Politics, Business, Sports, Entertainment, Features and Interviews, Opinion. All seven exist
in the CMS from day one, governed by the visibility rule in section 7.

## 7. Section visibility

A section exists in the CMS but only appears publicly once it carries enough published stories.

- **Threshold:** three published articles. Configurable in one place.
- **Scope:** the rule governs the navigation, the homepage section blocks and the footer directory
  together. A section never appears in one and not another.
- **Empty section URL:** returns 404 rather than a thin empty page.
- **Sitemap:** empty sections are excluded until they fill.
- **Evaluation:** per request, which is one of the reasons the site is SSR rather than static.
- **Caching:** section visibility is part of the edge-cached payload and must be purged on publish.

## 8. Publishing workflow

What the publisher does, with no developer involved:

1. Opens the Sanity Studio in a browser and signs in.
2. Creates an article, types the headline and body, drags in photographs.
3. Fills alt text, caption and credit. The schema will not let him publish without alt text.
4. Picks a section, adds tags, confirms the author.
5. Optionally attaches an audio segment.
6. Previews the draft on the real site layout.
7. Publishes, or sets publishedAt to schedule it.
8. The story is live within seconds, and the homepage, section pages, feeds and sitemaps update
   themselves.
9. Corrections are edits. The updated timestamp appears automatically; material corrections carry a
   visible note per the Corrections policy.

## 9. SEO and distribution

- `NewsArticle` structured data on every article: headline, image, author, publisher, dates
- Standard sitemap plus a Google News sitemap covering the last 48 hours
- RSS for the site and per section
- Open Graph and Twitter Card tags so WhatsApp and Facebook shares render with headline and image
- Canonical URLs, and redirects whenever a URL changes
- `robots.txt` and `ads.txt` (the latter once an ad partner exists)
- Submission to Google Search Console, Bing Webmaster Tools and Google Publisher Center after launch

## 10. Design direction

Stage 1 of the bootstrap process, design tokens, is the first build task and is currently blocked on
two inputs: the logo, which the publisher has designed and will send, and a clearer read on what he
likes about Punch.

Known so far: Punch is the named reference. Treat that with care. Punch is dense, cluttered and
heavy with advertising, and a layout built to hold a newsroom of forty will look empty when filled by
one person. The brief is to take what he actually values, which is most likely the familiar stacked
headline treatment and clear section blocks, without inheriting the density.

Non-negotiable regardless of direction:

- Mobile first, designed against a mid-range Android on 4G
- Every value a named token. No raw hex or pixel values anywhere
- Touch targets 44px minimum, 48px preferred
- Dark mode defined in tokens from the start, not retrofitted
- Contrast meeting WCAG AA
- Layouts that look right with three stories in a section, not only with thirty

## 11. Performance, hosting and security

**Targets.** Largest Contentful Paint under 2.5s on a mid-range Android over 4G. Cumulative Layout
Shift under 0.1. Interaction to Next Paint under 200ms. Homepage total weight under 1MB.

**Caching.** Edge cache with short TTL, purged by webhook when content is published or updated.

**Security.** Cloudflare WAF and rate limiting. Two-factor authentication on Sanity, Cloudflare, the
registrar and GitHub. No secrets in the repo: local values in untracked `.env`, deployed values in
the Cloudflare secret store. Any exposed secret is rotated, not merely deleted.

**Backups.** Sanity holds content with its own history. Export the dataset on a schedule and keep
the export off-platform. Test a restore before launch, not after.

**Ownership.** Domain, Cloudflare, Sanity, GitHub and all analytics accounts are registered to the
publisher's own email with recovery configured, not to the developer's personal accounts.

## 12. Pre-launch content

The site launches with no archive, which is the main threat to it being taken seriously by readers
or by Google.

Target: 30 to 50 published stories at launch.

Approach: stand Sanity up in week one, well before the frontend exists. The publisher begins writing
immediately and keeps writing throughout the build. By launch there is a real site rather than a
shell, and he has had six weeks of practice on the system he will use daily. Use `publishedAt` to
stagger the archive across the weeks before and after launch rather than publishing it all at once.

This also de-risks the whole project: if he does not sustain writing during the build, that is far
better to discover in week two than after launch.

## 13. Build sequence

| # | Step | Done when |
| --- | --- | --- |
| 1 | Domain, Cloudflare DNS, accounts, 2FA | All accounts owned by the publisher, recovery set, inventory recorded |
| 2 | Sanity project, content model, Studio deployed | The publisher can log in and create a real article unaided |
| 3 | Design tokens, typography, colour, spacing, dark mode | Nothing in the codebase holds a raw colour or pixel value |
| 4 | Astro project, SSR on Cloudflare, Sanity client | A hardcoded test article renders at its real URL |
| 5 | Sitewide shell: header, nav, mobile menu, footer, 404 | Renders on every template, sticky header works on a phone |
| 6 | Article template with every body block type | A test article using every block renders correctly on phone and desktop |
| 7 | Section, tag, author and search pages | All generated from one design, no per-section code |
| 8 | Homepage with editor-controlled lead | The publisher changes the lead story from the Studio without help |
| 9 | Section visibility rule | A section with two articles is invisible everywhere; the third makes it appear |
| 10 | Image pipeline | A 4MB photograph serves under 150KB on a phone, correctly cropped |
| 11 | SEO layer: schema, sitemaps, feeds, OG tags | Validates in Google Rich Results, WhatsApp preview renders correctly |
| 12 | Breaking banner, draft preview, newsletter signup, ad slots | Publisher toggles the banner and previews a draft unaided |
| 13 | Performance and caching pass | Targets in section 11 met on a real device |
| 14 | Security, backups, restore drill | A restore from export succeeds |
| 15 | Launch | Live, sitemaps submitted, monitoring armed |

## 14. Open decisions

| Question | Who answers | Blocks |
| --- | --- | --- |
| Does the publisher want audio, and in what form? | Publisher | Nothing. Field ships regardless |
| What specifically does he like about Punch? | Publisher | Step 3 |
| Logo files | Publisher | Step 3 |
| Will he commit to 30 to 50 pre-launch stories? | Publisher | Launch date, not the build |
| Newsletter provider | Developer | Step 12 |
| Search: Pagefind or Sanity query | Developer | Step 7 |
| Does he want his radio affiliation on his author page? | Publisher | Step 7 |
