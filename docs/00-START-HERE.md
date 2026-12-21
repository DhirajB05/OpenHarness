# Start Here — OpenHarness

## Current project status

- **Current phase:** Phase 4 — Foundation integration and baseline verification. **Checkpoint delivered 2026-12-21, awaiting user acceptance.** Phase 5 remains locked.
- **Phase 1 UI/UX (corrected, D-030):** Landing-page visual direction approved; main chat interface initial visual direction only; individual application page wireframes pending approval; complete application UI/UX **not finalized**. Previously generated generic wireframe collages are rejected and not approved designs.
- **Phase 2 audit:** Accepted for planning only on 2026-12-20 (D-028). Unresolved test, platform, provider, security and licensing findings remain documented and unresolved.
- **Phase 3 planning package:** Approved with corrections 2026-12-20 (D-030): local loopback initial milestone demo; seeded realistic sessions for offline demos; no fake AI responses presented as genuine inference; routes `/`, `/chat/new`, `/chat/[id]`, `/graph` with existing settings modal; preserve all P1/P2 functionality; security/licensing restrictions maintained.
- **OpenHarness application source:** LearnHarness v0.9.2 imported as the single base on branch `phase-4-integration` (merge `e4186f23`, full upstream history), with AGPL `LICENSE`/provenance preserved, isolated `demo:seed` harness, CI credential guard and baseline verification. See `docs/implementation/LEARNHARNESS-IMPORT-PROVENANCE.md` and `docs/implementation/PHASE-4-EVIDENCE.md`.
- **Implementation restrictions:** No Phase 5 UI implementation; individual application wireframes must be finalized and approved before any screen work. No unnecessary dependencies or architectural rewrites. `PRODUCT-ASSUMPTIONS.md` stays untouched and student-authored. Public deployment remains blocked by the security/licence plan.

## What OpenCode should do first

1. Read `AGENTS.md`, `docs/workflow/PHASE-GATES.md`, `docs/workflow/CURRENT-STATE.md`, `docs/workflow/DECISION-LOG.md` and the Phase 3 plans.
2. Review the Phase 4 changes and evidence; do not start further implementation while the checkpoint is pending.
3. Report every source change and verification result, then stop at the foundation checkpoint.
4. Do not begin Phase 5 until the user explicitly accepts Phase 4 and the relevant application wireframes are approved.

## Approval rule

- Phase 4 was authorized by the user's 2026-12-20 message with corrections (D-030).
- Phase 4 checkpoint acceptance is pending; acceptance of this checkpoint is not approval of Phase 5.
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
