// Keeps the backup bucket inside Cloudflare R2's free tier and to one scheduled copy a week.
//
// Usage:
//   node tools/backup/check-budget.ts plan <list.json> <event-name>
//     Reads `aws s3api list-objects-v2` output, prints the bucket total, and writes `skip=true`
//     to $GITHUB_OUTPUT when a scheduled run finds a copy younger than six days (the Wednesday
//     run is a fallback for a dropped Sunday run, not a second copy).
//   node tools/backup/check-budget.ts fits <bucket-bytes> <new-file-bytes>
//     Fails when the upload would take the bucket past the cap.
//   node tools/backup/check-budget.ts zone <bucket-bytes> <new-file-bytes>
//     Run after a successful upload. Fails the job when the bucket is in the warning zone (7 GB
//     and up), so every run from there shows red and emails, while copies keep landing. The cap
//     becomes a decision made weeks ahead, never a silent stop when the archive is biggest.
//
// Why 9 GB: the free tier is 10 GB-month of storage. Staying under 9 GB at every moment keeps the
// monthly average under 10 GB with room for rounding. Objects are locked for 90 days, so space
// cannot be freed early; at the cap, backups stop (and fail loudly) instead of costing money.

import {readFileSync, appendFileSync} from 'node:fs'

const CAP_BYTES = 9_000_000_000
const WARN_BYTES = 7_000_000_000
const SKIP_IF_NEWER_THAN_MS = 6 * 24 * 60 * 60 * 1000

type Listing = {Contents?: {Key: string; Size: number; LastModified: string}[]}

function fail(message: string): never {
  console.error(`Budget check failed: ${message}`)
  process.exit(1)
}

function gb(bytes: number): string {
  return `${(bytes / 1_000_000_000).toFixed(2)} GB`
}

function plan(listPath: string, event: string): void {
  // An empty bucket makes the CLI print nothing at all.
  const raw = readFileSync(listPath, 'utf8').trim()
  const objects = raw === '' ? [] : ((JSON.parse(raw) as Listing).Contents ?? [])
  const total = objects.reduce((sum, object) => sum + object.Size, 0)
  const newest = Math.max(0, ...objects.map((object) => Date.parse(object.LastModified)))
  console.log(`Bucket: ${objects.length} copies, ${gb(total)} of the ${gb(CAP_BYTES)} cap`)

  const output = process.env.GITHUB_OUTPUT
  if (!output) fail('GITHUB_OUTPUT is not set')
  appendFileSync(output, `bytes=${total}\n`)

  if (event === 'schedule' && Date.now() - newest < SKIP_IF_NEWER_THAN_MS) {
    console.log('A copy from the last six days exists; this scheduled run is not needed')
    appendFileSync(output, 'skip=true\n')
  }
}

function fits(bucketBytes: number, newBytes: number): void {
  if (!Number.isFinite(bucketBytes) || !Number.isFinite(newBytes)) fail('sizes must be numbers')
  const after = bucketBytes + newBytes
  if (after > CAP_BYTES) {
    fail(
      `uploading ${gb(newBytes)} would take the bucket to ${gb(after)}, past the ${gb(CAP_BYTES)} ` +
        'free-tier cap. Nothing was uploaded. Old copies expire on their own after 90 days; see ' +
        'docs/backups.md, "Staying free".',
    )
  }
  console.log(`Upload fits: bucket will hold ${gb(after)}`)
}

function zone(bucketBytes: number, newBytes: number): void {
  if (!Number.isFinite(bucketBytes) || !Number.isFinite(newBytes)) fail('sizes must be numbers')
  const after = bucketBytes + newBytes
  if (after >= WARN_BYTES) {
    fail(
      `this copy was stored, but the bucket now holds ${gb(after)}: past the ${gb(WARN_BYTES)} ` +
        `warning line, with uploads refused from ${gb(CAP_BYTES)}. Decide now how backups stay ` +
        'free; see docs/backups.md, "Staying free". This run fails on purpose until then.',
    )
  }
}

const [command, first, second] = process.argv.slice(2)
if (command === 'plan' && first && second) plan(first, second)
else if (command === 'fits' && first && second) fits(Number(first), Number(second))
else if (command === 'zone' && first && second) zone(Number(first), Number(second))
else fail('usage: plan <list.json> <event> | fits|zone <bucket-bytes> <new-file-bytes>')
