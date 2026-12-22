# OpenHarness Design System

**Status (corrected 2026-12-20, D-030):** This is a draft design system, not an approved application UI baseline. Landing-page visual direction is approved; the main chat interface is initial visual direction only; individual application page wireframes are pending approval; complete application UI/UX is not finalized. Rejected generic wireframe collages are not approved designs. Phase 4 is integration/baseline verification only — no screen redesign or UI implementation. Token/font/hosting decisions and any screen adaptation belong to later approved Phase 5 work after individual wireframes are finalized and approved.

**Phase 1 Deliverable A specimen:** `design/brand.html` — logo construction, lockup/favicon/app icon, Manrope vs Space Grotesk headline and wordmark specimens, draft type scale, illustration vector pass and brand usage rules. Approved by substance; this document is the token source.

**Phase 1 Deliverable C specimen:** `design/landing.html` — full responsive landing page (header, hero, product explanation, workflow, capabilities, workspace preview, open-source section, closing CTA, footer) built from the tokens above. Placeholder copy must be replaced with Phase 2-evidenced claims during implementation.

**Phase 1 Deliverable B specimen:** `design/foundations.html` — neutral ramp and semantic aliases, contrast audit computed from the hex values, ten-role type scale, spacing and grid, containers, breakpoints, shape/elevation, icons, control metrics, accessibility rules and a copy-ready CSS token reference.

**Phase 1 Deliverable D specimen:** `design/app.html` — interactive main-application prototype built from the tokens: 272px sidebar (68px rail, mobile drawer), topbar, new-chat view with the app illustration and four suggestion chips, active conversation in a 760px reading column, composer with busy/Stop states, working card, streaming and stopped answers, error card with retry, optional context panel, and a provisional Settings dialog (General theme switch plus Models & providers placeholders). Sample content and provider rows were placeholders pending the Phase 2 audit; real capabilities/states and seeded data replace them in Phase 5.

Review these HTML specimens directly in a browser. Generated PNG review screenshots are excluded from Git via `/design/review/` and can be regenerated locally.

## 1. Brand principles

1. **Editorial, not decorative.** Typography, composition and illustration carry the identity.
2. **Monochrome only.** Black, white and neutral grayscale. No chromatic accent colours, tinted status colours or coloured gradients.
3. **Space is a design element.** Prefer a few well-composed elements over dense cards, badges and micro-labels.
4. **Purposeful imagery.** Artwork must explain learning, reasoning, code or connected knowledge.
5. **Product before spectacle.** Marketing can be expressive; the workspace must remain calm, readable and efficient.
6. **Reuse before reinvention.** Preserve LearnHarness patterns and components when they serve the same task; restyle them to this system.

## 2. Logo and wordmark

### Current direction

The references show a simple ascending pixel-step mark beside the `OpenHarness` wordmark. Treat this as the working logo direction, not a finished vector asset.

- **Symbol:** a compact sequence of square modules stepping upward from left to right. The shape should remain recognizable at favicon/sidebar sizes.
- **Wordmark:** `OpenHarness` in a clean, neutral sans-serif; do not use a pixel font for the full wordmark.
- **Lockup:** symbol left, wordmark right, vertically centered. Keep a clear gap approximately equal to one symbol module.
- **Standalone use:** symbol only for favicon, compact sidebar and small app controls.
- **Colour variants:** white mark on black; black mark on white. No outline-only multicolour variant.
- **Clear space:** keep at least one symbol-module of clear space around the mark.
- **Do not:** stretch, skew, add glow, use gradients, add a mascot face, or substitute arbitrary pixel clusters.

### Phase 1 logo deliverable

Create a clean SVG for the symbol and a wordmark lockup after the final typeface is selected. Include light/dark use, favicon crop, minimum-size check and a small usage sheet. The generated reference image itself is not a production logo asset.

## 3. Colour system

Only neutral grayscale values are permitted. These are working tokens; run contrast checks before finalizing.

| Token | Draft value | Usage |
|---|---:|---|
| `--oh-black` | `#000000` | Main landing and app canvas |
| `--oh-950` | `#080808` | Deep layered surface, only when separation is needed |
| `--oh-900` | `#111111` | Elevated surface / input interior |
| `--oh-850` | `#171717` | Hover or selected surface |
| `--oh-800` | `#222222` | Dividers on dark surfaces |
| `--oh-700` | `#404040` | Subtle borders |
| `--oh-500` | `#808080` | Secondary text/icons |
| `--oh-300` | `#C8C8C8` | Muted foreground |
| `--oh-100` | `#F2F2F2` | Soft white surface |
| `--oh-white` | `#FFFFFF` | Main text and primary actions |

### Semantic use

- Primary text: white.
- Secondary text: `--oh-300` or `--oh-500`, only where contrast remains readable.
- Primary action: white surface with black text, or black surface with white border/text where appropriate.
- Focus: a visible white/gray outline or offset ring.
- Error/success/warning: communicate with text, iconography and shape; remain grayscale. Never introduce red/green/yellow status colours.

## 4. Typography

### Proposed font pairing to test in Phase 1

| Role | Candidate | Why | Status |
|---|---|---|---|
| Display / UI sans | **Manrope** | Geometric, contemporary, readable at large sizes | Proposed; compare against Space Grotesk |
| Editorial emphasis | **Instrument Serif Italic** | Distinctive contrast for one emphasized word/phrase | Proposed |
| Technical / metadata | **IBM Plex Mono** | Clear technical character and readable numerals | Proposed |
| Body UI | **Manrope** | Keep application text calm and highly legible | Proposed |

All candidates are open-font options; confirm current licensing and use locally hosted font files or a reliable font delivery path. Do not download font files into this pack. Do not lock these families until the user reviews a specimen.

### Hierarchy and draft type scale

| Token | Desktop draft | Mobile draft | Weight / leading | Use |
|---|---:|---:|---|---|
| Display XL | `clamp(3.5rem, 6.2vw, 5.75rem)` | `clamp(2.5rem, 11vw, 3.5rem)` | 400–500 / 0.98–1.04 | Landing hero headline |
| Display L | 56px | 40px | 400–500 / 1.02 | Major editorial page title |
| H1 | 40px | 32px | 600 / 1.12 | App page title |
| H2 | 28px | 24px | 600 / 1.2 | Major section heading |
| H3 | 20px | 18px | 600 / 1.3 | Panel / message heading |
| Body L | 18px | 16px | 400 / 1.55 | Landing support copy |
| Body | 16px | 15–16px | 400 / 1.55 | Main application text |
| Small | 14px | 13px | 400 / 1.45 | Secondary content |
| Label | 12px | 11–12px | 500 / 1.35, tracking 0.08–0.12em | Compact uppercase metadata |
| Mono | 13–14px | 12–13px | 400 / 1.5 | Code, timestamps, technical controls |

### Typography rules

- Use the sans-serif for the main headline; use the italic serif only for one intentional emphasis, as in the approved reference.
- Do not apply monospace to every paragraph. Reserve it for technical labels, metadata, code and selected interface controls.
- Use sentence case in most UI. Uppercase, letter-spaced text is a small metadata treatment only.
- Limit body line length to roughly 60–72 characters where practical.
- Never shrink essential chat text to imitate a terminal aesthetic.

## 5. Grid, spacing and layout

### Spacing scale

Use a 4px base scale. These are tokens, not a requirement to fill every gap.

`4 / 8 / 12 / 16 / 24 / 32 / 40 / 48 / 64 / 80 / 96 / 120 / 160px`

### Marketing layout

- Desktop content max width: approximately 1440px; use fluid width below that.
- Desktop outer margins: target 5–7% of viewport width, with a sensible max margin.
- Use a 12-column grid with consistent gutters; do not align the artwork by eye without respecting the grid.
- Header height target: 72–88px.
- Hero should begin with meaningful space below the header, not collide with it.
- Keep headline, supporting copy and CTA aligned to one clear left edge.
- Keep copy measure around 520–600px; illustration has its own balanced column and must not crowd the headline.
- Large section transitions should use generous vertical space (initial target 112–160px on desktop).

### Application layout

- Desktop sidebar width target: 248–280px; allow collapse to an icon rail if supported by the base app.
- Top bar target: 56–64px; avoid unnecessary fixed controls.
- Chat content max width target: 720–800px for comfortable reading; do not stretch prose across the full workspace.
- Composer should remain reachable and visually distinct without covering the conversation.
- Optional context pane should be closed by default and opened only when needed; it must not reduce the main reading column excessively.

### Responsive behaviour

| Range | Layout expectation |
|---|---|
| Wide desktop `>=1440px` | Full editorial grid; stable app sidebar; roomy central column |
| Desktop `1024–1439px` | Reduce outer margins and illustration scale; preserve hierarchy |
| Tablet `768–1023px` | Collapse or narrow sidebar; simplify navigation; stack marketing hero if needed |
| Mobile `<768px` | Single column; compact header; drawer navigation; artwork scaled/cropped intentionally; full-width primary action when helpful |

The designer must inspect real breakpoints at 1440, 1024, 768 and 390px (or nearest practical browser sizes). Do not assume CSS-only scaling is sufficient.

## 6. Shape, borders and elevation

- Prefer square or subtly rounded geometry; establish one consistent radius family.
- Thin neutral borders separate structural regions; avoid enclosing every item in a card.
- Use background tone changes before shadows.
- If shadows are needed, keep them soft, grayscale and limited to overlays.
- Avoid excessive pills, tags and floating mini-panels.

## 7. Illustration and image direction

### Landing-page illustration

The current approved concept is **an open book giving rise to structured learning material**: layers or planes can represent concepts, code, reasoning and connected knowledge. It should read as one coherent editorial illustration, not four unrelated icons stacked together.

- Monochrome linework / halftone / pixel texture.
- Clear silhouette at normal desktop size; legible at mobile crop.
- Smaller visual weight than the headline and copy.
- No generic human portrait, generic robot, vague brain blob or random orbital decoration.
- The current image is a design reference, not production-ready vector artwork. Recreate or commission the illustration as a clean asset only after its composition is approved.

### Application artwork

Keep the new-chat illustration restrained and secondary to the prompt entry point. Remove it entirely from active-conversation screens unless it serves a real empty/loading state.

## 8. Motion and interaction

Demonstrated and specified in `design/motion.html` (Deliverable F). Static composition is approved before anything moves; motion only explains a state change.

- **Timing:** `--m-instant 0ms`, `--m-fast 120ms`, `--m-base 160ms`, `--m-slow 220ms`, `--m-exit 140ms`. No state-change tween exceeds 220ms and exits are shorter than enters.
- **Easing:** `--ease-standard cubic-bezier(0.2, 0, 0, 1)`, `--ease-exit cubic-bezier(0.4, 0, 1, 1)`, `--ease-linear`. No springs, bounce, elastic or overshoot; no scale above 1.
- **Distance:** rise 4px (tooltip, notices), 8px (dialog, toast), 12px (landing hero only). Drawers translate their own width from the edge.
- **Animate only** opacity, transform and colour/border tints. Width, height, top, left and margin never animate; prose never reflows under the reader.
- **Loops report progress only:** spinner 800ms, streaming caret 1s, skeleton shimmer 1.4s on placeholder bars — never on real prose.
- **One moving group:** an overlay and its scrim move as one unit; unrelated regions stay still. Focus ring and focus return are 0ms.
- **Optional landing hero:** five items, 400ms each with a 40ms stagger (560ms total), CSS-only, once on load; no scroll-triggered reveals, parallax or route wipes.
- **Reduced motion** is a required path, not a fallback: a `prefers-reduced-motion` media query collapses every duration and delay to ~0ms, holds spinners and skeletons static, hides the caret and makes scroll instant. Same content, same focus behaviour, same final frame.
- **No animation library** is required for any pattern; GSAP or Motion would only be revisited if a verified feature needs choreography CSS cannot express.
- Never animate chat text in a way that blocks reading or copy/paste.

## 9. Component inventory

Specify and reuse only components required by verified product workflows.

- Brand: logo lockup, wordmark, public navigation.
- Navigation: app sidebar, mobile drawer, history/session row.
- Actions: primary, secondary, tertiary, icon-only button; disabled/loading/focus states.
- Inputs: composer, text field, select, searchable select, attachment control.
- Conversation: user message, assistant message, code block, citation/source, message actions, streaming status.
- Workspace: main column, optional context panel, resizable/collapsible panel only if useful.
- Feedback: tooltip, popover, dialog, toast, empty state, skeleton, error state.
- Learning-specific components: define only after LearnHarness capability mapping (e.g. progress, concept, practice, knowledge node) and keep their semantics grounded in actual behaviour.

## 10. Required design-system output

Before Phase 1 approval, finalize:

- exact font families, weights and fallback stacks;
- logo symbol and wordmark rules;
- colour tokens and contrast results;
- type scale and text styles;
- spacing, grid, breakpoints and content widths;
- border, radius, focus and elevation rules;
- button/input/message/panel variants and states;
- illustration composition and asset treatment;
- motion principles and reduced-motion treatment;
- desktop/tablet/mobile specimens for landing, new chat and active conversation.
