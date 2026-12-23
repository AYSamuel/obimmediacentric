# Sanity Clean Content Studio

Congratulations, you have now installed the Sanity Content Studio, an open-source real-time content editing environment connected to the Sanity backend.

Now you can do the following things:

- [Read “getting started” in the docs](https://www.sanity.io/docs/introduction/getting-started?utm_source=readme)
- [Join the Sanity community](https://www.sanity.io/community/join?utm_source=readme)
- [Extend and build plugins](https://www.sanity.io/docs/content-studio/extending?utm_source=readme)

## Seeding a fresh dataset

`seed/launch.ndjson` holds the seven launch sections and the Settings document. To recreate them in
an empty or rebuilt dataset, run from this folder:

```
pnpm exec sanity datasets import seed/launch.ndjson --dataset production --missing
```

`--missing` skips any document that already exists, so a rerun never overwrites the publisher's
edits. Never use `--replace` here: it would reset section titles, colours, sort order and Settings
to the seed values.
