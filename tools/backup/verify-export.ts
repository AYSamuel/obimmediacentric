// Checks that an extracted `sanity datasets export` is complete before it is uploaded.
//
// Usage: node tools/backup/verify-export.ts <extracted-export-dir> [--skip-live]
//
// The live comparison needs SANITY_AUTH_TOKEN (a Viewer token is enough). --skip-live is for a
// local dry run only; the scheduled job always compares against the live dataset, because an
// export can silently drop assets (the CLI skips any that answer 401, 403 or 404).

import {readFileSync, readdirSync, existsSync} from 'node:fs'
import {join} from 'node:path'

const PROJECT_ID = process.env.SANITY_PROJECT_ID ?? '8r4j3khr'
const DATASET = process.env.SANITY_DATASET ?? 'production'
// 2025-02-19 or later defaults to the published perspective, so `raw` is passed explicitly to
// count drafts and release versions, which the export includes.
const API_VERSION = '2025-02-19'
const ASSET_TYPES = ['sanity.imageAsset', 'sanity.fileAsset']

type Doc = {_id: string; _type: string}

function fail(message: string): never {
  console.error(`Export check failed: ${message}`)
  process.exit(1)
}

function readDocs(dir: string): Doc[] {
  const path = join(dir, 'data.ndjson')
  if (!existsSync(path)) fail(`${path} is missing`)
  const lines = readFileSync(path, 'utf8').split('\n').filter((line) => line.trim() !== '')
  return lines.map((line, index) => {
    try {
      const doc = JSON.parse(line) as Partial<Doc>
      if (typeof doc._id !== 'string' || typeof doc._type !== 'string') {
        fail(`line ${index + 1} of data.ndjson has no _id or _type`)
      }
      return doc as Doc
    } catch {
      fail(`line ${index + 1} of data.ndjson is not valid JSON`)
    }
  })
}

function countBinaries(dir: string): number {
  return ['images', 'files'].reduce((total, folder) => {
    const path = join(dir, folder)
    if (!existsSync(path)) fail(`${path} is missing`)
    return total + readdirSync(path).length
  }, 0)
}

async function liveCount(token: string, filter: string): Promise<number> {
  const query = `count(*[!(_id in path("_.**")) && ${filter}])`
  const url = new URL(`https://${PROJECT_ID}.api.sanity.io/v${API_VERSION}/data/query/${DATASET}`)
  url.searchParams.set('query', query)
  url.searchParams.set('perspective', 'raw')
  const response = await fetch(url, {headers: {Authorization: `Bearer ${token}`}})
  if (!response.ok) fail(`live count query returned HTTP ${response.status}`)
  const body = (await response.json()) as {result?: unknown}
  if (typeof body.result !== 'number') fail('live count query returned no number')
  return body.result
}

async function main(): Promise<void> {
  const [dir, flag] = process.argv.slice(2)
  if (!dir) fail('pass the extracted export directory')
  const skipLive = flag === '--skip-live'

  const docs = readDocs(dir)
  const contentDocs = docs.filter((doc) => !ASSET_TYPES.includes(doc._type))
  const binaries = countBinaries(dir)

  // Every launch dataset has Settings and sections (seeded in S2); an export without them is
  // broken however many lines it has.
  if (!docs.some((doc) => doc._id === 'siteSettings')) fail('siteSettings is missing')
  if (!docs.some((doc) => doc._type === 'section')) fail('no section documents')

  console.log(`Exported: ${contentDocs.length} documents, ${binaries} asset files`)

  // The real-data restore check (roadmap T1) triggers at 20 published articles with photos.
  const published = (doc: Doc): boolean =>
    !doc._id.startsWith('drafts.') && !doc._id.startsWith('versions.')
  const withPhoto = docs.filter((doc) => {
    if (doc._type !== 'article' || !published(doc)) return false
    const image = (doc as Doc & {featuredImage?: {asset?: unknown; _sanityAsset?: unknown}})
      .featuredImage
    return Boolean(image?.asset ?? image?._sanityAsset)
  }).length
  console.log(`Published articles with photos: ${withPhoto}`)
  if (withPhoto >= 20) {
    console.log('::notice::20 published articles with photos reached: run roadmap T1')
  }

  if (skipLive) {
    console.log('Live comparison skipped (--skip-live)')
    return
  }

  const token = process.env.SANITY_AUTH_TOKEN
  if (!token) fail('SANITY_AUTH_TOKEN is not set')

  const assetFilter = `_type in ${JSON.stringify(ASSET_TYPES)}`
  const [liveDocs, liveAssets] = await Promise.all([
    liveCount(token, `!(${assetFilter})`),
    liveCount(token, assetFilter),
  ])
  console.log(`Live:     ${liveDocs} documents, ${liveAssets} assets`)

  // An edit between the export and this count can cause a mismatch; rerunning the job settles it.
  if (contentDocs.length !== liveDocs) {
    fail(`export has ${contentDocs.length} documents, the dataset has ${liveDocs}`)
  }
  if (binaries !== liveAssets) {
    fail(`export has ${binaries} asset files, the dataset has ${liveAssets} assets`)
  }
  console.log('Export is complete')
}

await main()
