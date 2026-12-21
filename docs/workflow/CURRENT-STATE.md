# Current State

**Last reviewed:** 2026-12-21

| Item | State | Notes |
|---|---|---|
| Active phase | **Phase 4 — foundation integration and baseline verification: checkpoint delivered 2026-12-21, awaiting user acceptance** | Authorized 2026-12-20 with corrections (D-030); Phase 5/screen implementation remains locked; see `docs/implementation/PHASE-4-EVIDENCE.md` |
| UI approval status | **New Chat / Home approved; complete UI/UX not finalized** | New Chat / Home approved screen-only 2026-12-21 (D-032); Active Conversation preview delivered for review; landing-page visual direction approved; all remaining individual application screens pending approval; Phase 5 locked |
| Product name | Decided | OpenHarness |
| Foundation | Decided | Existing LearnHarness project; reuse and adapt |
| Delivery | Decided | Web-first |
| Audience | Working decision | Everyone / broad audience |
| Visual palette | Decided | Black, white and neutral grayscale only |
| Phase 1 UI/UX | **Not finalized** — corrected by user 2026-12-20 (D-030) | Landing-page visual direction approved; main chat interface initial visual direction only; individual application page wireframes pending approval; complete application UI/UX not finalized. Generic wireframe collages rejected. See `docs/design/UI-UX-APPROVAL.md` |
| Phase 2 audit | Accepted for planning 2026-12-20 | User accepted the read-only audit for planning; unresolved test, platform, provider, security and licensing questions remain documented and unresolved (D-028) |
| Phase 3 planning package | Approved with corrections 2026-12-20 | Local loopback initial demo; seeded realistic sessions; no fake AI responses presented as genuine inference; routes `/`, `/chat/new`, `/chat/[id]`, `/graph`; existing settings modal retained; preserve all P1/P2 functionality; security/licensing restrictions maintained (D-030). Documents: `docs/product/OPENHARNESS-PRODUCT-SCOPE.md`, `docs/implementation/ARCHITECTURE-ADAPTATION-PLAN.md`, `docs/product/MVP-FEATURE-PRIORITY.md`, `docs/implementation/SECURITY-AND-DISTRIBUTION-PLAN.md`, `docs/implementation/OPENHARNESS-IMPLEMENTATION-ROADMAP.md` |
| OpenHarness application source | Phase 4 integrated on local branch `phase-4-integration` | LearnHarness v0.9.2 (`36068401`) merged with full 1,497-commit history as `e4186f23`; OpenHarness docs/design/assets preserved; AGPL `LICENSE` preserved; provenance in `docs/implementation/LEARNHARNESS-IMPORT-PROVENANCE.md`; isolated `demo:seed` harness added; CI credential guard added; no screen/UI/route implementation and no runtime source rewrite; not pushed |
| LearnHarness source | Read-only clone at `C:\Users\dhira\learnharness` | v0.9.2, commit `36068401b2eea463b955e7783ef20a6bb19dea66`, AGPL-3.0-only; only generated build artefacts and untracked `graphify-out/` differ from the clone |
| LearnHarness stack | Verified | Next.js 16.4 App Router (`proxy.ts`), React 19.2, Tailwind 4, Electron 44, TypeScript 5.6, npm/lockfile — milestone Next.js requirement already met; no migration proposed |
| Production verification | Windows integrated baseline pass with documented limits | `npm ci`, `plugins:setup`, `plugins:build-core`, `plugins:build-authoring`, typecheck, lint, build and `build-server` exit 0; standalone serves seeded APIs/home; seeded-profile, plugin host/core/external, provider offline, compression, demo/PDF and same-origin/capability guard probes passed; standalone excludes `data/`, auth/secrets and `.env`; official Windows `smoke-server.mjs` blocked by raw `--import` path (OH-008, unchanged); Linux not run |
| Test verification | Phase 2 findings unresolved; integrated Windows baseline recorded | Phase 2 clone suite: 520 files / 6,847 tests → 6,696 pass, 128 fail, 2 cancelled, 21 skipped; 26 records recovered on idle reruns; remaining 104 traced to Windows/platform/CRLF/symlink/CLI-fixture/test-seam causes; no confirmed web runtime defect; 2 Claude Code shutdown tests and safe-fetch DNS seam unresolved (`docs/rea/TEST-VERIFICATION.md`). Integrated Windows suite: 521 files / 7,594 dot records → 7,474 pass, 120 fail; failures match the known Windows/platform categories (symlink privilege, POSIX modes, raw Windows import paths, CRLF, missing Antigravity/Claude CLI fixtures, temp-env, path separators, load/shutdown); workflow-sensitive reruns after restoring upstream workflows left only known Windows failures; not green. Python skill tests: 61 ran, OK, 3 skipped. Seed self-check: 7/7 pass |
| Runtime/REA evidence | Used | 9 browser scenarios + bundle analysis: settings, golden graph (278 nodes/204 chains), chain interactions, teach/practice transcripts, ChatGPT pre-auth wiring, plugin enable and plugin-view state; 0 console/page/HTTP errors except minor fresh favicon 404 (`docs/rea/REA-INVESTIGATION.md`) |
| Graphify | Working (code-only graph) | 14,295 nodes, 42,044 edges, 431 communities; 98% extracted / 2% inferred; community labels placeholders (no LLM key) (`docs/rea/GRAPHIFY-FINDINGS.md`) |
| Capability map | Complete Phase 2 audit | 40+ rows with REUSE/MODIFY/ADD/EXCLUDE/UNKNOWN decisions (`docs/product/CORE-FUNCTIONALITY-MAP.md`); Phase 3 dispositions added in the product scope |
| Unresolved verification | Open, documented | Live model inference, real subscription login, Electron desktop, Antigravity ACP, Claude Code Windows cleanup, safe-fetch test seam, Linux-green suite, official Windows smoke tooling (`docs/rea/KNOWN-LIMITATIONS.md`) |
| Security posture | Local single-owner only | No user authentication/multi-user isolation; trusted unsandboxed plugins; pattern-based file guard; local plaintext credential file with warning; public deployment blocked by `docs/implementation/SECURITY-AND-DISTRIBUTION-PLAN.md` |
| Licensing | Preserved; legal review open | LearnHarness AGPL-3.0-only `LICENSE` and plugin/third-party notices preserved; provenance/modifications recorded; no relicense; legal review and public distribution/source-offer decision still required |
| Implementation | Phase 5 locked | No Phase 5 screen/UI/route/feature implementation until user accepts Phase 4 checkpoint and individually approves application wireframes; no unnecessary dependencies or architectural rewrites |
| Milestone admin | Open | Student-authored `PRODUCT-ASSUMPTIONS.md` still blank; inspiration proof not documented (original `Tech Week Sprint - Skill 60.pdf` not found locally for direct re-check), GitHub push/issues/Project, both-member commits and deadline confirmation (supplied 12 Oct 2026 date is past) remain team actions |

## Decisions awaiting user input

1. Explicitly accept or reject the Phase 4 foundation checkpoint (`docs/implementation/PHASE-4-EVIDENCE.md`); Phase 5 remains locked regardless until application wireframes are individually approved.
2. Approve or defer OH-008 (Windows `smoke-server.mjs` `pathToFileURL` fix) and confirm Linux/WSL verification availability.
3. Name the legal/licence review owner and decide public distribution/deployment posture.
4. Confirm final application page wireframes and design-system/font/legacy-theme decisions before any Phase 5 screen work.
5. Confirm milestone team ownership, deadline, GitHub remote/push, issues/Project, student-authored assumptions and qualifying inspiration evidence.

## Next action

Review the Active Conversation preview (`design/preview/active-conversation.html`, `design/review/oh-active-*.png`, `docs/design/screens/ACTIVE-CONVERSATION.md`) and give explicit screen approval or requested revisions. Do not advance to Teaching / Explanation or Phase 5 until Active Conversation is approved and the Phase 4 checkpoint is separately accepted. Phase 5 remains locked.
