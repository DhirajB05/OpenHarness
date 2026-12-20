# OpenHarness — MVP Feature Priority

**Status:** Phase 3 planning deliverable — **awaiting user approval**. Planning only; no source or dependencies changed.
**Date:** 2026-12-20
**Sources:** `docs/product/OPENHARNESS-PRODUCT-SCOPE.md`, `docs/implementation/ARCHITECTURE-ADAPTATION-PLAN.md`, `docs/product/CORE-FUNCTIONALITY-MAP.md`, `docs/rea/KNOWN-LIMITATIONS.md`.

## 1. Priority definitions

| Tier | Meaning |
|---|---|
| **P0 — Milestone MVP gate** | Must be implemented, integrated and demonstrated for milestone acceptance. Dummy/seeded data is allowed and expected; live providers are not required. |
| **P1 — Preserve and verify** | Existing LearnHarness capability remains in the codebase and must not be deleted or regressed. It may inherit OpenHarness tokens/shell automatically; full restyle, live verification or demo coverage is not an MVP acceptance blocker. |
| **P2 — Post-MVP product work** | Product-vision capability to polish, verify or extend after the milestone: live providers/subscriptions, advanced workflows/plugins, Electron, etc. Not dropped. |
| **P3 — Excluded / deferred** | Explicitly outside the MVP and not currently present or not planned soon: collaboration/sharing, billing/quota, localization, multi-user auth/public deployment hardening. |

**Non-negotiable:** P1/P2/P3 never authorise removal of working LearnHarness functionality. Deferred means "not demonstrated/not polished for this milestone", not "unsupported" or "deleted".

## 2. Product vision vs milestone MVP

| Dimension | OpenHarness product vision | Initial milestone MVP |
|---|---|---|
| Goal | Complete open learning/reasoning environment | Working, visually distinct web-first MVP proving the core product idea |
| Capabilities | Full learning loop, graph, research/tools, providers/access modes, local-first, plugins | Landing + workspace + seeded teach/practice conversations + interactive graph + settings/provider surface + brand/responsive |
| Data | User-owned persistent data; live provider use | Isolated seeded demo profile from real fixtures; no secrets |
| Providers | Official subscription routes where supported, BYOK, hosted open-weight and local endpoints | Honest provider configuration surfaces/status; no live sign-in or inference required |
| Platform | Web-first, Electron source preserved | Web app only; Electron deferred |
| Security | Local-first now; public multi-user deployment only after security/licence gates | Local-only loopback demo; existing guards retained; no public deployment claim |
| Evidence | Product capability verified before claimed | Demo works from real data/engine paths; unresolved Phase 2 gaps stay documented |

## 3. P0 — MVP feature priorities (ordered)

| ID | MVP deliverable | Reuses / adds | Acceptance criterion (observable) | Depends on | Effort |
|---|---|---|---|---|---|
| **MVP-01** | Integrate LearnHarness as the single application base with licence/provenance | Reuse source/tests/scripts/plugins/Electron source; add provenance + import manifest | App builds/typechecks/lints from OpenHarness repo; OpenHarness docs/design/assets intact; `LICENSE` and upstream commit recorded; no feature deleted | Phase 3 approval; integration decision | L |
| **MVP-02** | Establish reliable verification baseline | Reuse existing checks; run on Linux/WSL | Install, plugin setup/staging, typecheck, lint, production build, standalone packaging and documented test/smoke baseline recorded with exact results. Known Windows failures remain documented; unresolved tests not called green | MVP-01 | M |
| **MVP-03** | OpenHarness brand, tokens, monochrome theme preset and motion CSS | Reuse theme engine; add logo/assets/fonts/tokens/preset | App renders in approved monochrome editorial system; logo/wordmark/illustration in place; status/error/focus remain distinguishable in grayscale; reduced-motion path works; theme mechanism preserved | MVP-01; font/licence decision | M |
| **MVP-04** | Route split and navigation | Add landing `/`; reuse `/chat/new`, `/chat/[id]`; move graph home to `/graph`; keep `/settings` modal redirect and `/api/*` | `/` is landing; CTA reaches `/chat/new`; `/graph` loads graph home; links/back links no longer point to old home; plugin view and deep links still work | MVP-02/03 | S–M |
| **MVP-05** | Public landing page with verified copy | Add page from approved Phase 1 design; reuse brand assets | Desktop/tablet/mobile landing matches approved structure, no placeholder claims, primary CTA works, no horizontal overflow/console errors; verified capability copy only | MVP-03/04 | M–L |
| **MVP-06** | Seeded demo profile and reset path | Reuse golden fixtures/stores; add seed script + demo labels | A dedicated throwaway `LH_DATA_DIR` contains seeded chats, graph, jobs/settings without touching real data or git; app loads it through normal APIs; reset documented | MVP-01 | S–M |
| **MVP-07** | App shell and new-chat adaptation | Reuse sidebar/history/composer/new-chat; restyle and add responsive behaviour | Sidebar/history/nav work with seeded sessions; mobile drawer + focus/scrim works; new-chat empty state/composer states are real, accessible and responsive; no dead controls or fake uploads | MVP-03/04/06 | M–L |
| **MVP-08** | Active conversation and learning-workflow presentation | Reuse real transcript + cards; restyle only | Seeded teach and practice sessions render through real components: plan, diagnosis/question, practice, tool/thinking, compaction, research/job, visual/PDF/demo cards, message actions; stopped/error/empty/unavailable states are honest; no hidden chain-of-thought exposed | MVP-03/07 | L |
| **MVP-09** | Knowledge graph workspace | Reuse graph view/canvas/chain table; move route; monochrome restyle | Seeded 278-node/204-chain graph renders at `/graph`; search, cluster expand, sort and return-to-canvas work; responsive controls/table usable; zero console/page errors; contrast checked | MVP-03/04/06 | M–L |
| **MVP-10** | Settings and model/provider surface adaptation | Reuse settings dialog/sections; restyle MVP-critical sections; honest labels | Settings opens/closes with focus return; General/Appearance/Agent/Core plugins sections usable/responsive; provider categories (subscription, BYOK, CLI/Antigravity, custom/local) are visibly distinct; no fake connection; all existing sections preserved | MVP-03 | M–L |
| **MVP-11** | Responsive, accessibility and state QA | Reuse keyboard/ARIA/testids; add responsive fixes | 1440/1024/768/390 checks pass for landing, new chat, active chat, graph, settings; keyboard/focus/escape/return verified; contrast/reduced motion verified; failures recorded with evidence | MVP-04–10 | M |
| **MVP-12** | Regression, build and security-baseline checks | Reuse tests/build/smoke/guard checks | Typecheck/lint/build/build-server pass; isolated seed does not leak secrets; origin/capability guard probes still 403/200 as designed; fixture/API/export/plugin-view checks pass; known limitations re-stated, not hidden | MVP-01–11 | M |
| **MVP-13** | Milestone evidence and demo readiness | Reuse product; add README/demo docs/presentation; project admin by students | README/setup/demo path accurate; GitHub issues/project and ownership exist; student-authored `PRODUCT-ASSUMPTIONS.md` completed; inspiration source verified; both team members have meaningful commits; working demo rehearsed | All P0; team inputs | M |

**Scope note:** `MVP-08` covers diagnosis, plan, teaching, practice and question mechanics as visible data-backed workflows using golden sessions. It does **not** claim live generation; that remains P2. Research/job/visual/PDF cards are visible renderings of seeded data, not live worker execution.

## 4. Which capabilities can be demonstrated with mock/seeded data

"Seeded demo" means the real app UI/API reads an isolated copy of approved fixture data. No production component is replaced with a mock implementation.

| Capability | Demo-able with seeded data? | What the MVP can show | What it must not claim / cannot show | Tier for MVP |
|---|---|---|---|---|
| Conversation lifecycle & history | **Partial** | Seeded sessions in sidebar/history, openable conversation, new-chat shell, composer states, Markdown export API; creating/renaming/deleting test sessions against throwaway store where UI supports | Live model streaming/sending, live stop/retry/steer; full history actions if not exercised | **P0** (render/nav); live send P2 |
| Compaction | **Yes (display)** | Seeded golden compaction dividers/reattachment | Live summarisation | P0 display |
| Learning diagnosis (prober) | **Yes (display)** | Seeded probe-done, answered cards, confidence rail, coverage ring | Live diagnostic questioning | P0 display |
| Learning plan | **Yes (display)** | Seeded Mermaid/plan chip/nodes/phase dividers | Live plan generation/adaptation | P0 display |
| Teaching / explanation | **Yes (display)** | Seeded full teach lesson through real transcript/components | Live model teaching/tool execution | P0 display |
| Practice / assessment | **Yes (display/interaction if fixture supports)** | Seeded practice Problem cards, `YOUR THINKING`, dismissed state, Next problem UI, graph context | Live grading, adaptive problem choice | P0 display |
| Question mechanics | **Yes (display)** | Seeded answer/dismiss/confidence UI | Live plugin question host flow | P0 display |
| Knowledge graph & visualisation | **Yes (interactive)** | Real seeded graph canvas, search, cluster expand, sort, chain table, context counts | Live extraction/updates, frame-rate guarantee | P0 |
| Side questions | **No/weak** | Possibly UI entry points only; golden side-chat list was empty | Live side answer | P1 |
| Steering, abort, retry | **Partial (states only)** | Seeded aborted/job state where present; source UI controls | Live abort/steer/retry during generation | P1 |
| Extraction pipeline / coverage updates | **No** | Existing fixture graph/ledger as static data | Live extraction from new sessions | P1 |
| Notes import / document extraction | **No** | Import surface if retained/visible | Actual upload/parse/import execution and PDF extraction | P1 |
| Research / background jobs | **Partial (display)** | Seeded job cards/badges and `/api/jobs?chatId=…` read model | Live researcher/demo/visual/PDF worker execution | P0 display only; live P2 |
| Visual / interactive learning, PDF figures, learner images | **Partial (display)** | Seeded visual/PDF brief/demo/Mermaid cards render | Live generation/annotation/snapshot | P0 display; live P2 |
| Code / problem-solving plugin | **Technically yes via real enable toggles, but not MVP demo** | Plugin listed in Core plugins; plugin view shell | Unsandboxed local code execution; do not present as safe or enable in public demo | P1 (preserve); P2 demo/polish |
| Plugin document conversion | **No** | None | Runtime conversion | P1 |
| Context / attachments | **Partial (UI only)** | Real attachment affordance with honest browser paste-path limitation; chips where data exists | General file upload/drag-drop in browser; reading arbitrary host paths from web demo | P1 (preserve UI); upload parity is future scope |
| Settings & preferences | **Yes** | Isolated profile reads/writes settings, theme selection, plugin enable/disable; all sections preserved | Multi-user settings, cloud sync | P0 critical sections; full-section polish P1 |
| Themes & appearance | **Yes** | Switch OpenHarness monochrome appearance/default; theme mechanism | Colour-preset product direction (legacy preserved, not promoted) | P0 |
| Model/provider catalog & BYOK settings | **Partial** | 41 provider entries render; app can show configured/unconfigured status; key UI on throwaway profile without real secrets | Any real model request or verified key behaviour | P0 surface; live P2 |
| Subscription connections | **UI only** | Available/unconnected controls and honest explanation | Real login, token use, desktop credential storage | P1; live P2 |
| Claude Code CLI / Antigravity ACP | **UI only** | Settings rows/disabled defaults | Live CLI/ACP usage, Windows cleanup correctness | P1; live P2 |
| Custom/local OpenAI-compatible endpoint | **Config only** | Endpoint configuration form on throwaway profile | Real local model unless user supplies one | P1; optional deterministic stub decision below |
| Dictation / web search | **UI only** | Engine/key rows in settings; composer dictation control | Transcription or live search | P1; live P2 |
| Plugin host & core plugins | **Yes (real lifecycle)** | List 5 core plugins, enable/disable on throwaway profile, view plugin assets/unavailable view state | Community plugin trust/safety, sandboxing | P1 (preserve/verify); optional P0 smoke not necessary in demo |
| Session memory tools / file-context tools / safe-fetch | **No** | None | Live agent tool execution; security guarantees | P1/P2 |
| Session Markdown export | **Yes (API)** | Download/export seeded session via existing endpoint | Formatting parity for every variant | P1/P0 API check |
| Activity / errors / observability | **Partial** | Seed/local activity, error/toast/empty states | External telemetry/crash reporting (absent) | P1 |
| Security guards | **Yes (probe)** | Same-origin/capability guard 403/200 checks; isolated demo data | Authentication, multi-user isolation, sandbox/encryption claims | P0 baseline check |
| Keyboard shortcuts / accessibility | **Partial** | Real keybindings/cheat sheet and a11y semantics; new responsive/focus QA | Full screen-reader/localization coverage | P0 new-screen QA; deeper P1 |
| Learner onboarding / accounts | **No** | Landing → new-chat; empty state | Login/accounts/guest mode (none exist) | Deferred |
| Landing, brand, responsive, dummy seed, motion | **N/A — new P0 work** | Full landing, restyled shell/chat/graph/settings, seeded profile | — | **P0** |
| Electron desktop shell | **No** | None | Desktop packaging/subscription storage | P2 |

## 5. P1 — Preserve and verify (no deletion)

During Phase 4–6, the following remain in the integrated codebase and must not regress:

- conversation lifecycle engine, side questions, steering/abort/retry, compaction, Markdown export;
- learner diagnosis/plan/teaching/practice tool contracts and prompts;
- graph schema, extraction/coverage modules, notes import, session memory, file/context tools and safe-fetch guard;
- background job runner and research/visual/demo/PDF subagents;
- model catalog/BYOK/key handling, subscription adapters, Claude Code CLI, Antigravity ACP, custom/local endpoints;
- dictation and web-search adapters/settings;
- plugin host/API v1, five core plugins, community restriction and examples;
- theme engine/legacy presets, keyboard shortcuts, activity/error surfaces, origin/capability guards;
- Electron source plus desktop tests/scripts (preserved, not run in web MVP).

Verification required at integration: TypeScript/lint/build stay green; platform-applicable test coverage of these areas is run and recorded; known failures from Phase 2 are not silently dropped. Polish/demo of these surfaces is post-MVP.

## 6. P2 — Post-MVP product work (from product vision)

1. Live model/provider verification with real throwaway BYOK/local credentials, including streaming and tool turns.
2. Complete and verify subscription sign-in flows (ChatGPT, Copilot, xAI) in web and Electron, subject to provider terms and real-account tests.
3. Verify Claude Code CLI turns (Linux/Windows cleanup), Antigravity ACP on a supported host, dictation and web search.
4. Restyle remaining advanced settings sections, plugin surfaces, side questions/context panel and secondary dialogs.
5. Live extraction/coverage, notes import, background workers, visual/PDF generation, plugin document conversion and code-plugin sandbox design.
6. Linux-green full test suite and fix real defects surfaced there; fix Windows-only tooling (`smoke-server`, raw ESM paths) when scoped.
7. Electron desktop build verification and packaging if desktop becomes a target.
8. Canvas performance profiling on large graphs; broader browser/assistive-technology testing.

## 7. Excluded / deferred from MVP

| Item | Status | Rationale |
|---|---|---|
| Public deployment hardening, user auth/multi-user tenancy | **Not in MVP** unless the demo will be publicly hosted | Local loopback demo avoids public attack surface; if hosted publicly these become P0 (see security plan) |
| Plugin/code-execution sandboxing | **Not in MVP** | Separate security project; local demo keeps community mode restricted/core plugins disabled by default |
| Credential encryption/vault | **Not in MVP** | No real secrets in demo; required before hosted multi-user/public claims |
| Collaboration/sharing, app billing/quotas, localization | **Excluded** | Not present in LearnHarness; would be new product scope |
| Electron packaging/demo | **Deferred** | Web-first decision |
| Full restyle of every advanced settings/plugin/secondary surface | **Deferred to P2** | Core screens gate the MVP; tokens keep app coherent |
| Broad dependency upgrades/removals, architecture rewrite | **Not authorised** | No evidence need; seven unreferenced deps preserved until a build check |

## 8. Offline-interaction decision (important trade-off)

The milestone does not require backend/API integration, but the app's real send button needs a configured model. Three options for the demo:

| Option | Pros | Cons | Recommendation |
|---|---|---|---|
| A. Seeded sessions only; no new model turn in demo | Zero fake behaviour; honest; uses real APIs/UI | "New chat → send" flow stops at configured-key CTA/error | **Default recommended** for milestone unless evaluators require a live send |
| B. Add an explicit deterministic local stub through the existing custom OpenAI-compatible endpoint | Real send/stream UI path works offline; no fake branch in engine; clearly labelled demo | Requires running a separate stub process and configuring endpoint; generated "lesson" is scripted, not real learning | Acceptable optional enhancement if user approves |
| C. Inject mock responses inside chat/components | Looks simple | Damages architecture, risks fake capability claims, duplicates engine | **Reject** |

## 9. Milestone compliance priorities (outside app code)

P0 also includes project evidence the milestone explicitly requires. These are **student/team-owned**, not agent-authored:

- Complete `PRODUCT-ASSUMPTIONS.md` (currently blank; must remain student-written).
- Verify and document a qualifying product inspiration source (Product Hunt / Antler India / Y Combinator) per the milestone rule.
- Create GitHub Issues and a Project/task board with descriptions, outcomes, assignees and priority; ensure both team members make meaningful commits.
- Clarify the milestone date: the supplied PDF lists 12 October 2026, already past relative to the project date (20 December 2026). Confirm the applicable deadline with the instructor before committing to a schedule.
- Prepare final presentation/live demo and README after QA.

## 10. Trade-offs

- **Depth vs breadth:** making every inherited surface pixel-perfect would risk missing the milestone. Focus on the demo-critical path; keep all code and tokens broad.
- **Honesty vs demo smoothness:** showing a real model turn is more impressive but needs a provider key or clearly labelled stub. Seeded sessions are honest and already demonstrate the differentiators (plan, practice, graph).
- **Public demo vs local demo:** a public link is convenient for judging but turns the security/licence plan into MVP blockers. Decide before Phase 4 planning is finalized.
- **Token foundation early vs incremental restyle:** applying tokens early surfaces color/contrast regressions across legacy components; inventory is required.

## 11. Approval inputs needed

1. Confirm the P0 list and the P1/P2 preservation boundary.
2. Confirm seeded-only demo (**Option A**) or approve the labelled local stub (**Option B**).
3. Confirm local-only vs publicly hosted milestone demo.
4. Confirm team ownership, milestone deadline and issue/project setup.

**Gate:** No implementation is authorised by this priority plan. Proceed only after explicit Phase 3 approval.
