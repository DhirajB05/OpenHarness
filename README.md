# OpenHarness — OpenCode Project Pack

This pack contains OpenCode project instructions, agents, commands, project-specific skills, design specifications, LearnHarness/REA audit plans and milestone checklists for building **OpenHarness** from the existing **LearnHarness** foundation.

## Current phase

**Phase 4 — Foundation integration and baseline verification (checkpoint delivered, awaiting user acceptance).** LearnHarness is now the single application base in this repository with full upstream history, AGPL licence/provenance records and an isolated seeded-demo harness. Phase 4 made no screen redesign or UI implementation. **Phase 5 is locked** until the user accepts this checkpoint and individually approves the application wireframes; complete UI/UX is not finalized.

## Start here

1. Read `AGENTS.md`, `docs/00-START-HERE.md`, `docs/workflow/CURRENT-STATE.md` and `docs/workflow/DECISION-LOG.md`.
2. Review the Phase 4 evidence in `docs/implementation/PHASE-4-EVIDENCE.md` and provenance in `docs/implementation/LEARNHARNESS-IMPORT-PROVENANCE.md`.
3. Review the Phase 3 plans for the approved scope and open gates.
4. Do not begin Phase 5 until the user explicitly accepts the Phase 4 checkpoint and approves the relevant application wireframes.

## Design review artefacts

Phase 1 deliverables are reviewable HTML specimens under `design/`, with production-intent brand assets in `assets/brand/`. Generated PNG review screenshots are excluded from Git via `/design/review/` and can be regenerated locally from the HTML specimens. The full package is presented for review: `design/brand.html` (Deliverable A — brand identity), `design/foundations.html` (B — design foundations), `design/landing.html` (C — landing page), `design/app.html` (D — main application prototype), `design/components.html` (E — components & interaction states) and `design/motion.html` (F — motion direction). Deliverable D includes a slim review bar for switching states; add `?chrome=0` to hide it. Deliverables E and F carry live specimens: replay each motion pattern, toggle reduced motion, switch theme.

## Important files

- `AGENTS.md` — always-on OpenCode project rules.
- `PRODUCT-ASSUMPTIONS.md` — blank student-authored scaffold; AI must not fill it in.
- `DESIGN-SYSTEM.md` — detailed draft covering logo, fonts, palette, type scale, grid, spacing, responsive rules, illustration and components.
- `docs/design/UI-UX-BRIEF.md` — landing-page, app-shell and active-chat requirements.
- `docs/design/SCREEN-INVENTORY.md` — public pages, sections, application screens and responsive variants.
- `docs/design/INTERACTION-STATES.md` — visible component and state behaviour.
- `docs/design/USER-FLOWS.md` — key user journey outlines to validate.
- `docs/product/CORE-FUNCTIONALITY-MAP.md` — full capability checklist to audit against LearnHarness; not a promise that every item exists.
- `docs/workflow/PHASE-GATES.md` — mandatory phase sequence and approval rules.
- `docs/implementation/LEARNHARNESS-IMPORT-PROVENANCE.md` — upstream commit, full-history merge, imported layout, modifications and AGPL attribution.
- `docs/implementation/SEEDED-DEMO-PROFILE.md` — isolated demo-profile seed and reset instructions.
- `docs/implementation/PHASE-4-EVIDENCE.md` — Phase 4 changes, verification results and open issues.
- `docs/PACK-AUDIT.md` — coverage audited, validation summary and unresolved boundaries.
- `docs/tooling/SKILL-INTEGRATION.md` — current source references and safe usage guidance for Taste Skill, Graphify, pstack, REA, React Bits, GSAP and 21st.dev.
- `assets/references/` — approved visual reference images.

## Roles

- OpenCode orchestrates and performs approved coding work.
- REA investigates app/runtime behaviour through MCP/CLI.
- Graphify maps source-code relationships and architecture.
- The user approves phase transitions and major scope decisions.

## Milestone caution

The supplied Tech Week Sprint PDF says the initial `PRODUCT-ASSUMPTIONS.md` must be written by the student team, not AI. The file is intentionally a blank scaffold. The PDF also requires Next.js, reusable React components, React Context, dummy data, GitHub planning/evidence and a working MVP. Backend/API integration is not required for that milestone. Confirm the applicable deadline with the instructor because the supplied PDF date has passed.

## Pack boundaries

This repository now contains the imported LearnHarness application base under `AGPL-3.0-only`, alongside the OpenHarness planning/design documents, preserved brand assets and Phase 4 provenance/evidence. Public deployment remains blocked by the security and licence gates. `PRODUCT-ASSUMPTIONS.md` remains a blank student-authored scaffold.
