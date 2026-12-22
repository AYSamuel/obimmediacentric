# obimmediacentric

Online news site for Obimmediacentric.com. Nigerian general news, published daily.

## Status

Pre-build. The spec is written, no application code exists yet.

Start here: [`docs/spec.md`](docs/spec.md).

## Stack

| Layer | Choice |
| --- | --- |
| Site | Astro, SSR mode |
| CMS | Sanity |
| Hosting | Cloudflare Workers |
| DNS, CDN, WAF | Cloudflare |
| Images | Sanity asset pipeline |

## Layout

```
docs/spec.md    The build spec. Content model, routes, build sequence, acceptance criteria.
CLAUDE.md       Conventions for Claude Code sessions in this repo.
```

Application code lands at the repo root once the build starts, with the Sanity studio in its own
directory.

## Next steps

1. Register the domain and set up accounts (spec section 13, step 1)
2. Stand up Sanity and the content model so writing can begin (step 2)
3. Design tokens, once the logo and design direction land (step 3)

## Running costs

Roughly $20 a year for the domain. Cloudflare and Sanity free tiers cover the rest at this scale.
