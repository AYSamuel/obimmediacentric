# Content model

The exact Sanity schema. This file supersedes section 5 of `docs/spec.md`, which describes the same
model in summary; where they differ, this file wins and the differences are listed at the end.

Last updated 17 December 2026. Written against Sanity Studio 7.x.

## Why this is specified to the field

Field names are the one decision in this project that becomes a migration. The publisher begins
writing in week one and accumulates articles throughout the build, so by the time anyone notices
that `photo` should have been `avatar`, there is an archive to migrate and a studio he has learned.

Everything else here can be changed later. Names cannot, cheaply.

## Conventions

- Document and object type names are camelCase singular: `article`, `captionedImage`.
- Field names are camelCase. No abbreviations: `publishedAt`, not `pubDate`.
- Required means `validation: (rule) => rule.required()`. Optional fields say so.
- Character limits are enforced with `rule.max()`, not left to discipline.
- Every reference is explicit about what it points at. No weak references.

---

## Document types

### article

| Field | Type | Required | Rules |
| --- | --- | --- | --- |
| `headline` | string | yes | max 120 |
| `slug` | slug | yes | source `headline`, unique, locked after first publish |
| `standfirst` | text | yes | max 200, 2 rows. Used in cards and as the meta description fallback |
| `body` | `blockContent` | yes | see block content below |
| `featuredImage` | `captionedImage` | yes | |
| `section` | reference → `section` | yes | |
| `tags` | array of reference → `tag` | no | max 6 |
| `author` | reference → `author` | yes | never a typed string |
| `audio` | `audioClip` | no | ships from day one even while unused |
| `publishedAt` | datetime | yes | initial value: now. Editable, so the pre-launch archive can be staggered |
| `updatedAt` | datetime | no | set by hand when a material correction is made |
| `correctionNote` | text | no | max 300. Rendered visibly on the article when present |
| `featured` | boolean | no | default false. Pins the story as homepage lead |
| `seoTitle` | string | no | max 60. Falls back to `headline` |
| `seoDescription` | text | no | max 155. Falls back to `standfirst` |

The 60 and 155 limits are the practical truncation points in search results, so the editor sees the
constraint while writing rather than discovering it afterwards.

### author

| Field | Type | Required | Rules |
| --- | --- | --- | --- |
| `name` | string | yes | |
| `slug` | slug | yes | source `name`, unique, locked after first publish |
| `photo` | `captionedImage` | no | warning if absent: author pages and Google News both want it |
| `role` | string | no | e.g. Editor-in-Chief, Correspondent |
| `bio` | text | no | max 400. Plain text, not block content. A bio is one paragraph |
| `email` | string | no | email validation |
| `socialLinks` | array of `socialLink` | no | |

### section

| Field | Type | Required | Rules |
| --- | --- | --- | --- |
| `title` | string | yes | |
| `slug` | slug | yes | unique, locked after first publish. This is the URL segment |
| `description` | text | no | max 200. Section page intro and meta description |
| `sortOrder` | number | yes | controls navigation order. Integer |
| `colorKey` | string | yes | list: `news`, `politics`, `business`, `sports`, `entertainment`, `features`, `opinion` |

`colorKey` maps to the `--section-*` tokens in `tokens.css`. The list is closed on purpose: a free
text colour field would let a new section arrive with no token behind it. Adding an eighth section
means adding a token and extending this list, which is the correct amount of friction.

### tag

| Field | Type | Required | Rules |
| --- | --- | --- | --- |
| `title` | string | yes | |
| `slug` | slug | yes | source `title`, unique, locked after first publish |

### page

For About, Contact, Privacy, Terms, Editorial Standards, Corrections.

| Field | Type | Required | Rules |
| --- | --- | --- | --- |
| `title` | string | yes | |
| `slug` | slug | yes | unique, locked after first publish |
| `body` | `blockContent` | yes | |
| `seoDescription` | text | no | max 155 |

### siteSettings

Singleton. Fixed document ID `siteSettings`.

| Field | Type | Required | Rules |
| --- | --- | --- | --- |
| `siteName` | string | yes | |
| `tagline` | string | no | max 90 |
| `description` | text | yes | max 155. Default meta description for the site |
| `defaultShareImage` | image | no | used when an article has no featured image |
| `contactEmail` | string | no | email validation |
| `socialLinks` | array of `socialLink` | no | |
| `footerText` | text | no | |
| `breakingBanner` | `breakingBanner` | no | |

---

## Object types

### captionedImage

| Field | Type | Required | Rules |
| --- | --- | --- | --- |
| `image` | image | yes | `options: { hotspot: true }` |
| `alt` | string | **yes** | enforced in the schema. Publishing is blocked without it |
| `caption` | string | no | |
| `credit` | string | no | defaults to the publication name at render time, not in the data |

The photo field is `image`, not `asset`, because Sanity's own image type already holds an `asset`
reference. Naming the field `asset` too would put a featured photo at `featuredImage.asset.asset`;
as `image` it reads `featuredImage.image.asset`.

Hotspot is on so the publisher controls cropping himself. Without it, every responsive crop is a
centre crop and heads get cut off.

### audioClip

| Field | Type | Required |
| --- | --- | --- |
| `file` | file | yes |
| `caption` | string | no |

Named `file` for the same reason the image object's field is `image`: Sanity's file type already
holds an `asset` reference, so the path reads `audio.file.asset`, not `audio.asset.asset`.

### socialLink

| Field | Type | Required | Rules |
| --- | --- | --- | --- |
| `platform` | string | yes | list: `whatsapp`, `x`, `facebook`, `instagram`, `youtube`, `tiktok`, `linkedin` |
| `url` | url | yes | |

Closed list so the frontend always has an icon for whatever is chosen.

### breakingBanner

| Field | Type | Required | Rules |
| --- | --- | --- | --- |
| `enabled` | boolean | yes | default false |
| `text` | string | no | max 120. Required when `enabled` is true |
| `link` | url | no | |

The publisher toggles this himself. That is the whole point of it living in settings rather than in
code.

### pullQuote

| Field | Type | Required |
| --- | --- | --- |
| `text` | text | yes |
| `attribution` | string | no |

### videoEmbed

| Field | Type | Required | Rules |
| --- | --- | --- | --- |
| `url` | url | yes | YouTube or the chosen stream host |
| `caption` | string | no | |

### socialEmbed

| Field | Type | Required | Rules |
| --- | --- | --- | --- |
| `url` | url | yes | X, Instagram or TikTok post URL |

---

## Block content

`blockContent` is an array containing:

| Member | Notes |
| --- | --- |
| `block` | styles: normal, h2, h3, blockquote. Lists: bullet, number. Marks: strong, em, link |
| `captionedImage` | inline image inside the body |
| `pullQuote` | |
| `videoEmbed` | |
| `socialEmbed` | |

**h1 is not available.** The article headline is the only h1 on the page, and letting an editor add
another breaks the document outline and the structured data.

**Link is a mark, not a block.** It applies to selected text inside a paragraph.

**Tables are deliberately excluded.** `docs/components.md` previously listed a table renderer; that
was a mismatch between two documents and this file resolves it. Sanity needs a plugin for tables,
the editing experience is poor, and a solo journalist publishing daily news almost never needs one.
If a story genuinely needs a table, it can be an image in the short term, and a table block can be
added in Phase 2 with a renderer to match.

Any block type that reaches the renderer without a matching component must throw in development
rather than render nothing in production. Silent omission is how a story goes out with a missing
quote.

---

## Slug locking

Spec rule 2 says slugs lock after first publish so shared links never die.

**The mechanism is a custom input, not a `readOnly` callback.** An earlier draft of this file
specified a `readOnly` callback. That cannot work: `readOnly` callbacks are synchronous and only see
the form value, so they cannot ask whether a published version exists, and in Sanity 7 the
`useEditState` hook that could is a private internal. Under content releases the `drafts.` prefix
test is not sufficient either.

`sanity/components/LockedSlugInput.tsx` resolves the published ID with `getPublishedId` (which
strips `drafts.` and `versions.<release>.` prefixes) and subscribes to
`useDocumentStore().pair.editState` for that ID, the same stream the studio's Published badge reads,
so the field locks the moment the document is published. When the form is editing a release version
it passes the release name too, so the stream is keyed like the form's own. (A first version ran
its own `client.listen`, which never fired in the deployed studio; found and replaced in S2.)
`useDocumentStore` is a beta API and Sanity's documented replacement for `useEditState`. The field
is locked until the store answers, and resets to locked whenever the document changes. On an error
it keeps its last answer (locked if there was none) and shows a note telling the publisher to
reload. Unpublishing a document unlocks its slug again, which is acceptable: its URL is already
dead at that point.

This is a Studio guard. A script with a write token can still change a slug; the frontend's
redirects are the backstop.

Slug uniqueness uses a custom `isUnique` (`sanity/lib/slug.ts`) that excludes every version of the
document being edited with `!sanity::versionOf(getPublishedId(_id))`, per Sanity's own example.
Uniqueness is per type, except that `section` and `page` share one namespace, because both sit at
the top level of the URL and a section called "about" would shadow the About page.

Every public slug locks after first publish: `article`, `author`, `section`, `page` and `tag`. Tags
are included because `/tag/<slug>/` is a public URL that gets shared and indexed like any other,
and a renamed tag would break its old URL with no redirect behind it.

To fix a typo in a published tag's slug:

- **Tag not yet on any published article:** unpublish it, correct the slug, and publish again. In
  Sanity 7, Unpublish appears only in the Published perspective: click the **Published** badge in the
  document header and the footer's Publish button becomes **Unpublish**. Click the **Draft** badge
  afterwards to return to the drafts perspective.
- **Tag already on published articles:** Content Lake refuses to unpublish or delete a document that
  published documents hold a strong reference to, and `article.tags` uses strong references. Create
  a new tag with the correct slug, swap it onto each article and republish them, then unpublish or
  delete the old tag. The misspelt tag URL stops resolving, which is acceptable for a typo.

Verified against the deployed studio and Sanity's documentation, December 2026.

---

## Article URLs and section changes

An article lives at `/<section>/<slug>/`. Article slugs are unique across the whole site, not per
section, so the slug alone identifies the article and the section segment is for readers and
search.

**No field records old paths.** The article route looks the article up by slug only, then compares
the section in the URL with the article's current section. If they match, it renders. If they do
not, it returns a 301 to the current URL. An article moved from Politics to Business therefore keeps
working at its old Politics URL, and a mistyped section in a shared link lands on the story too.
Nothing is asked of the publisher and nothing can drift out of sync.

The cost is that any section segment resolves, so the article page must always emit a canonical
URL built from the current section. A URL whose section segment names a hidden, deleted or
nonexistent section is handled the same way: it redirects to the article's current URL.

**Purging the old URL.** When the section changes, the old URL is still cached with the article page
on it. The publish webhook payload therefore carries both the section before and after the change
(see below), and the endpoint purges both article URLs and both section indexes.

## Dataset visibility

The project sits on a Growth Trial with no payment method on file, so it lapses to the Free plan
rather than converting to paid. The `production` dataset was created public and stays public, which
is the Free-plan state anyway, so nothing about the build changes when the trial ends. Private
datasets start on Growth at $15 per seat per month.

Verified December 2026: dataset public, no card on file.

Published articles are public by design, so that part is fine. Drafts are the issue: they live in
the same dataset, and the project ID is visible in the frontend's own API calls, so anyone who looks
can read unpublished work.

For routine daily news this is low stakes. For a story worth sitting on, it is not.

**Working within it.** Anything the publisher would not want read early gets drafted outside Sanity
and pasted in when it is ready to publish.

**Upgrade trigger.** The first time he does reporting he would not want seen in advance, move to
Growth for private datasets. Do not pay for it before then.

Decided December 2026. Revisit when the trigger above is met.

## Studio configuration

The schema is half the work. A studio a non-technical person can use is the other half.

**Singletons.** Register `siteSettings` in the `document.singletons` config registry. Sanity 7
provides this API directly: it removes the type's create template, hides it from the default
document lists, and adds a singleton badge. Do not use the older `newDocumentOptions` filter plus
structure-builder workaround; it is superseded and more code. Without this, the publisher can create
fifteen settings documents from the create menu and the site reads whichever it finds first.

**Structure.** Group the desk as: Articles (default list, newest first), Sections, Tags, Authors,
Pages, then Settings. Articles first because that is the only one touched daily.

**Previews.** Every type needs a `preview` block, or the editor sees a list of "Untitled". At
minimum:

- `article`: headline as title, section name and publish date as subtitle, featured image as media
- `author`: name as title, role as subtitle, photo as media
- `section`: title as title, sort order as subtitle
- `page`: title as title, slug as subtitle

**Orderings.** `article` needs an explicit ordering by `publishedAt` descending, set as the default.
Sanity's default ordering is by last edited, which is not how a newsroom thinks.

**Initial values.** `publishedAt` defaults to now. `featured` defaults to false. `breakingBanner.enabled`
defaults to false.

**Draft previews.** Wire the Presentation tool or a preview URL so the publisher can see a story on
the real layout before publishing. This is listed in the spec's build sequence as step 12 and needs
`SANITY_READ_TOKEN`.

---

## The publish webhook

Edge caching means a published story is invisible until the cache is purged, so this is not
optional.

- Trigger on create, update and delete for `article`, `section`, `page` and `siteSettings`
- POST to a site endpoint, signed with `SANITY_WEBHOOK_SECRET`
- Payload carries `_type` and `slug.current`, and for articles the section reference before and
  after the change: `"sectionBefore": before().section._ref, "sectionAfter": after().section._ref`.
  Webhook projections cannot dereference or run sub-queries, so the endpoint resolves the two IDs
  to section slugs itself. `before()` is null on create and `after()` is null on delete, so either
  value can be missing
- The endpoint purges the affected URL, the homepage, the section index, and the sitemaps. When the
  two sections differ it purges the old article URL and the old section index as well
- Reject unsigned requests. An open purge endpoint is a denial-of-service lever

---

## Deliberately not in the model

Comments, reader accounts, subscriptions, ad campaign records, newsletter subscriber lists. Each
belongs in a dedicated service rather than in the CMS, and each is deferred per the spec's scope.

View counts for the trending widget come from analytics, not from a counter field on `article`.
Writing a counter back into the CMS on every page view would be slow, expensive and would churn the
document history.

---

## Differences from spec.md section 5

| Change | Reason |
| --- | --- |
| `updatedAt` is manual, not automatic, and gains `correctionNote` | Sanity's `_updatedAt` changes on every trivial edit, so it cannot mean "corrected". The editorial policy requires visible correction notes, and this pairs with it |
| `section` gains `colorKey` | The section tag colour has to come from somewhere, and a closed list keeps it tied to the tokens |
| `author.bio` is plain text, not block content | A bio is one paragraph. Block content invites a formatted essay |
| Tables removed from block content | Resolves a mismatch with `components.md`. Plugin dependency and poor editing for something rarely needed |
| Field-level character limits added throughout | They were unspecified, so they would have been invented or omitted |
| The image object's `asset` field is named `image` | Avoids the `featuredImage.asset.asset` path, since Sanity's image type already holds an `asset` |
| The audio object's `asset` field is named `file` | Same reason: avoids `audio.asset.asset` |
| Tag slugs lock after first publish | Section 5 locks slugs generally; tags are public URLs and get the same rule |
| A section change redirects by slug lookup, with no stored previous paths | Article slugs are unique site-wide, so the slug alone finds the article. Decided in roadmap S1 |

## Open

- Whether `audio` is used at all, which the publisher has not confirmed. The field ships regardless.
- Whether a `liveBlog` type is wanted later. Not in v1; it would be a document type with an array of
  timestamped updates, not a variant of `article`.
