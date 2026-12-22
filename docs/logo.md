# Logo

Wordmark only. No symbol. Last updated 11 December 2026.

## The mark

**Obim**mediacentric, set in Newsreader, with the first four letters at weight 800 in petrol and the
remainder at weight 400 in ink. Tracking −0.012em.

The full name always appears whole and unbroken. There is no shortened form, no stacked variant and
no abbreviation. The weight and colour break is what gives a sixteen-letter name a place for the eye
to land, without hiding any of it.

The break falls at **Obim | mediacentric**. Two alternatives were tested and rejected: breaking at
`Obi | mmediacentric` leaves a stranded double m that reads as a typo, and a three-part break across
`Obim | media | centric` is too busy to read at a glance.

## Files

| File | Use |
| --- | --- |
| `wordmark-light-bg.svg` | Primary. Petrol and ink, for light backgrounds |
| `wordmark-dark-bg.svg` | Light petrol and off-white, for dark backgrounds |
| `wordmark-mono.svg` | Single colour via `currentColor`. Inline it rather than using `<img>`, or the colour will not inherit. For print, stamps, embroidery, fax-grade reproduction |
| `favicon.svg` | The O on a petrol ground, for browser tabs and app icons |
| `out/*.png` | Raster exports for anything that cannot take SVG |

All SVGs are outlined paths, not live text. A logo must never depend on a webfont loading, and must
never flash a fallback serif on a slow connection.

The viewBox is tight to the ink. The name contains no descenders, so the font's metric box would
otherwise carry a band of dead space underneath and make the mark hard to align.

Aspect ratio is 10.78:1. Set width and let height follow; never set both.

## Minimum sizes

Tested, not guessed.

| Context | Size |
| --- | --- |
| Absolute minimum width | 140px. Below this `mediacentric` turns to mush |
| Phone header (360px wide) | 196px wide, which is a 17px cap height. 19px is tight, 22px overflows |
| Desktop header | 240 to 280px wide |
| Favicon | Works down to 16px |

The 360px phone header was the real constraint on keeping the full name, and it passes with room for
a menu and a search icon either side.

## Clear space

Keep clear space on all sides equal to the height of the capital O. Nothing sits inside that,
including section labels, rules and photography.

## Colour

| | Bold | Light |
| --- | --- | --- |
| Light background | `--b-600` `#1F5464` | `--n-900` `#1C1917` |
| Dark background | `--b-300` `#7FB0BD` | `--n-100` `#F3F1EE` |
| One colour | ink or petrol throughout | same |

These are the design tokens, not independent values. If the brand hue changes, the logo changes with
it, through `tokens.css`.

## Never

- Retype the wordmark in a live font. Use the files.
- Break, stack, hyphenate or abbreviate the name.
- Change the weight relationship or the break point.
- Stretch, condense, rotate, outline, add a shadow or place it on a busy photograph.
- Put the logo inside a coloured pill or box other than the supplied favicon.
- Use the light-background version on dark, or the reverse.

## Embedded metadata

Every asset here must ship clean. File pipelines and image tooling inject provenance and editor
metadata into SVG and PNG output, and on a favicon it ran to nine times the weight of the artwork
itself, on a file requested on every page load.

After regenerating or moving any asset, run:

    python tools/strip-asset-metadata.py src/assets/logo

It removes `<metadata>` blocks from SVG and every non-essential chunk from PNG, and prints what it
removed. Check the output before committing: an asset that grew between generation and commit
picked something up in transit.

## Regenerating

`tools/build-logo.py` rebuilds every SVG from the Newsreader source. It needs `fonttools`, `brotli`
and the `@fontsource/newsreader` package. Change the tracking, weights or colours there rather than
editing path data by hand.

## Still open

Whether the name parses as Obim + media + centric, with Obim carrying its Igbo meaning. The visual
answer does not depend on it, since the Obim break tested best on its own merits, but the
publisher's own reading is worth confirming before this goes on a business card.
