# OpenHarness — OpenCode Project Pack

This pack contains OpenCode project instructions, agents, commands, project-specific skills, design specifications, LearnHarness/REA audit plans and milestone checklists for building **OpenHarness** from the existing **LearnHarness** foundation.

## Current phase

**Phase 1 — Complete UI/UX design.** The landing-page hero and new-chat screen are approved as visual references only. The entire landing page, active conversation, component states, responsive layouts and detailed design system are not yet approved.

Do not start deep REA/Graphify inspection or implementation until the user explicitly approves Phase 1.

## Start here

1. Merge this pack into the actual LearnHarness/OpenHarness repository without blindly overwriting existing project instructions or README files.
2. Read `AGENTS.md` and `docs/00-START-HERE.md`.
3. Open the repository root in OpenCode.
4. Run `/openharness-status`.
5. Run `/openharness-next` to work only on the current UI/UX phase.
6. Stop for the user's explicit approval before Phase 2.

## Design review artefacts

Phase 1 deliverables are reviewable HTML specimens under `design/`, with review stills in `design/review/` and production-intent brand assets in `assets/brand/`. The full package is presented for review: `design/brand.html` (Deliverable A — brand identity), `design/foundations.html` (B — design foundations), `design/landing.html` (C — landing page), `design/app.html` (D — main application prototype), `design/components.html` (E — components & interaction states) and `design/motion.html` (F — motion direction). Deliverable D includes a slim review bar for switching states; add `?chrome=0` to hide it. Deliverables E and F carry live specimens: replay each motion pattern, toggle reduced motion, switch theme.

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

This pack contains documentation and two visual reference images. It does not contain application source code, a LearnHarness clone or installed third-party skills. The agents must inspect the actual repository before proposing implementation changes.
