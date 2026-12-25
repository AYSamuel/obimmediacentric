# obimmediacentric

Online news site for Obimmediacentric.com. Nigerian general news, published daily.

## Status

The Sanity studio is live and the content model is frozen, so the publisher can write now. The
public site is not built yet. Backups of the dataset run twice a week.

Progress, stage by stage, lives in [`docs/roadmap.md`](docs/roadmap.md), the only tracker. The
build spec is [`docs/spec.md`](docs/spec.md).

## Stack

| Layer | Choice |
| --- | --- |
| Site | Astro, SSR mode |
| CMS | Sanity |
| Hosting | Cloudflare Workers |
| DNS, CDN, WAF | Cloudflare |
| Images | Sanity asset pipeline |
| Backups | Cloudflare R2, via GitHub Actions |

## Layout

```
docs/                 Spec, content model, components, design system, logo, roadmap,
                      publisher guide, backups
sanity/               The Sanity studio (schema, desk structure, launch seed data)
src/                  The Astro site: design tokens and logo so far
tools/backup/         Scripts the backup workflow runs
.github/workflows/    CI on pull requests, and the dataset backup
CLAUDE.md             Conventions for Claude Code sessions in this repo
```

## Running the studio

Needs Node 24 and pnpm 11. From `sanity/`:

```
pnpm install
pnpm exec sanity dev        # http://localhost:3333, signs in with your Sanity account
```

The checks CI runs on every pull request, from `sanity/`:

```
pnpm exec eslint .
pnpm exec tsc --noEmit
pnpm exec tsc -p ../tools/tsconfig.json
pnpm exec sanity schema validate --level error
pnpm exec sanity build --yes
```

Workflows are also linted with [actionlint](https://github.com/rhysd/actionlint).

Deploying the studio (`pnpm exec sanity deploy`) publishes it at obimmediacentric.sanity.studio.
Restoring a backup is covered in [`docs/backups.md`](docs/backups.md).

## Working on the repo

`main` is protected: every change goes through a pull request, and CI must pass before it merges.
Work follows the roadmap one stage at a time, one branch and one pull request per stage.

## Running costs

Roughly $20 a year for the domain. Cloudflare (including R2 for backups) and Sanity free tiers
cover the rest at this scale. A $0.01 Cloudflare budget alert flags any spend.
