# Start Here — OpenHarness

## Current project status

- **Current phase:** Phase 4 — Foundation integration and baseline verification (authorized 2026-12-20, D-030). Stop at the foundation checkpoint; Phase 5 is locked.
- **Phase 1 UI/UX (corrected, D-030):** Landing-page visual direction approved; main chat interface initial visual direction only; individual application page wireframes pending approval; complete application UI/UX **not finalized**. Previously generated generic wireframe collages are rejected and not approved designs.
- **Phase 2 audit:** Accepted for planning only on 2026-12-20 (D-028). Unresolved test, platform, provider, security and licensing findings remain documented and unresolved.
- **Phase 3 planning package:** Approved with corrections 2026-12-20 (D-030): local loopback initial milestone demo; seeded realistic sessions for offline demos; no fake AI responses presented as genuine inference; routes `/`, `/chat/new`, `/chat/[id]`, `/graph` with existing settings modal; preserve all P1/P2 functionality; security/licensing restrictions maintained.
- **OpenHarness application source:** Phase 4 imports LearnHarness as the single application base with source history/provenance and licence notices, adds seed/verification baseline only. No screen redesign or UI implementation permitted in Phase 4.
- **Implementation restrictions:** No Phase 5 UI implementation; individual application wireframes must be finalized and approved before any screen work. No unnecessary dependencies or architectural rewrites. `PRODUCT-ASSUMPTIONS.md` stays untouched and student-authored. Public deployment remains blocked by the security/licence plan.

## What OpenCode should do first

1. Read `AGENTS.md`, `docs/workflow/PHASE-GATES.md`, `docs/workflow/CURRENT-STATE.md`, `docs/workflow/DECISION-LOG.md` and the Phase 3 plans.
2. During Phase 4, follow `docs/implementation/ARCHITECTURE-ADAPTATION-PLAN.md` and `docs/implementation/OPENHARNESS-IMPLEMENTATION-ROADMAP.md` for integration and baseline verification only.
3. Report every source change and verification result, then stop at the foundation checkpoint.
4. Do not begin Phase 5 until the user explicitly approves it and the relevant application wireframes are approved.

## Approval rule

- Phase 4 was authorized by the user's 2026-12-20 message with corrections (D-030).
- Phase 5 and all screen implementation remain locked until explicit user approval and individually finalized/approved application wireframes.
- Each phase has its own checkpoint; never advance automatically.

## Working assumptions already agreed

- OpenHarness adapts LearnHarness; preserve verified functionality and do not rewrite unless concrete evidence requires it.
- Initial delivery is web-first; Electron source is preserved but deferred.
- Audience is broad/everyone.
- Visual identity is strictly black, white and neutral grayscale.
- The app should feel like a desktop workspace and respond sensibly on tablet and mobile.
- Subscription access, BYOK and open-source/local models stay distinct and are claimed only where verified.
- Local-first is a working direction, not an offline/multi-user/security guarantee.
- `PRODUCT-ASSUMPTIONS.md` remains student-authored; agents must not fill it.
