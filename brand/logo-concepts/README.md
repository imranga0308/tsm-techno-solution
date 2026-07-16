# TSM Techno — Logo Concepts (Round 1)

Three directions for TSM Techno Solution, an industrial coding & marking company
(consumables, spares, breakdown service and AMC for CIJ/TIJ/TTO/laser printers).
Positioning: **keep the line coding** — uptime, fast local service.
Open `preview.html` for the full light/dark stress-test sheet (favicon sizes,
circular avatar crop, van-door and quotation-header mockups).

All marks are designed **one-colour first**: solid geometry, no gradients, no
strokes thinner than ~1/20 of mark height. Competitors (Videojet, Domino,
Markem-Imaje, Control Print) own red/blue/orange wordmarks; we take the
amber + graphite space.

---

## Concept A — Droplet in Flight *(lead direction)*

A CIJ printer forms characters by electrostatically deflecting ink droplets in
flight. The mark is that physics, distilled: three dots on a baseline, the
fourth deflected upward along the trajectory — motion, precision, ink.

**Construction.** Dot diameter `d`; centre-to-centre spacing `2d` (gap = `d`);
deflected dot raised `1.4d` above the baseline row and enlarged to `1.2d`
diameter for optical emphasis. In the symbol master (200-unit box): `d = 24`,
base dots r12 at x 27/75/123, deflected dot r14 at (171, 84) — raised 34 units
(1.42d). Everything stays inside the inscribed r=100 circle with ≥12% margin,
so circular avatar crops are safe. In lockups the dot row hangs from the
wordmark baseline (`d = 20`, bottoms flush with baseline).

**Colour.** Base dots + TSM in graphite, descriptor in navy, deflected dot in
signal amber. Mono: all dots one colour — the deflected dot's larger size keeps
the emphasis without colour.

## Concept B — Dot-Matrix Monogram

The letter "T" built on a 5×7 dot grid — exactly how a batch/expiry code looks
when their machines print it on a bottle or carton. Round dots and generous
margins keep it industrial, not retro-videogame.

**Construction.** 5×7 matrix, pitch `p`, dot diameter `0.7p` (70% dot / 30%
gap) so it fuses into a solid letter at distance and reveals dots up close.
Symbol master: pitch 20, dot 14, grid centred in the 200-unit box (11 dots
total: 5-dot bar + 6-dot stem). Lockup versions use pitch 11/dot 8 (horizontal)
and pitch 12/dot 8 (stacked), matrix bottom flush with the wordmark baseline.
Max dot distance from centre ≈ 79 units — safe in circular crops.

**Colour.** One strategic dot — the last dot of the stem, "the last drop
printed" — in amber; everything else graphite/navy.

## Concept C — Uptime Mark

Pure wordmark system. The final stroke of the M drops through the baseline and
turns into an unbroken horizontal rule that runs beneath the descriptor: the
production line that never stops.

**Construction.** TSM in Archivo Black; descriptor on the same baseline to the
right (horizontal lockup). Connector bar = M stem width (18 units at 104pt TSM,
≈0.17em); rule height 14 units (≈1/8 cap height); the rule's right edge aligns
exactly with the descriptor's right edge. Wordmark width is locked with
`textLength`, which is what guarantees the connector meets the M in every
rendering environment. Favicon symbol = geometric T (26-unit stroke = cap/4)
with a short 14-unit underline, built from rects so it never depends on fonts.

**Colour.** TSM graphite, descriptor navy, connector + rule in amber. Mono: the
whole mark in one colour, the story survives.

---

## Colour tokens

| Token        | Hex       | Use                                    |
|--------------|-----------|----------------------------------------|
| Graphite     | `#1E2328` | Primary ink; dark backgrounds          |
| Deep Navy    | `#0F2438` | Descriptor / secondary text            |
| Signal Amber | `#F5A800` | Primary accent (deflected dot, rule)   |
| Process Cyan | `#00A3E0` | Alternate accent (reserved, unused in R1) |
| White        | `#FFFFFF` | Light backgrounds; reversed marks      |
| Pure Black   | `#000000` | One-colour print masters only          |

## Typography

- Wordmark: **Archivo** 900 (Black). Descriptor: Archivo 600, letter-spacing
  0.2em, all caps.
- SVG masters currently keep text as `<text font-family="Archivo, Arial,
  sans-serif">` with `textLength` locking the measure, so geometry holds even
  under font fallback (e.g. inside `<img>`, where web fonts don't load).
  **Final masters will outline all text to paths.**

## Clear space & minimum sizes

- Clear space: one dot diameter (A/B) or one M-stem width (C) on all sides;
  viewBox padding in the lockup files already includes it.
- Minimum stroke/dot in every file ≥ 1/20 of mark height (checked per file).
- Symbol minimum size: 16px (favicon). Lockup minimum: ~120px wide; below
  that, drop the descriptor and use symbol + TSM only.

## Deviations from brief (deliberate)

- The stacked Uptime lockup runs the rule *between* TSM and the descriptor
  (descriptor below the line) — running it below a centred descriptor would
  force the M-stem connector to cut through the descriptor text.
- The C favicon symbol's T is geometric (rects), not typeset, so the favicon
  never depends on font loading; it will be harmonised with Archivo's T when
  text is outlined.
- Archivo normal width is used in Round 1; Archivo Expanded is worth testing
  when outlining (widths were estimated for normal-width glyphs).
- `preview.html` shows reversed-colour lockups (white + amber on graphite)
  inline; they are not yet separate master files.

## Next steps

1. Pick the winning direction (recommendation: A, with B as monogram fallback).
2. Outline all text to paths; re-balance optical spacing on real glyph shapes.
3. Test Archivo Expanded / wide cut for the wordmark before outlining.
4. Trademark knockout search ("TSM" + device mark, class 1/2/7/37 India).
5. Produce reversed-colour master files and a favicon/app-icon export set
   (16/32/48/180/512 px), then a one-page usage sheet.
