# Current State

**Last reviewed:** 2026-12-20

| Item | State | Notes |
|---|---|---|
| Active phase | **Phase 4 — foundation integration and baseline verification** | Authorized 2026-12-20 with corrections (D-030); Phase 5/screen implementation remains locked |
| UI approval status | **Complete UI/UX not finalized** | Landing-page visual direction approved; main chat interface initial visual direction only; individual application page wireframes pending approval; complete application UI/UX not finalized; generic wireframe collages rejected (D-030) |
| Product name | Decided | OpenHarness |
| Foundation | Decided | Existing LearnHarness project; reuse and adapt |
| Delivery | Decided | Web-first |
| Audience | Working decision | Everyone / broad audience |
| Visual palette | Decided | Black, white and neutral grayscale only |
| Phase 1 UI/UX | **Not finalized** — corrected by user 2026-12-20 (D-030) | Landing-page visual direction approved; main chat interface initial visual direction only; individual application page wireframes pending approval; complete application UI/UX not finalized. Generic wireframe collages rejected. See `docs/design/UI-UX-APPROVAL.md` |
| Phase 2 audit | Accepted for planning 2026-12-20 | User accepted the read-only audit for planning; unresolved test, platform, provider, security and licensing questions remain documented and unresolved (D-028) |
| Phase 3 planning package | Approved with corrections 2026-12-20 | Local loopback initial demo; seeded realistic sessions; no fake AI responses presented as genuine inference; routes `/`, `/chat/new`, `/chat/[id]`, `/graph`; existing settings modal retained; preserve all P1/P2 functionality; security/licensing restrictions maintained (D-030). Documents: `docs/product/OPENHARNESS-PRODUCT-SCOPE.md`, `docs/implementation/ARCHITECTURE-ADAPTATION-PLAN.md`, `docs/product/MVP-FEATURE-PRIORITY.md`, `docs/implementation/SECURITY-AND-DISTRIBUTION-PLAN.md`, `docs/implementation/OPENHARNESS-IMPLEMENTATION-ROADMAP.md` |
| OpenHarness application source | Phase 4 integration in progress | Single-base LearnHarness import with history/provenance and licence notices, isolated seed harness and baseline verification only; no screen redesign/UI implementation |
| LearnHarness source | Read-only clone at `C:\Users\dhira\learnharness` | v0.9.2, commit `36068401b2eea463b955e7783ef20a6bb19dea66`, AGPL-3.0-only; only generated build artefacts and untracked `graphify-out/` differ from the clone |
| LearnHarness stack | Verified | Next.js 16.4 App Router (`proxy.ts`), React 19.2, Tailwind 4, Electron 44, TypeScript 5.6, npm/lockfile — milestone Next.js requirement already met; no migration proposed |
| Production verification | Pass with documented limits | Typecheck/lint/build/standalone packaging exit 0; clean standalone boots; core pages/APIs, plugin host, export and guards verified; official Windows smoke blocked by raw `--import` path (see `docs/rea/PRODUCTION-VERIFICATION.md`) |
| Test verification | Triaged, not green | 520 files / 6,847 tests → 6,696 pass, 128 fail, 2 cancelled, 21 skipped; 26 records recovered on idle reruns; remaining 104 traced to Windows/platform/CRLF/symlink/CLI-fixture/test-seam causes; no confirmed web runtime defect; 2 Claude Code shutdown tests and safe-fetch DNS seam unresolved on this host (`docs/rea/TEST-VERIFICATION.md`) |
| Runtime/REA evidence | Used | 9 browser scenarios + bundle analysis: settings, golden graph (278 nodes/204 chains), chain interactions, teach/practice transcripts, ChatGPT pre-auth wiring, plugin enable and plugin-view state; 0 console/page/HTTP errors except minor fresh favicon 404 (`docs/rea/REA-INVESTIGATION.md`) |
| Graphify | Working (code-only graph) | 14,295 nodes, 42,044 edges, 431 communities; 98% extracted / 2% inferred; community labels placeholders (no LLM key) (`docs/rea/GRAPHIFY-FINDINGS.md`) |
| Capability map | Complete Phase 2 audit | 40+ rows with REUSE/MODIFY/ADD/EXCLUDE/UNKNOWN decisions (`docs/product/CORE-FUNCTIONALITY-MAP.md`); Phase 3 dispositions added in the product scope |
| Unresolved verification | Open, documented | Live model inference, real subscription login, Electron desktop, Antigravity ACP, Claude Code Windows cleanup, safe-fetch test seam, Linux-green suite, official Windows smoke tooling (`docs/rea/KNOWN-LIMITATIONS.md`) |
| Security posture | Local single-owner only | No user authentication/multi-user isolation; trusted unsandboxed plugins; pattern-based file guard; local plaintext credential file with warning; public deployment blocked by `docs/implementation/SECURITY-AND-DISTRIBUTION-PLAN.md` |
| Licensing | Open question | LearnHarness AGPL-3.0-only; preserve licence/provenance immediately; legal review before public distribution/deployment; no relicense decision |
| Implementation | Locked | No source edits, dependency installs, route changes, UI implementation or architecture changes until explicit Phase 3 approval |
| Milestone admin | Open | Student-authored `PRODUCT-ASSUMPTIONS.md` still blank; inspiration proof, GitHub Issues/Project, both-member commits and deadline confirmation (supplied date 12 Oct 2026 is past relative to 20 Dec 2026) remain team actions |

## Decisions awaiting user input

1. Approve the Phase 3 package and authorize Phase 4.
2. Confirm LearnHarness import into the OpenHarness repo as the single application base.
3. Confirm local-only vs publicly hosted milestone demo (public hosting moves security blockers to P0).
4. Confirm seeded-only demo vs an explicitly labelled local stub for a send interaction.
5. Confirm route/navigation plan (`/` landing, `/graph` knowledge home, `/chat/*` unchanged, settings modal retained) and Docs anchor decision.
6. Confirm P0/P1/P2 capability boundary and font/legacy-theme exposure.
7. Confirm Linux/WSL verification availability and whether the Windows smoke tooling fix is in scope.
8. Confirm team ownership, milestone deadline, GitHub project setup and student-authored assumptions/inspiration evidence.

## Next action

Review the Phase 3 package in `docs/product/OPENHARNESS-PRODUCT-SCOPE.md`, `docs/implementation/ARCHITECTURE-ADAPTATION-PLAN.md`, `docs/product/MVP-FEATURE-PRIORITY.md`, `docs/implementation/SECURITY-AND-DISTRIBUTION-PLAN.md` and `docs/implementation/OPENHARNESS-IMPLEMENTATION-ROADMAP.md`. Then give explicit approval or request revisions. **Do not start Phase 4 or modify source before that decision.**
