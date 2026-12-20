# OpenHarness — Implementation Roadmap

**Status:** Phase 3 planning deliverable — **awaiting user approval**. Planning only; no source, dependency, route, build or deployment change is authorised by this document.
**Date:** 2026-12-20
**Related plans:** `docs/product/OPENHARNESS-PRODUCT-SCOPE.md`, `docs/implementation/ARCHITECTURE-ADAPTATION-PLAN.md`, `docs/product/MVP-FEATURE-PRIORITY.md`, `docs/implementation/SECURITY-AND-DISTRIBUTION-PLAN.md`.

## 1. Roadmap principles

- Preserve the verified LearnHarness engine; adapt presentation, entry points and demo data in bounded changes.
- One working application in the OpenHarness repository, not a parallel mock.
- Milestone P0 first; P1 capabilities preserved and regression-checked; P2 post-MVP work is planned, not silently dropped.
- Every phase ends with evidence and an explicit user checkpoint. No automatic advancement.
- Unresolved Phase 2 issues remain documented as open; no phase may claim them resolved without new evidence.
- No calendar commitment is made until the milestone deadline discrepancy is resolved (supplied PDF says 12 October 2026, already past relative to 20 December 2026).

## 2. Phase sequence and gates

| Phase | Objective | Allowed work | Key deliverables | Exit gate |
|---|---|---|---|---|
| **3 (current)** | Product/technical planning | Docs only | This package + scope/priority/security/architecture plans; synchronized state/decision log | **User approves Phase 3 plan** |
| **4** | Foundation and integration | Approved source import, baseline setup, isolated demo seed, verification tooling; **no feature redesign** | Working OpenHarness repo app base; provenance/licence; Linux/Windows verification baseline; seed harness; preserved plugin/provider architecture | Foundation checkpoint: build/typecheck/lint/install/plugin staging pass; no removed capability; known failures documented; user accepts |
| **5** | Feature adaptation | Approved P0 UI/routes/branding/seed/demo adaptation; P1 preservation | Landing, app shell/new chat, active conversation, graph, settings/provider surface, monochrome brand/tokens, seeded demo profile, responsive shell | Feature checkpoint: P0 acceptance criteria met; no engine contract changes; user accepts |
| **6** | QA and polish | Fix defects within approved scope; responsive/a11y/security/regression checks | QA report with evidence, screenshots, commands/results, known limitations | QA report accepted |
| **7** | Milestone preparation | Docs, GitHub evidence, student-owned materials, presentation/demo | README/setup/demo, issues/project, student-authored assumptions, presentation, both-member commits | Final milestone review accepted |

**Phase 4 must not begin until the user explicitly approves this Phase 3 package.** Public deployment remains blocked after Phase 7 unless the security/distribution gates are separately met.

## 3. Phase 4 — Foundation and integration

### Objective
Make the OpenHarness repository the single, buildable application base derived from LearnHarness, with provenance and a trustworthy verification baseline — before visual adaptation.

### Work items

| ID | Task | Owner role | Priority | Dependencies | Acceptance evidence |
|---|---|---|---|---|---|
| OH-001 | Approve/record integration approach; create integration branch; produce exact import manifest and reconcile root/docs files | Team lead + OpenCode | P0 | Phase 3 approval | Manifest reviewed; OpenHarness docs/design preserved; LearnHarness clone untouched |
| OH-002 | Import LearnHarness runtime base at `36068401` (app/components/src/lib/plugins/examples/config/tests/scripts/electron/public) without behavioural rewrite | OpenCode | P0 | OH-001 | App tree present; diff/review shows no overwrite of product docs/assets; source commit recorded |
| OH-003 | Licence/provenance hygiene: preserve `LICENSE` AGPL-3.0-only, notices, upstream commit, modification record; add third-party notice location | Team lead + OpenCode | P0 | OH-002 | LICENSE/NOTICE/provenance files present; repo has no conflicting licence claim; legal review owner named |
| OH-004 | Clean install and plugin staging in the integrated repo | OpenCode | P0 | OH-002 | `npm ci`, `plugins:setup`, `plugins:build-core` results recorded; 5 core plugins staged; no new dependency upgrades |
| OH-005 | Verification baseline: typecheck, lint, build, standalone packaging, test/smoke run on Linux/WSL; Windows results documented separately | OpenCode + team | P0 | OH-004 | Exact commands/output recorded; failures categorized, not hidden; no claim of a green suite unless actually green |
| OH-006 | Seed/demo-profile harness: script copies approved golden fixtures to a caller-specified isolated `LH_DATA_DIR`; reset/documented; refuses accidental real-profile overwrite | OpenCode | P0 | OH-002 | Script runs against throwaway dir; seeded chats/graph/jobs/settings load through normal APIs; real data untouched |
| OH-007 | Preserve plugin/provider/Electron architecture; verify core plugin host and same-origin guards still pass on integrated base | OpenCode | P0 | OH-004/005 | Core plugin smoke/direct checks and guard probes recorded; no sandbox/auth claim added |
| OH-008 | Optional approved tooling fix: `pathToFileURL` handling in `smoke-server.mjs`/verification scripts; cross-platform test invocation | OpenCode | P1 | OH-005; user approval | Official smoke can launch on Windows; still rerun on Linux; known failures re-tested not assumed fixed |
| OH-009 | CI/quality scaffolding using existing tools only (no dependency upgrade): install, plugin staging, typecheck, lint, build, documented test/smoke stage | Team + OpenCode | P0 | OH-004/005 | CI config/commands reviewed; required checks visible; secret scan step included if available without new deps |

**Phase 4 explicit non-goals:** landing page, visual restyle, route move, new features, provider auth changes, test-suite rewrites, plugin sandboxing, database/auth introduction.

## 4. Phase 5 — Feature adaptation (P0)

Ordered to establish brand/tokens first, then routes, then screens, then demo data, then preserved surfaces.

| ID | Task | Owner role | Priority | Dependencies | Acceptance evidence |
|---|---|---|---|---|---|
| OH-010 | Implement OpenHarness brand foundation: logo/wordmark/favicons, font assets/licences, token bridge, monochrome theme preset, CSS-only motion/reduced motion | UI/UX + OpenCode | P0 | Phase 4 checkpoint; font decision | App-wide monochrome baseline; logo/fonts load; status/error/focus distinguishable; theme engine preserved; reduced-motion verified |
| OH-011 | Route/navigation split: landing at `/`, graph home moved to `/graph`, CTA to `/chat/new`, update home/back links; `/settings` modal retained | OpenCode | P0 | OH-010 | Route probes and link audit pass; `/chat/*`, `/plugins/*`, `/api/*` preserved; no dead home links |
| OH-012 | Landing page implementation from approved Phase 1 design with verified copy only; responsive header/hero/sections/footer; source/licence link plan | UI/UX + OpenCode | P0 | OH-010/011 | 1440/1024/768/390 pass; no placeholder capability claims; CTA works; no console/network errors; assets licensed/optimised |
| OH-013 | App shell/new-chat adaptation: sidebar/history/nav, topbar, empty state, composer, attachments/dictation/model affordances as supported, mobile drawer | UI/UX + OpenCode | P0 | OH-010/011 | Real seeded sessions/history; drawer/focus/scrim works; composer states honest; responsive; no dead controls |
| OH-014 | Active conversation adaptation: transcript, messages, markdown/code, tool/thinking/job/visual/PDF/plan/question/practice cards, stopped/error/retry/empty states | OpenCode + UI/UX | P0 | OH-013 | Golden teach/practice fixtures render through real components; no hidden chain-of-thought; message actions/state semantics preserved; responsive and accessible |
| OH-015 | Knowledge graph adaptation at `/graph`: monochrome canvas palette, controls, chain table, search/expand/sort, responsive/touch | OpenCode + UI/UX | P0 | OH-010/011 | Seeded 278-node/204-chain graph interactions pass; contrast checked; no console/page errors; layout usable at 768/390 |
| OH-016 | Settings/provider surface adaptation: shell + General/Appearance/Agent/Core plugins sections, responsive; provider access categories honest; no fake login/keys | UI/UX + OpenCode | P0 | OH-010 | Dialog focus/escape/return; sections render; provider categories distinct; all existing sections preserved; no network auth attempted |
| OH-017 | Seeded demo data integration into UI: labelled demo history/session/graph/jobs; reset script wired to docs; no secrets | OpenCode | P0 | OH-006/013/014/015 | Fresh demo profile loads consistently after reset; no fixture writes to default profile; screenshots/demo script reproducible |
| OH-018 | Preserved surfaces inherit shell/tokens: plugin manager/view, advanced settings, secondary dialogs; optional context panel if approved | OpenCode + UI/UX | P1/P0 for plugin shell | OH-010/011 | No visual breakage in plugin view/advanced sections; plugin route still renders; no functionality removed |
| OH-019 | Responsive/a11y adjustments across adapted surfaces (breakpoints, focus traps, touch targets, table/code overflow, reduced motion) | UI/UX + OpenCode | P0 | OH-012–018 | 1440/1024/768/390 checks and keyboard path recorded; focus/return/escape correct; contrast/reduced-motion pass |

**Phase 5 explicit non-goals:** live provider/subscription login, Electron build, plugin/code sandbox, public deployment, new learning engine features, full restyle of every advanced screen beyond tokens/inheritance.

## 5. Phase 6 — QA and polish

| ID | Task | Owner role | Priority | Dependencies | Acceptance evidence |
|---|---|---|---|---|---|
| OH-020 | Functional regression: seeded conversation open/read, new-chat states, graph interactions, settings/theme, plugin view, Markdown export, API guards | OpenCode + QA | P0 | Phase 5 checkpoint | Tested flows and exact results recorded; no dead buttons/fake states; known limitations listed |
| OH-021 | Responsive visual QA at 1440/1024/768/390 for landing, new chat, active chat, graph, settings, plugin shell | UI/UX + QA | P0 | OH-019 | Screenshots/checks show no overflow, clipping, broken images or unusable controls |
| OH-022 | Accessibility QA: keyboard-only, focus order/traps/return, labels, landmarks, contrast, reduced motion, 200% zoom if practical | QA + OpenCode | P0 | OH-019 | Findings fixed or documented; no colour-only semantics; limitations (screen reader/non-Chrome) stated |
| OH-023 | Security baseline for local MVP: bind loopback, isolated data/auth, secret scan, no demo keys, guard probes, plugin defaults restricted/disabled, no public-deployment claim | Team + OpenCode | P0 | OH-017 | Evidence recorded; unresolved Phase 2 security gaps still documented; no overclaim |
| OH-024 | Build/performance/asset QA: typecheck/lint/build/build-server, standalone payload exclusion, landing asset weight, graph/chat responsiveness, browser console/network | OpenCode | P0 | OH-020 | Commands/results recorded; no data/auth leak in payload; no unaddressed console/page errors |
| OH-025 | QA report + updated known limitations; Phase 6 checkpoint package | Team + OpenCode | P0 | OH-020–024 | Report accepted by user; unresolved items visible |

## 6. Phase 7 — Milestone preparation

| ID | Task | Owner role | Priority | Dependencies | Acceptance evidence |
|---|---|---|---|---|---|
| OH-026 | README/setup/demo path: install, seed/reset, run, test/build, known limitations, architecture summary, licence/source link | Team + OpenCode | P0 | QA accepted | A new person can run the seeded demo from docs; commands accurate |
| OH-027 | GitHub Issues and Project/task plan with descriptions, outcomes, assignees, priority; link to roadmap IDs | Students | P0 | Phase 3 approval | Issues/project exist with owners and status; both team members represented |
| OH-028 | Student-owned milestone documents: complete `PRODUCT-ASSUMPTIONS.md`, verify inspiration source, confirm deadline with instructor | Students | P0 | — | Student-authored assumptions (no AI text); qualifying source documented; deadline confirmed |
| OH-029 | Presentation and live demo rehearsal; screenshots; both-member meaningful commits; final milestone review | Students + team | P0 | OH-026–028 | Working MVP demo rehearsed; commit history shows both members; final review accepted |

## 7. Backlog issue seeds (for GitHub after approval)

These are proposed issue IDs/titles; create them only in Phase 7 or when the team sets up the project board, with real assignees and estimates.

| Issue | Title | Phase | Priority |
|---|---|---|---|
| OH-001 | Record LearnHarness import/provenance and integration manifest | 4 | P0 |
| OH-002 | Import LearnHarness application base into OpenHarness repo | 4 | P0 |
| OH-003 | Preserve AGPL licence, notices and third-party attribution | 4 | P0 |
| OH-004 | Install, stage plugins and record baseline checks | 4 | P0 |
| OH-005 | Run Linux/WSL test, build and smoke baseline; document Windows gaps | 4 | P0 |
| OH-006 | Add isolated seeded demo profile and reset path | 4 | P0 |
| OH-007 | Verify plugin host and capability guards on integrated base | 4 | P0 |
| OH-008 | Fix Windows ESM path handling in smoke/verification scripts (optional approved) | 4 | P1 |
| OH-009 | Add CI quality gates using existing tooling | 4 | P0 |
| OH-010 | Implement OpenHarness brand, monochrome tokens, fonts and motion | 5 | P0 |
| OH-011 | Split routes: landing `/`, graph `/graph`, workspace links | 5 | P0 |
| OH-012 | Build responsive public landing page with verified copy | 5 | P0 |
| OH-013 | Restyle app shell and new-chat workspace | 5 | P0 |
| OH-014 | Adapt active conversation and learning-workflow cards/states | 5 | P0 |
| OH-015 | Restyle knowledge graph at `/graph` and responsive controls | 5 | P0 |
| OH-016 | Adapt settings and provider access surfaces honestly | 5 | P0 |
| OH-017 | Wire seeded demo data into UI and demo labels | 5 | P0 |
| OH-018 | Apply shell/tokens to plugin and advanced surfaces | 5 | P1 |
| OH-019 | Responsive and accessibility adaptation | 5 | P0 |
| OH-020 | Functional regression pass on seeded demo | 6 | P0 |
| OH-021 | Responsive visual QA at four widths | 6 | P0 |
| OH-022 | Accessibility, keyboard and reduced-motion QA | 6 | P0 |
| OH-023 | Local MVP security baseline and secret scan | 6 | P0 |
| OH-024 | Build, payload and performance/asset QA | 6 | P0 |
| OH-025 | Publish QA report and updated limitations | 6 | P0 |
| OH-026 | Write README, setup and demo instructions | 7 | P0 |
| OH-027 | Create GitHub Issues/Project with owners and priorities | 7 | P0 |
| OH-028 | Complete student-authored assumptions, inspiration proof and deadline confirmation | 7 | P0 |
| OH-029 | Prepare presentation, rehearse demo and final review | 7 | P0 |
| OH-030 | Post-MVP: verify live BYOK/local model turns | Post-MVP | P2 |
| OH-031 | Post-MVP: complete subscription/Claude Code/Antigravity verification | Post-MVP | P2 |
| OH-032 | Post-MVP: plugin/code sandbox and public-deployment security programme | Post-MVP | P2 (P0 if public hosting) |
| OH-033 | Post-MVP: Linux-green suite and Windows tooling fixes | Post-MVP | P2 |
| OH-034 | Post-MVP: polish advanced settings/plugins/context and remaining screens | Post-MVP | P2 |

## 8. Verification matrix by phase

| Check | Phase 4 | Phase 5 | Phase 6 |
|---|---|---|---|
| `npm ci` / plugin setup / core staging | Required | Re-run | Re-run before final |
| `npx tsc --noEmit`, `npx eslint .` | Required | Required | Required |
| Full test suite on Linux/WSL | Baseline + triage | Regression run | Final regression; known failures documented |
| `npm run build` + `scripts/build-server.mjs` | Required | Required | Required |
| Official `smoke-server.mjs --isolated` | Linux/WSL; Windows if OH-008 approved | Re-run | Final |
| Seed/reset reproducibility | Required | Required | Required |
| Route/link probes (`/`, `/graph`, `/chat/*`, `/settings`, plugin view, `/api/*`) | — | Required | Required |
| Browser checks 1440/1024/768/390, console/network | — | Required | Required + screenshots |
| Keyboard/focus/reduced-motion/contrast | — | Spot-check | Required |
| Secret scan + standalone payload exclusion | Required | Required | Required |
| Origin/capability guard probes | Required | Required | Required |

No new test dependency is assumed. Use available tooling/headless Chrome or approved scripts; dependency additions require separate approval.

## 9. Effort and sequencing rationale

- **Foundation before visuals:** avoids restyling a tree that is not the final repository base and avoids losing licence/provenance.
- **Tokens before screens:** a monochrome token layer applied late causes repeated rework and hard-coded colour regressions.
- **Route split before screens:** landing `/` and graph `/graph` change navigation; do it before detailed screen QA.
- **Seed before conversation/graph QA:** real fixtures make the demo reproducible and avoid fake data branches.
- **Settings near the end:** large surface, lower demo risk; core sections only for P0.
- **QA last, but security/secret hygiene continuous.**
- **Relative effort:** MVP-01/02 (L), brand+landing (L), shell+conversation (L), graph (M–L), settings (M–L), QA (M). No calendar dates until deadline confirmed.

## 10. Risks, rollback and guardrails

| Risk | Guardrail |
|---|---|
| Import overwrites OpenHarness docs/design or license | OH-001 manifest + branch diff review; clone untouched; preserve LICENSE/NOTICE |
| Engine regression from styling/route work | Presentation-only rule; run fixture/API/guard regression at every checkpoint |
| Token/theme migration breaks semantics | Inventory hard-coded colours; test error/success/focus/selection/graph contrast |
| Seed data contaminates real profile | Dedicated `LH_DATA_DIR`; script refuses default overwrite; reset test |
| Route move breaks links | Link audit + browser/deep-link checks |
| Windows-only verification creates false confidence | Linux/WSL required for suite/smoke; Windows findings retained |
| Scope creep into P1/P2 restyle | P0 acceptance gate; P1 inherits tokens and stays functional; polish backlog |
| Public demo exposes unauthenticated app | Keep loopback/local; public hosting requires security programme first |
| AGPL obligations missed | Licence/provenance task P0; legal review before public release |
| Milestone deadline mismatch | Confirm with instructor before committing to schedule |

**Rollback:** integration/adaptation occurs on branches with checkpoint commits; do not delete the original LearnHarness clone or OpenHarness planning artefacts; each phase's UI changes can be reverted without schema/store migration because MVP adds no destructive persistence change.

## 11. Decisions requiring user input

| # | Decision | Options | Recommendation |
|---|---|---|---|
| 1 | Approve the Phase 3 package | Approve / request revisions | Approve after review; no implementation until then |
| 2 | Repository integration | Import base into OpenHarness (A) / sibling (B) / subtree (C) | **A — import as single base** |
| 3 | Demo hosting | Local loopback / public URL | **Local loopback for milestone**; public triggers security blockers |
| 4 | Offline send demo | Seeded sessions only / labelled local stub via custom endpoint / fake in-component mock | **Seeded only**; local stub only if evaluators need a send |
| 5 | Routes/nav | Landing `/`, graph `/graph`, `/chat/*` unchanged, settings modal / other | **Recommended route map**; Docs anchor in MVP |
| 6 | Demo capability visibility | P0 list above / add more preserved surfaces to demo | **P0 list**; preserve everything else |
| 7 | Licence/public distribution | Public repo + AGPL compliance now / private milestone only | Public repo + notices now; legal sign-off before public deployment |
| 8 | Verification environment | Linux/WSL available / Windows-only acceptance | **Linux/WSL for suite/smoke**; Windows limitations documented |
| 9 | Team/milestone admin | Confirm deadline, owners, GitHub Project, inspiration proof, student assumptions | Student-owned; required for milestone |

## 12. Approval gate

This roadmap is a plan, not authorisation. On user approval of the Phase 3 package (for example, an explicit statement such as **`PHASE 3 APPROVED — PROCEED TO PHASE 4`**), Phase 4 may begin with OH-001 and stop at the foundation checkpoint. Until then:

- do not modify application source;
- do not install or upgrade dependencies;
- do not remove or rewrite LearnHarness functionality;
- do not begin UI implementation or Phase 4;
- do not deploy publicly.

**STOP — await explicit user approval.**
