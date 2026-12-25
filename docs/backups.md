# Dataset backups

The Sanity `production` dataset is exported once a week and stored outside Sanity, so a deleted
story, a bad import or a lost Sanity account can be recovered. Decided and built in S4; the restore
is rehearsed in S43.

## What runs

`.github/workflows/dataset-backup.yml`, on GitHub Actions:

| When | Why |
| --- | --- |
| Sundays, 02:30 UTC (03:30 in Lagos) | The weekly copy |
| Wednesdays, same time | Fallback only: uploads when no copy from the last six days exists. GitHub schedules are best-effort and can drop a run |
| A merge to `main` that changes the workflow or `tools/backup/` | A change to the backup is proven by a real backup |
| By hand, from the Actions tab ("Run workflow") | Before a risky change, such as a schema migration |

Each run:

1. Checks the bucket: skips a scheduled run that is not needed, and notes how full the bucket is
   (`tools/backup/check-budget.ts`)
2. Exports the whole dataset with `sanity datasets export`: published documents, drafts, release
   versions, and every image and file
3. Checks the archive opens, every document line is valid JSON, Settings and sections are present,
   and the document and asset counts match the live dataset (`tools/backup/verify-export.ts`). The
   CLI quietly skips assets it cannot download, which is the failure this catches. If an edit lands
   between the export and the count the check fails; rerunning the job settles it
4. Refuses to upload if the file would take the bucket past the free-tier cap (see "Staying free"),
   otherwise uploads it to R2 as `production-<UTC date and time>.tar.gz`, then reads the stored
   size back and fails if it differs
5. Fails on purpose, after storing the copy, when the bucket holds 7 GB or more (see "Staying
   free")

A failed run emails whoever last edited the schedule line in the workflow.

## Where it lives and for how long

| Thing | Value |
| --- | --- |
| Storage | Cloudflare R2, private bucket `obim-sanity-backups` |
| Account | The developer's Cloudflare account until the publisher's exists (P1); recreated there in P2 |
| Retention | 90 days, enforced by a bucket lifecycle rule: about 13 weekly copies, plus any run by hand |
| Lock | 90-day bucket lock: no backup can be deleted or overwritten early, by a leaked key or from the dashboard. The lock wins over the lifecycle rule, so each copy is deleted at 90 days, not before. Remove the lock rule before emptying the bucket (P2) |
| Encryption | At rest, by R2 (always on) |

The repository is public, so GitHub artifacts on it were ruled out: anyone with a GitHub account can
download them, and an export contains drafts.

## Staying free

The project must not pay for backups. R2's free tier is 10 GB-month of Standard storage, 1 million
writes and 10 million reads a month; past that, usage is billed. A backup run makes a handful of
requests, so requests are never the risk. Storage is.

Every export contains every image, so the bucket holds roughly 13 times the size of the image
library. The job refuses any upload that would take the bucket past **9 GB**, which keeps the monthly
average under the 10 GB free line. At the cap, backups stop and the run fails loudly; nothing is
charged. Because copies are locked for 90 days, space frees up only as old copies expire.

Hitting the cap is never a surprise. From **7 GB** every run still stores its copy and then fails on
purpose, so each weekly run shows red and emails, with weeks of headroom left to decide. The run log
also prints "Bucket: N copies, X GB of the 9.00 GB cap" every time.

Backstop: a Cloudflare budget alert at $0.01 emails if the account is ever billed for anything.
Cloudflare's alerts only inform, never cap, and fire the day after the spend, so this catches a
mistake; it does not prevent one.

The cap is reached when the image library is around 650 MB, and the warning zone when it is around
500 MB. T1 in the roadmap measures the real growth rate once articles carry photos. The options then,
in order of preference: back up each image once instead of in every copy (the fix that scales),
keep fewer weeks, or accept a small bill. That is a decision for then, logged in the roadmap.

The free tier belongs to the whole Cloudflare account. Nothing else on the account uses R2 today;
anything that does later shares the same 10 GB.

## Secrets

All four live in the `backups` GitHub environment, which only `main` can read. None is in the repo.

| Secret | What it is | Where it is made | Rights |
| --- | --- | --- | --- |
| `SANITY_BACKUP_TOKEN` | Sanity API token labelled "GitHub dataset backup" | sanity.io/manage, project, API, Tokens | Viewer (reads drafts, writes nothing) |
| `R2_ACCESS_KEY_ID` | R2 API token access key | Cloudflare, R2, Manage API tokens | Object Read and Write, this bucket only |
| `R2_SECRET_ACCESS_KEY` | R2 API token secret | Same | Same |
| `R2_ACCOUNT_ID` | Cloudflare account ID, used to build the R2 endpoint | Cloudflare, R2 overview | Not a credential, kept with the others for tidiness |

A leaked token gets rotated: revoke it where it was made, create a new one, replace the secret.

## Known limits

- **Quiet repositories stop their schedules.** GitHub disables scheduled workflows in a public
  repository after 60 days with no activity. During the build there is constant activity; after
  launch there may not be. S41 adds an alert when the newest backup is more than 8 days old, which
  catches this and any other silent stop.
- **Large photo libraries fill the free tier.** See "Staying free".
- **Wrangler misreports deletes on locked objects.** `wrangler r2 object delete` prints "Delete
  complete" while the lock keeps the object; it was still downloadable afterwards (tested 25 Dec
  2026). The dashboard's bucket size and object count also lag by minutes. Check an object by
  downloading it, not from those messages.
- **The export is not a restore.** Until S43 has imported one into a scratch dataset, these files
  are believed good, not known good.

## Restoring

Rehearsed on 25 Dec 2026 with `production-2026-12-25T0735Z.tar.gz` (8 documents, no images). The
full drill with real photos is T1; S43 rehearses it again before launch. From `sanity/`:

1. Download the export. Dashboard: R2, `obim-sanity-backups`, the newest file. Or
   `pnpm dlx wrangler r2 object get obim-sanity-backups/<file> --remote --file <file>`
2. Import into a new, empty dataset, never straight over `production`. The free plan allows two
   datasets, so there is room for exactly one restore at a time:
   `pnpm exec sanity datasets create restore-test --visibility public`, then
   `pnpm exec sanity datasets import <file> restore-test`
3. Open the local studio against it: `SANITY_STUDIO_DATASET=restore-test pnpm exec sanity dev`.
   Only local dev reads this variable; builds and deploys always use `production`
4. Check the content, then decide whether to switch to it or copy documents back
5. Delete the copy when done: `pnpm exec sanity datasets delete restore-test --force`

What the rehearsal showed: the import reported 8 documents; every document matched production
field for field (revision and timestamps aside); the studio's requests went to
`/data/query/restore-test` and listed all seven sections and Settings; the dataset was then
deleted and production was left with its 8 documents.
