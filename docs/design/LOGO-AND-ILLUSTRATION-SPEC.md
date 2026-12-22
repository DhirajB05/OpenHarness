# OpenHarness — Logo and Illustration Specification

**Status:** Direction documented from the approved landing-page reference. A clean vector draft and wordmark specimen were produced in Phase 1 Deliverable A (`design/brand.html`) and are awaiting user review; nothing below is locked yet.

This document translates the accepted visual reference into an asset brief. It does not authorize a redesign of the approved direction without showing the user a comparison first.

## Phase 1 Deliverable A draft assets (awaiting review)

| Asset | Path | Draft specification |
|---|---|---|
| Symbol (light surfaces) | `assets/brand/openharness-symbol.svg` | 48u viewBox; three 16u squares at (0,32), (16,16), (32,0); corner-touching; black fill |
| Symbol (dark surfaces) | `assets/brand/openharness-symbol-inverse.svg` | Same geometry, white fill |
| Favicon | `assets/brand/favicon.svg` + `assets/brand/icons/favicon-{16,32,48}.png`, `favicon.ico` | 32px tile, 6u integer modules at (7,19), (13,13), (19,7); dedicated 16px and 48px raster grids |
| Application icon | `assets/brand/app-icon.svg` + `assets/brand/icons/icon-{192,512}.png`, `apple-touch-icon-180.png` | 512px master; 96u modules, 112u padding, 112u corner radius |
| Wordmark lockup | Specimen in `design/brand.html` | Manrope 600, title case, tracking −0.032em, 1-module symbol gap. Final outlined SVG follows the font decision |
| Landing illustration | `assets/brand/landing-illustration.svg` | 720 × 720 clean vector pass: open book, three planes (math, graph/text, brain), dotted orbit, two registration ticks |
| App companion illustration | `assets/brand/app-empty-illustration.svg` | 320 × 240 quiet pass for the new-chat empty state only |

Review the brand specimen in `design/brand.html`. Generated PNG review screenshots are excluded from Git via `/design/review/` and can be regenerated locally.

## 1. Logo system

### Primary lockup

- Use the ascending pixel-step symbol to the left of the `OpenHarness` wordmark.
- The symbol is built from a small, deliberate sequence of equal square modules stepping diagonally upward.
- Use a clean sans-serif wordmark; do not render the full name in a pixel font or terminal font.
- Align symbol and wordmark optically on the vertical centerline.
- Keep the symbol-to-wordmark gap close to one module width. Define exact proportions in the final SVG/specimen.
- The logo must work on a black canvas in white and on a white canvas in black.

### Required assets

- `openharness-symbol.svg` — standalone vector symbol.
- `openharness-wordmark.svg` or text-based lockup using the selected licensed font.
- `favicon.svg` and required raster favicon sizes.
- A compact logo usage sheet: clear space, minimum size, dark/light use and prohibited treatments.

### Quality checks

- Test legibility at header, sidebar, 32px and favicon sizes.
- Use a consistent grid; all pixel modules must share a common dimension and alignment.
- Check that the symbol is recognizable without the wordmark.
- Avoid arbitrary square clusters, perspective distortion, glow, gradients, shadows and mascot features.

## 2. Wordmark typography

The final family has not been chosen. Compare the proposed display/UI sans candidates in `DESIGN-SYSTEM.md` using the exact word `OpenHarness`, title case, normal weight and a compact header lockup. Judge legibility, proportion and fit at small sizes. Do not choose a typeface only because it looks futuristic.

## 3. Approved landing illustration concept

The accepted reference is `assets/references/landing-page-approved.png`.

It depicts one coherent editorial composition:

1. **Open book at the base:** the source of learning and exploration.
2. **Code/structured material layer:** represents experimentation, examples or working through a concept.
3. **Connected-knowledge layer:** a small node-and-relationship graphic represents connections between ideas.
4. **Understanding/reasoning layer:** the brain graphic is a restrained visual signifier of reasoning and comprehension, not a literal mascot.
5. **Fine orbital/dotted treatment:** a minimal framing device that visually ties the planes together; keep it subtle.

The order and relationship should read as knowledge emerging from learning material. The image must not look like four unrelated icons stacked vertically.

### Art direction

- Strict white, black and neutral grayscale only.
- Thin, precise linework combined with a restrained halftone/pixel texture.
- Isometric or shallow-perspective planes may be used to communicate layers, but the composition must remain readable at a glance.
- The illustration occupies the right side of the hero and remains visually secondary to the headline.
- Keep a clean silhouette and enough black negative space around every element.
- Preserve the illustration's visual meaning at smaller tablet/mobile sizes. If a full detail crop becomes illegible, simplify the composition rather than shrinking every detail.

### Do not use

- A generic robot, human head, classical bust, mascot character or abstract brain blob.
- A large isolated brain as the only symbol of the product.
- A pile of unrelated floating icons, cards or panels.
- Excessive orbital rings, crop marks, UI labels, particles or decoration.
- Coloured highlights, gradients or glow.

## 4. Application illustration

The new-chat illustration is a separate, reduced companion composition, not a second hero graphic. It may reuse the visual vocabulary (layered planes, small brain/code/book motifs), but must be smaller and quieter than the welcome headline and composer. Do not show the landing illustration in the active conversation unless the actual workflow needs an empty state.

## 5. Production handoff

The designer must supply:

- editable vector source;
- optimized SVG exports with no unnecessary filters or excessive path counts;
- responsive desktop, tablet and mobile crops/variants where necessary;
- descriptive alt text for meaningful illustration; decorative variants marked appropriately;
- asset dimensions, intended placement and performance budget;
- monochrome contrast check against actual page backgrounds.

The generated PNG references are direction-setting artefacts, not final production assets. Recreate them cleanly and review the vector result with the user before Phase 1 approval.
