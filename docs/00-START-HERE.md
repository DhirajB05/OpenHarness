# Start Here — OpenHarness

## Current project status

- **Current phase:** Phase 1 — UI/UX design.
- **Landing page:** hero visual direction approved as a reference; below-the-fold page structure and responsive behaviour still need design.
- **New-chat screen:** initial visual direction reference only; production layout and responsive behaviour still need review.
- **Active conversation:** not yet designed/approved.
- **Design system:** draft; font families, logo construction, exact type/spacing/grid/component tokens remain open.
- **Core functionality:** must be mapped from LearnHarness after Phase 1 approval; see `docs/product/CORE-FUNCTIONALITY-MAP.md`.
- **REA/Graphify audit:** locked until Phase 1 is approved.
- **Implementation:** locked until UI, reuse map and implementation plan are approved.

## What OpenCode should do first

1. Read `AGENTS.md` and `docs/workflow/PHASE-GATES.md`.
2. Read `docs/design/UI-UX-BRIEF.md`, `DESIGN-SYSTEM.md`, `docs/design/BRAND-DIRECTION.md`, `docs/design/LOGO-AND-ILLUSTRATION-SPEC.md`, `docs/design/SCREEN-INVENTORY.md`, `docs/design/INTERACTION-STATES.md` and `docs/design/USER-FLOWS.md`.
3. Check the workspace and locate the LearnHarness repository read-only. Do not modify it.
4. Check which named skills/tools are available; use `docs/tooling/SKILL-INTEGRATION.md` as the source of truth.
5. Work only on Phase 1 UI/UX deliverables: landing page, app shell/new chat, active conversation, states, user flows, responsive rules and complete design system.
6. Present the complete UI checkpoint and wait for the user.

## Approval rule

Only move to Phase 2 when the user explicitly writes:

`UI APPROVED — PROCEED TO PHASE 2`

If the user requests a visual refinement, remain in Phase 1 and repeat the review. Approval of one image or one screen does not approve the whole UI phase.

## Working assumptions already agreed

- OpenHarness is based on LearnHarness; do not rebuild from scratch.
- Initial delivery is web-first.
- Audience is broad/everyone.
- Visual identity is strictly black, white and neutral grayscale.
- The app should feel like a desktop workspace and respond sensibly on smaller screens.
- Model access should support official subscription-linked routes only where supported, BYOK and open-source/local models, subject to verification.
- Local-first is a provisional direction, to be checked against LearnHarness architecture.
