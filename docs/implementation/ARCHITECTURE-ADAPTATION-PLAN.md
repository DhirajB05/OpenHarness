# OpenHarness — Architecture Adaptation Plan

**Status:** Phase 3 planning deliverable — **awaiting user approval**. No application code, dependency, route, schema or architecture has been changed.
**Date:** 2026-12-20
**Foundation:** LearnHarness v0.9.2, commit `36068401b2eea463b955e7783ef20a6bb19dea66`, inspected read-only at `C:\Users\dhira\learnharness`.
**Related:** `docs/rea/LEARNHARNESS-REUSE-MAP.md`, `docs/rea/GRAPHIFY-FINDINGS.md`, `docs/product/OPENHARNESS-PRODUCT-SCOPE.md`, `docs/implementation/SECURITY-AND-DISTRIBUTION-PLAN.md`.

## 1. Architectural position

**Do not rewrite the architecture.** Phase 2 verified that the existing stack already satisfies the milestone's technical requirements and that the engine is coherently layered:

- Next.js 16.4 App Router, React 19.2, Tailwind 4, TypeScript 5.6, npm with lockfile, Node runtime.
- Server-owned agent/turn execution; browser as projection; filesystem stores; plugin host; Electron desktop host.
- No framework migration, package-manager change or state-management rewrite is justified.

The adaptation is therefore: **bring the LearnHarness codebase into the OpenHarness repository as the application base, preserve its runtime layers and contracts, then change presentation/routes/additions in bounded layers.** Public-deployment security concerns are planned separately and are not solved by rewriting the MVP architecture.

### Evidence-backed constraints

- Next 16 uses `proxy.ts` for the same-origin/capability guard, not `middleware.ts`; this must remain functional.
- The turn/stream/reattachment and teaching-tool contracts, plugin API v1, storage formats and provider/auth semantics are load-bearing. Visual changes must not alter them.
- The current OpenHarness repo contains only planning/design artefacts — no application source. The application foundation currently lives in the sibling clone.
- `app/` has 5 pages and 56 API route files; the installed LearnHarness core plugins are staged by `npm run plugins:setup` and `npm run plugins:build-core`.
- Phase 2 runtime evidence used isolated `LH_DATA_DIR` / `LH_AUTH_FILE` profiles seeded with `tests/fixtures/golden-data`.

## 2. Repository integration approach

### Recommendation: import LearnHarness as the single application base

Create a Phase 4 integration branch and bring the LearnHarness runtime into the OpenHarness repository, preserving the existing OpenHarness planning/design artefacts and the LearnHarness licence/provenance. OpenHarness then evolves as one codebase.

| Asset group | Planned treatment | Notes |
|---|---|---|
| Runtime source: `app/`, `components/`, `src/`, `lib/`, `plugins/`, `examples/` | Import from inspected commit as base | No behavioural rewrite during import |
| Config/entry: `package.json`, `package-lock.json`, `next.config.ts`, `tsconfig.json`, `postcss.config.mjs`, ESLint config, `proxy.ts`, `instrumentation.ts`, `core-plugins.json`, other required root files | Import and reconcile package identity/scripts carefully | Keep npm/lockfile; no dependency upgrades |
| Verification: `tests/`, `scripts/`, fixtures, build/smoke helpers | Import | Regression net; Linux verification task required |
| Desktop source: `electron/` | Import, preserve, do not package for web-first MVP | Electron 44 not a web deployment target |
| `public/` and static assets | Import; add OpenHarness assets separately | Preserve LearnHarness assets needed by existing UI/plugins |
| Upstream docs (`docs/architecture.md`, `docs/getting-started.md`, `docs/plugin-authoring.md`, `docs/plugin-api/*`, etc.) | Move under an upstream/reference area (e.g. `docs/learnharness/`) or map without overwriting OpenHarness docs | **Do not overwrite** OpenHarness `docs/`, `README.md`, `DESIGN-SYSTEM.md`, `PRODUCT-ASSUMPTIONS.md` |
| Licence and notices | Preserve `LICENSE` (AGPL-3.0-only), add provenance/upstream-commit note and third-party notices | Required before any distribution; see security/licence plan |
| OpenHarness docs/design/assets | Retain in place | They remain the product-control and design source |

**Phase 4 prerequisite:** before copying, compare the two trees and produce an exact file-level import manifest to avoid overwriting OpenHarness docs, `.gitignore` rules, or existing assets. The upstream clone itself stays untouched. Record the imported commit and any later upstream changes.

### Alternatives considered

| Option | Trade-off | Recommendation |
|---|---|---|
| A. Import base into OpenHarness repo (above) | Largest one-time copy, but one repo, one app, natural git history from Phase 4 onward | **Recommended** |
| B. Keep LearnHarness as sibling and copy only UI files | Two trees drift; milestone repo would not contain the working application; package/tests/scripts split | Reject |
| C. Git submodule/subtree | Subtree preserves history but may complicate docs/config reconciliation; submodule makes the repo incomplete without external checkout | Only if history-preserving subtree is explicitly desired; likely unnecessary for student milestone |
| D. Rebuild from scratch | Destroys verified engine and violates reuse decision | Reject |

## 3. Existing architecture and modules to preserve

| Layer | Key modules | Responsibility to preserve | Adaptation boundary |
|---|---|---|---|
| Browser app shell | `app/layout.tsx`, `components/*`, `interaction-layers.tsx` | Providers (`ServerEventsProvider → PluginsProvider → AppearanceProvider → SidebarProvider → ActivityProvider → AppShell`), routing, dialogs, settings, transcript, graph, composer | Restyle/layout only; keep provider order and context contracts |
| Pages/routes | `app/page.tsx`, `app/chat/new`, `app/chat/[id]`, `app/settings`, `app/plugins/[pluginId]/[viewId]` | Entry flows and page shells | Landing replaces `/`; old graph home moved to `/graph`; other routes preserved |
| API transport | `app/api/**` (56 route files) | Request validation, origin checks, SSE, chats, graph, jobs, plugins, providers, STT/search, exports | No endpoint rename/schema change for MVP |
| Domain/core | `src/core/**` (contracts, graph, question-core, plan-tree, compaction, coverage, themes, settings-resolution, side-chat, search, local-stt, session-evidence) | Pure contracts/domain logic shared by server, agent and UI | Reuse unchanged; add monochrome theme/tokens without altering schema |
| Agent layer | `src/agent/teacher-agent.ts`, `src/agent/tools.ts`, `src/agent/tools/*`, `src/agent/subagents/*`, provider adapters | Prober/teacher/practice agents, tools, workers, model adapters | No tool/prompt contract changes in MVP |
| Server composition | `src/server/**` (`chat-handler`, `pi/ui-stream`, `turn-runs`, `jobs`, `plugin-host/plugins/plugin-transport`, `custom-provider*`, subscription bridges, STT, antigravity/claude-code) | Admission, turn lifecycle, job delivery, plugin host, provider bridges, capability guards | Preserve; optional route additions around it only |
| Stores | `src/store/**` (chats, jobs, graph, auth, settings, themes, prompts, plugin data/records, atomic-write) | Plain-file persistence and data-dir seam | Preserve schema; add isolated seed/reset tooling around it |
| Plugin system | `src/server/plugins.ts`, `plugin-host.ts`, `plugin-transport.ts`, `src/core/plugins.ts`, `plugins/*`, `core-plugins.json`, `scripts/build-*-plugins*` | Trusted plugin API v1, manifest loading, assets, backend bridge, data isolation, core staging | Preserve; no sandbox claim; public sandbox is a separate security project |
| Desktop host | `electron/*` | Bundled server, desktop secret, native file paths, subscription credential storage | Preserve source; not required for web-first delivery |
| Verification | `tests/**`, `scripts/build-server.mjs`, `scripts/smoke-*` | Regression and production gates | Run on Linux/WSL; keep Windows limitations documented |

Graphify hubs (`Chat()`, `handleChatInput()`, `createPluginHost()`, `LhMessage`, `src/server/index.ts`, `store/chats.ts`, `extraction.ts`, `side-thread.tsx`, etc.) align with this layering and confirm these are the high-impact change points.

## 4. Routing and entry adaptation

### Recommended route map

| Route | Implementation approach | Impact / work |
|---|---|---|
| `/` | New public landing route from approved `design/landing.html` and brand assets | Existing `app/page.tsx` graph home is replaced at this URL |
| `/graph` | New page entry that renders the existing graph home view (`GraphView`/same data hooks) | **Move/reuse**, not rewrite; update "Home"/"Back to home" links and nav to `/graph` |
| `/chat/new` | Existing new-chat page, re-skinned shell | Keep route; landing CTA targets it |
| `/chat/[id]` | Existing conversation page, re-skinned shell/transcript | Keep route and all API/event wiring |
| `/settings` | Existing redirect into modal over `/chat/new` | Keep for MVP; do not create a duplicate settings implementation |
| `/plugins/[pluginId]/[viewId]` | Existing plugin view shell | Keep route; inherits OpenHarness chrome/tokens; update home link to `/graph` or app entry |
| `/api/*` | Existing handlers | Unchanged |

**Implementation checks for the move (Phase 5):** grep all route literals/references to `/` and "Back to home" across components, server redirects, tests and plugin docs; verify `/chat/[id]` back/close behaviour; confirm direct navigation to `/graph` works on a fresh/golden profile; confirm plugin view links; confirm landing anchor links and `Get Started`.

**Alternative not recommended:** keeping `/` as the graph home and putting the landing page at `/welcome`. It contradicts the approved screen inventory and splits public navigation. If the user prefers it, only the link map changes, but record the deviation.

### Navigation model

- Public landing nav uses on-page anchors (`#product`, `#features`, `#open-source`, `#docs` anchor or approved separate Docs route). Do not add speculative public routes.
- App workspace nav: new chat → `/chat/new`; sessions → `/chat/[id]`; knowledge home → `/graph`; settings → existing modal; plugin views via existing plugin surfaces.
- No new `/app` route is required unless user approves it later; `/chat/new` is already the sessionless workspace and avoids redirect indirection.

## 5. State management and data flows to retain

- **Keep server-owned execution.** Chat turns, tool calls, jobs, streaming and reattachment remain in `src/server` and API/SSE transport. Do not move turn logic into browser context or mock reducers.
- **Keep existing React Context providers.** The per-app provider stack already satisfies the milestone's React Context requirement. Add only narrow providers if a real UI state need appears (avoid duplicating existing state).
- **Keep browser data flow:** component → API route → `src/server` → stores; no component reads/writes persisted files directly.
- **Keep plugin/event buses intact:** `PluginsProvider`, server events, turn-run reattachment and job liveness must continue to drive UI updates.
- **Presentation state** (dialogs, sidebar open, theme transition, draft composer text) stays in its existing UI/local state; no global store rewrite.
- **Theme resolution** flows from `app/globals.css` / existing theme engine into components and canvas renderers. Token bridge must feed both DOM CSS variables and canvas color resolution.

## 6. UI component adaptation map

| Surface | Existing source | Planned treatment |
|---|---|---|
| Landing page, header, hero, editorial sections | None in LearnHarness | **Add** new Next.js page/components using approved design and brand assets; verified copy only |
| Brand/tokens/fonts/motion | Existing `app/globals.css`, `src/core/themes.ts`, Tailwind config | **Add** OpenHarness token layer + monochrome theme preset; map existing `--lh-*` semantic variables into grayscale/typography spacing. CSS-only motion per approved timings; no animation dependency |
| App shell: sidebar, topbar, history, mobile drawer | `components/sidebar.tsx`, `top-bar.tsx`, shell components | Restyle; keep state/actions; make responsive drawer/scrim/focus behaviour match approved design; audit current JS breakpoint logic |
| New chat / composer | `components/chat.tsx`, composer/attach/dictation/model controls | Restyle and simplify layout; preserve actual attachment limitation (path/paste, no fake upload); keep send/stop/error/unavailable states real |
| Active conversation / transcript | `chat.tsx`, transcript/message components, `md-blocks.tsx`, tool/plan/question/practice/research/visual/PDF/job cards | Restyle via tokens/layout; **do not alter event/tool contracts or hidden-reasoning rules**; keep message actions and state semantics |
| Knowledge graph / chain table / context panel | `graph-view.tsx`, `graph-canvas.ts`, `chain-table.tsx`, cluster geometry | Monochrome canvas palette via tokens, responsive controls/table; route move; preserve physics/search/expand/sort; context panel optional |
| Settings dialog and sections | `components/settings/*` | Restyle shell and MVP-critical Agent/Appearance/General/plugins sections; responsive layout; retain all sections/controls, no fake connection; provider states honest |
| Plugin manager/views | `components/plugin-manager.ts`, `plugin-ui-host.tsx`, plugin components | Inherit shell/tokens; preserve plugin view route/unavailable states; avoid claiming sandbox |
| Feedback/overlay primitives | `components/ui/*`, interaction layers, toasts/dialogs | Adapt tokens/focus/reduced motion; keep accessibility semantics and focus return |
| Prototype-only design files | `design/*.html` | Reference/specimens only; never imported as production app code |

**Component strategy:** use existing house components and tokens instead of forking every screen. Hard-coded colours or palette assumptions (especially graph canvas, status badges and plugin surfaces) require a systematic Phase 5 inventory and targeted replacement, not global find/replace. Preserve error/success/warning distinctions through labels, icons and borders, never colour.

## 7. Plugin architecture and provider integrations

### Plugins

- Preserve plugin API v1, manifest schema, core plugin list (5: coding-questions, drawing-pad, flashcards, rich-code-blocks, session-notes), staging scripts and backend asset allowlist.
- Core plugins stay disabled by default until explicitly enabled. Community mode remains restricted by default. `ui-showcase` remains a dev reference, not in `core-plugins.json`.
- Plugin views and shell inherit OpenHarness visual tokens. Do not fork plugin runtime or remove plugin tests.
- Trusted/unsandboxed status is an explicit limitation, not something UI restyling changes. Sandboxing is planned in `SECURITY-AND-DISTRIBUTION-PLAN.md`.

### Providers and auth

- Keep Pi provider catalog/model resolution, role slots/defaults, key store and env-override rules intact.
- Keep access classes visibly separate in UI copy: **subscription-linked connection**, **BYOK API key**, **installed CLI/Antigravity**, **custom/local OpenAI-compatible endpoint**.
- Keep subscription adapters' web/desktop split (`src/server/web-subscriptions.ts`, Electron main) untouched in MVP. If the milestone is local web-only, subscription buttons remain honest unavailable/unconnected paths; do not simulate login or model output through them.
- Do not add/modify providers, OAuth scopes, redirect URIs or terms without separate review.

## 8. Knowledge graph and learning engine integration

- Preserve graph contracts, JSONL ledger format, coverage logic, extraction pipeline, tools/subagents and API read models.
- The golden fixture graph (278 nodes / 204 chains) remains a fixture; the UI labels demo data and does not present it as live learner progress.
- Learning agents continue to operate on the existing message/plan/question/practice contracts; the new landing/chat presentation consumes the same event projections and testids/semantics.
- Existing "Phase 2 live gaps" (live extraction, live diagnosis/plan/practice generation, live background workers) remain unverified and are not architectural failures to rewrite around.
- Monochrome canvas must be checked for contrast between edges, nodes, selected/search states and labels; token mapping is not just a CSS background change.

## 9. Persistence and local-first behaviour

- Keep plain JSON/JSONL files under `LH_DATA_DIR`, separate `LH_AUTH_FILE`, atomic writes, plugin data directories and user-owned files. Do not introduce a database, ORM, cloud sync or new persistence abstraction for the MVP.
- **Seed strategy:** add a script that copies approved fixtures into a caller-specified, isolated demo data directory (never the default real profile unless explicitly passed) and optionally seeds settings/empty auth. Document reset. Keep production/user data and demo data separate. Existing fixture format is the schema.
- **No fake data layer inside components.** Browser fetches the same APIs from the seeded profile. The small demo dataset exercises real store/API/render paths.
- **Live generation gap:** seeded sessions do not demonstrate a new model response. If an interactive send demo is mandatory, use the existing custom OpenAI-compatible provider pointed at a clearly labelled local deterministic stub, rather than adding a fake branch inside the chat engine. This requires user approval and must never be presented as a real model.
- **Export/backup:** preserve Markdown export and document the data directory as plain files. Do not claim sync/backup/encryption/multi-user support.
- **Public multi-user tenancy is out of scope** and would require a separate architecture extension; it is not a reason to rewrite the local-first MVP stores now.

## 10. Responsive design requirements

- Implement the approved breakpoints: wide desktop `>=1440`, desktop `1024–1439`, tablet `768–1023`, mobile `<768` with concrete 390 px checks.
- **App shell:** stable sidebar + collapse rail on desktop; off-canvas drawer with scrim, focus trap and inert background below 1024 px; topbar actions compact.
- **Conversation:** readable ~720–800 px column on desktop; full-width mobile with safe padding; composer remains reachable without covering prose; question/practice/plan cards reflow; tool/status cards don't overflow; tables/code scroll within their container.
- **Settings and overlays:** dialog becomes full-height/full-width sheet on narrow screens; section navigation collapses/scrolls; focus return preserved.
- **Graph:** canvas fills available space; controls are touch-sized; chain table usable on small screens; performance remains acceptable on seeded graph.
- **Landing:** stack hero composition at tablet/mobile as approved; no horizontal overflow; logo/illustrations scale intentionally; reduced motion always honoured.
- Align any existing JS breakpoint checks (e.g., sidebar autoclose at 928 px) with final CSS breakpoints to avoid mismatched state.

## 11. Build, verification and deployment considerations

| Concern | Position |
|---|---|
| Build | Keep Next.js build + `.next/standalone` + `scripts/build-server.mjs`; add OpenHarness landing/components into the same app, no second build pipeline |
| Package manager | npm + lockfile; no dependency upgrades for MVP. Fonts/assets must be self-hosted or reliably delivered with licence review; no animation library per approved design |
| Plugin staging | Run `plugins:setup` and `plugins:build-core` in setup/CI; standalone payload must include staged core plugins and exclude data/auth |
| Test environment | Repository scripts are POSIX-oriented; run full suite and smoke gate on Linux/WSL for a green signal. Document Windows failures rather than editing tests blindly |
| Windows smoke blocker | `smoke-server.mjs` raw Windows `--import` path remains a known tooling blocker; fix with `pathToFileURL` only as an approved implementation task, then rerun official smoke — do not report it resolved before that |
| Config/secrets | Keep `LH_DATA_DIR`, `LH_AUTH_FILE`, `LH_IGNORE_ENV_KEYS`, telemetry disable, bind host/port env patterns. Never commit auth files/keys or bake credentials into client bundles |
| Deployment | Web-first single-tenant Node server with persistent data directory. Static-only hosting is unsuitable while APIs/jobs/plugins exist. Public hosting requires the security/licence gates first |
| Electron | Preserve source/tests; exclude from MVP build/demo and deployment |
| Performance | Landing assets optimised; no huge hero video; transcript/graph handling stays as engine provides; measure large graph and mobile before claiming performance |

## 12. Risks and mitigations

| Risk | Impact | Mitigation / gate |
|---|---|---|
| Route move from `/` to `/graph` breaks links/tests | Broken home/back links | File-level link audit + browser checks before/after; keep `/chat/*` stable |
| Token override removes semantic distinction | Errors/warnings/status become unclear | Preserve labels/icons/borders; verify all states grayscale contrast; graph canvas contrast check |
| Modifying shared engine components accidentally changes tool/turn behaviour | High regression risk | Presentation-only changes; run regression/fixture checks; no contract/schema changes |
| Hard-coded colours across large component tree | Inconsistent or non-monochrome UI | Phase 5 inventory; token bridge + targeted replacements; screenshot audit of all key surfaces |
| Seeded demo data leaks into real profile | Data loss/privacy | Dedicated `LH_DATA_DIR`; seed script refuses implicit overwrite; reset documented; tests use throwaway dirs |
| Mock send flow mistaken for live AI capability | Misleading demo/product claims | Label mock explicitly; keep provider statuses honest; prefer seeded fixture-only unless user approves stub |
| Windows test environment hides Linux failures | False green/red signals | Linux/WSL CI run; keep known failures listed and untriaged items open |
| Import overwrites OpenHarness docs/design or licence notices | Lost work/licence breach | Exact import manifest, branch, diff review, LICENSE/NOTICE preserved |
| AGPL/public deployment obligations | Legal exposure | Licence/provenance action before distribution; see security/distribution plan |
| Scope grows into full restyle of all advanced surfaces | Missed milestone | P0 demo gate first; advanced surfaces inherit tokens and remain functional; polish backlog |

## 13. Architecture decisions requiring approval

1. Import LearnHarness as the single application base into OpenHarness (recommended) and approve the docs/provenance layout.
2. Approve `/` as landing, `/graph` as moved knowledge home, `/chat/*` unchanged, `/settings` modal retained for MVP.
3. Approve the seeded-demo-profile approach, and decide whether an offline deterministic send demo is needed (and if a local stub via existing custom-provider path is acceptable).
4. Approve Linux/WSL CI/test execution for green verification; authorise or defer the Windows `pathToFileURL` smoke/test-tooling fix.
5. Confirm whether the milestone demo is local-only; public hosting moves security blockers to P0.
6. Approve font asset/licence choice and whether legacy coloured themes remain visible or are preserved but not promoted.

**Gate:** This plan does not authorise implementation, dependency installation, source edits or architectural change. Phase 4 starts only after explicit user approval.
