# LearnHarness → OpenHarness Reuse Map

**Generated on:** 2026-12-20
**Repository path:** `C:\Users\dhira\learnharness` (shallow clone)
**Commit inspected:** `36068401b2eea463b955e7783ef20a6bb19dea66` — v0.9.2, `main`
**Graphify version / graph path:** `graphifyy` 0.9.131 → `learnharness/graphify-out/graph.json` (14,295 nodes, 42,044 edges, 431 communities; 98% extracted, 2% inferred) and `GRAPH_REPORT.md`
**REA version / connection status:** `rea@4.0.1` CLI used via `npx rea-agents@4.0.1`; `doctor` passes on Node 25.9.0; no Ghidra/Hopper analysis engine (native decompilers — not needed for this TypeScript/Electron tree). Used in connect mode against headless Chrome on port 9222 for 10 runtime/bundle scenarios — see `docs/rea/REA-INVESTIGATION.md`.
**Inspection mode:** Read-only audit. No source edits. Production build, standalone servers, plugin builds, full test suite and REA runtime captures were performed as verification evidence; generated artefacts live only in ignored/untracked paths in the clone. See `TEST-VERIFICATION.md`, `PRODUCTION-VERIFICATION.md`, `REA-INVESTIGATION.md`, `GRAPHIFY-FINDINGS.md`, `KNOWN-LIMITATIONS.md`.

## 1. Executive summary

- **Framework/runtime/package manager:** Next.js 16.4 App Router (`proxy.ts` origin guard instead of `middleware.ts`), React 19.2, Tailwind 4, Electron 44, TypeScript 5.6, npm + `package-lock.json`. **The milestone's Next.js requirement is already satisfied — no migration.**
- **Main entry points/routes:** five pages — `/` (in-app Home: knowledge graph or chains view), `/chat/new` (sessionless draft), `/chat/[id]` (conversation), `/settings` (redirects to `/chat/new`; settings is a modal), `/plugins/[pluginId]/[viewId]` — plus 56 API route handlers.
- **Main architecture/subsystems:** `src/core` (contracts, projections, domain algorithms) → `src/agent` (Pi agents, tools, subagents, provider adapters) → `src/server` (composition, admission, jobs, liveness) → `src/store` (filesystem adapters); `components/` is the browser projection; `electron/` is the desktop host. Server owns agent runs; the browser is a view.
- **Highest-risk dependencies:** the Pi agent SDK (`@earendil-works/pi-agent-core`, `pi-ai` 1.10.0 pinned), the turn/stream/reattachment contract, the teaching tool contracts, subscription credential handling in the Electron main process, and the AGPL-3.0-only licence.
- **Milestone conflicts:** none on framework. Three genuine gaps: **no public landing page**, **no responsive/mobile layout** (desktop-only; 12 Tailwind responsive prefixes across 5 files, zero width queries in `globals.css`), **no dummy/seed data**. All three are already designed in Phase 1 and are Add work, not restyles.
- **Scale:** 1,561 files — 244 `components/`, 300 `src/`, 186 `plugins/`, 574 under `tests/`, 64 in `app/`, 65 in `docs/`.
- **Provider surface is load-bearing:** API keys, three subscription connections (ChatGPT, GitHub Copilot, Grok/xAI), Claude Code CLI, Google Antigravity ACP, custom OpenAI-compatible endpoint (including local), five dictation engines, six web-search engines. Subscription ≠ API key; this distinction must survive any redesign.

## 2. Evidence legend

- **Source observed:** verified in a named file/symbol.
- **Graph extracted:** relationship read from `graphify-out/graph.json` at the inspected commit (14,295 nodes / 42,044 edges / 431 communities).
- **Runtime tested:** observed on the production standalone server or headless Chrome (build/route/REA evidence; see `PRODUCTION-VERIFICATION.md`, `REA-INVESTIGATION.md`).
- **Test exercised:** covered by the 520-file suite run and individual reruns (6,847 tests: 6,696 pass, 128 fail, 2 cancelled, 21 skipped; remaining failures triaged to Windows/platform/checkout causes — see `TEST-VERIFICATION.md`).
- **Inferred:** plausible interpretation, not directly verified.
- **Unknown:** insufficient evidence; listed in §7.

**Verification in one line:** production build/typecheck/lint and standalone boot pass with clean logs; core pages/APIs, plugin host (core + external fixture), golden graph/teach/practice rendering, session Markdown export and ChatGPT pre-auth wiring are runtime-verified; live model inference and real subscription logins are not (no credentials/accounts); Electron desktop was not run; the Windows host cannot produce a green full test suite, and the official smoke script fails at launch on Windows due to a raw `--import` path.

## 3. Reuse

| Feature/capability | User-facing behaviour | Source paths / symbols | Evidence type | Dependencies/state | Why safe to reuse | Risk |
|---|---|---|---|---|---|---|
| Stack: Next 16 / React 19 / Tailwind 4 / TS / npm | The app itself | `package.json`, `next.config.ts`, `postcss.config.mjs`, `tsconfig.json` | Source observed | — | Matches the milestone exactly | None material |
| Origin/capability guard | Blocks cross-origin API access; desktop secret | `proxy.ts` (`export function proxy`), `src/server/desktop-access.ts` | Source observed | `LH_DESKTOP_API_SECRET` | Working security boundary; Next 16 filename convention | None |
| React Context provider stack | App-wide state, dialogs, appearance, plugins | `app/layout.tsx` (`ServerEventsProvider → PluginsProvider → AppearanceProvider → SidebarProvider → ActivityProvider → AppShell`), `interaction-layers.tsx` | Source observed | — | Milestone asks for React Context; it is already the backbone | None |
| Turn lifecycle | Send, stream, stop, retry, reattach | `src/server/chat-handler.ts` (`handleChatRequest`), `src/server/pi/ui-stream.ts` (`runPiTurn`), `src/server/turn-runs.ts`, `components/session-core.ts`, `app/api/chat/route.ts`, `app/api/chats/[id]/stream/route.ts` | Source observed | Pi SDK, `src/store` | Core engine; rewriting would destroy the teaching system | High if modified |
| Steering, abort, retry | Mid-turn message, stop, retry failed response | `app/api/chats/[id]/steer/route.ts`, `queued-steers.tsx`, `AbortTurnDialog`, `chat.tsx` (`retryFailedResponse`) | Source observed | Turn liveness | Working, well-isolated contracts | Medium |
| Side questions | Inline clarification companion | `components/side-thread.tsx`, `use-side-thread.ts`, `src/server/side-chat.ts`, `src/core/side-chat.ts`, `app/api/chats/[id]/side-chats/*` | Source observed | Selected model + key | Complex but self-contained; restyle only | Medium |
| Compaction | Summarise old history | `src/core/compaction.ts`, `src/server/compaction.ts` | Source observed | Model calls | Solves context limits | None |
| Prober / teacher / practitioner | Diagnose, teach, practise over one record | `src/agent/teacher-agent.ts` (`createProberAgent`, `createTeacherAgent`, `createPracticeAgent`), `src/agent/tools.ts` | Source observed | Pi SDK, prompts | The product differentiator | High |
| Question mechanics | recall / explain / quiz / problem cards | `src/core/question-core.ts`, `src/core/pending.ts`, `src/agent/tools.ts`, `components/question-dock.tsx` | Source observed | Tool contracts | Mature; UI is separable | Medium |
| Practice | Pose problem → conclude → next | `src/agent/tools/practice.ts` (`problemTool`, `concludeTool`, `createPracticeGate`), `components/practice-dock.tsx` | Source observed | Turn contract | Working | Medium |
| Plan (Mermaid DAG) | Visible learning plan, `plan_init` | `src/agent/tools/plan.ts`, `mermaid-plan.ts`, `src/core/plan-tree.ts`, `components/plan-block.tsx`, `plan-window.tsx` | Source observed | Mermaid render | Working | Low |
| Knowledge graph | Propositions + reasoning chains with provenance | `src/core/contracts/graph.ts`, `src/core/graph.ts`, `src/core/graph-deletion.ts`, `app/api/graph/*` | Source observed | Extraction pipeline | Core product; schema is stable | High |
| Graph visualisation | Canvas DAG, chains table, clusters | `components/graph-canvas.ts`, `graph-view.tsx`, `chain-table.tsx`, `cluster-geometry.ts` | Source observed | `d3-force`, `d3-zoom`, `d3-selection` | Hand-rolled Canvas 2D; restyle via tokens | Medium (physics/theme coupling) |
| Extraction pipeline | Session → graph, coverage ledger | `src/agent/subagents/extraction.ts`, `src/core/coverage.ts`, `app/api/graph/coverage/extract/route.ts` | Source observed | Model calls | Working | Medium |
| Notes import | md/txt/pdf into the graph | `app/api/graph/import/route.ts`, `lib/notes-import-limits.ts`, `components/notes-import.tsx` | Source observed | PDF worker | Working, bounded | Low |
| Background work | Research, demo, visual, PDF workers + delivery | `src/agent/subagents/runner.ts`, `src/server/jobs.ts`, `src/core/contracts/jobs.ts`, `app/api/jobs`, `app/api/activity` | Source observed | Electron browser helper / Chrome | Required for the research story | Medium |
| Session memory | `query_sessions` (SQLite) + `grep_sessions` | `src/core/session-evidence.ts`, `src/server/session-query/*`, `src/agent/tools/query-sessions.ts` | Source observed | Disposable child workers | Working | Low |
| File/context tools | read, ls, find, grep with sensitive-path guard | `src/agent/tools/fs-shared.ts` (`isSensitivePath`), `read.ts`, `find.ts`, `grep.ts`, `ls.ts` | Source observed | Node fs | Working | Low |
| Attachments | Path-based file attach + drag/drop | `components/attach-files-button.tsx`, `file-path-chip.tsx`, `file-path-drop-zone.tsx` | Source observed | Electron `getPathForFile` | Working (path, not upload) | Low |
| Images / annotations | show_image, visual annotate, PDF figure crop | `src/agent/tools/show-image.ts`, `pdf-figure.ts`, `subagents/visual-maker.ts`, `components/artifacts/*` | Source observed | photon, resvg, pdfjs | Working | Medium |
| Providers + credentials | Keys, subscriptions, CLI, custom endpoint | `src/agent/models.ts`, `src/store/auth.ts`, `app/api/keys`, `app/api/subscriptions*`, `app/api/custom-provider`, `electron/chatgpt.cjs`, `electron/subscriptions.cjs` | Source observed | Electron main for subscriptions | Load-bearing | High if touched |
| Dictation | Five engines incl. on-device Parakeet | `components/dictation.tsx`, `dictation-engines.ts`, `src/core/local-stt.ts`, `app/api/stt/*` | Source observed | Deepgram WS, sherpa-onnx | Working | Low |
| Settings | Modal sections with per-section writes | `components/settings/settings-dialog.tsx`, `app/api/settings/[section]/route.ts`, `src/core/settings-resolution.ts` | Source observed | — | Working | Low |
| Themes | Presets + import + per-colour overrides | `src/core/themes.ts`, `app/api/themes`, `components/settings/appearance.tsx` | Source observed | — | Working; OpenHarness adds one monochrome preset | Medium (token override) |
| Keyboard shortcuts | Registry, rebind, cheat sheet | `src/core/keyboard.ts`, `components/keyboard-shortcuts.tsx` | Source observed | `localStorage` keymap | Working | Low |
| Plugins host + six plugins | Bounded extensions with UI views | `src/server/plugins.ts`, `plugin-host.ts`, `components/plugins.tsx`, `plugins/*/manifest.json`, `core-plugins.json` | Source observed | Plugin build step | Only route to extension | Medium (build) |
| Tests and fixtures | Contract coverage | 574 files under `tests/`, fixtures included | Source observed; Test exercised; Runtime tested (golden fixtures) | `tsx --test` | Keep as the regression net | Windows suite not green (§7; `TEST-VERIFICATION.md`) |

### 3a. Runtime, test and REA evidence by capability

| Capability | Runtime tested | Test exercised | REA / evidence note |
|---|---|---|---|
| Build, typecheck, lint, standalone packaging | Pass (`npm run build`, `build-server.mjs`, 4 standalone profiles) | `tsc --noEmit` / `eslint .` exit 0 | Clean boot logs, empty stderr |
| Origin/capability guard | Pass (403 without headers; subscriptions 200 with same-origin headers; Claude Code/Antigravity disabled 403) | Covered in suite | Route probes on 3210/3211 |
| Core pages and settings modal | Pass (`/`, `/chat/new`, `/settings`, 16-step settings REA scenario) | Screens/components in suite | `REA-INVESTIGATION.md` §2 |
| Conversation lifecycle & transcript rendering | Pass on golden teach/practice fixtures (805 KB teach DOM; 2 chats; Markdown export 200 / 44,890 B) | Suite (tests include flaky/Windows failures) | REA teach/practice scenarios; no live model call |
| Plan, questions, practice, compaction, side questions | Runtime rendered in golden DOM (plan nodes, answered cards, compaction dividers, practice Problem cards, side-chat API 200) | Suite | Fixtures only |
| Knowledge graph & graph UI | Pass — golden graph 278 nodes / 204 chains; chain sort/expand/search verified | Suite | REA golden graph + chain actions |
| Notes import / extraction / session memory tools | Source observed; not exercised at runtime | Suite | Live extraction needs model key |
| Background jobs / research / visual / PDF | Read APIs 200 (`/api/jobs?chatId=…` 4,773 B; DOM badges/cards); live workers not run | Suite | Golden fixture jobs |
| Providers, keys, subscriptions, CLI, custom endpoint | `/api/models` 41 provider entries; subscriptions available/unconnected; Claude Code/Antigravity disabled by default; ChatGPT PKCE flow to external auth (login blocked) | Suite (mixed; see failures) | `PRODUCTION-VERIFICATION.md` §3; `REA-INVESTIGATION.md` |
| Dictation / search | `/api/stt/local` 200; settings engines shown; `/api/search` 200 | Suite | No transcription/search executed |
| Plugin host & core plugins | Pass — 5 core disabled by default; UI toggle enabled Flashcards active; assets 200 / backend blocked; `verifyCorePlugins` OK; external fixture `PLUGIN_SERVER_SMOKE_OK`; plugin view “Plugin is not installed.” | Suite plugin tests; Windows symlink failures | `PRODUCTION-VERIFICATION.md` §4 |
| Themes | `/api/themes` 200 (3,492 B) | 1 CRLF test failure | Monochrome preset is Add work |
| Accessibility snapshot | Settings/plugin view a11y captured; labels/roles present | Some a11y assertions in suite | Real screen-reader pass not done |

## 4. Modify

| Feature/component | Current behaviour | Required OpenHarness change | Source paths / symbols | Evidence | Risk and tests |
|---|---|---|---|---|---|
| Visual system | Coloured theme presets (`--lh-accent`, status colours, 11 themes) | Add a monochrome editorial preset and OpenHarness tokens; keep the theme mechanism | `app/globals.css`, `src/core/themes.ts` | Source observed | Medium — token overrides can conflict with existing semantics; verify every state that used colour |
| App chrome | Sidebar + top bar + composer built for desktop | Restyle to the approved D layout; keep behaviour, hit targets and keyboard model | `components/sidebar.tsx`, `top-bar.tsx`, `composer.tsx` | Source observed | Medium — JS autoclose at 928px must stay aligned with CSS |
| Settings | Modal over `/chat/new`; `/settings` redirects | Decide modal vs route; the milestone maps a settings screen | `components/settings/settings-dialog.tsx`, `app/settings/page.tsx` | Source observed | Low |
| Conversation transcript | Existing spacing/rule system, dense | Adopt OpenHarness type scale and spacing without breaking seam rules documented in `docs/architecture.md` | `components/chat.tsx`, `transcript-*` | Source observed | Medium — seam rules are contract, not decoration |
| Graph view | Canvas renderer with existing palette | Monochrome restyle; keep physics and controls | `components/graph-canvas.ts` | Source observed | Medium |

## 5. Add

| Missing capability/UI | Why required | User/milestone decision | Dependencies | Acceptance criterion | Approval |
|---|---|---|---|---|---|
| Public landing page | Does not exist in LearnHarness | Phase 1 Deliverable C, approved | Static page + brand assets | Approved C page rendered in the Next app | Pending |
| Responsive/mobile layouts | Desktop-only today | Phase 1 responsive specs, approved | Sidebar drawer, composer, transcript | 1440/1024/768/390 without horizontal overflow | Pending |
| Dummy/seed data | Milestone requires realistic dummy data | Milestone | Fixtures | Seeded chats, graph and sessions render without a provider key | Pending |
| OpenHarness brand and tokens | No monochrome editorial identity exists | Phase 1 A/B, approved | `assets/brand/`, `DESIGN-SYSTEM.md` | Tokens and logo live in the app | Pending |
| Motion layer | Existing motion is ad hoc | Phase 1 F, approved | CSS tokens | Every pattern matches `design/motion.html` and reduced motion | Pending |

## 6. Exclude / defer

| Existing feature | Reason not in milestone scope | Must preserve for later? | Removal approved? |
|---|---|---|---|
| Seven unreferenced dependencies (`@xyflow/react`, `next-themes`, `cmdk`, `embla-carousel-react`, `tokenlens`, `media-chrome`, `@rive-app/react-webgl2`) | Zero source references (verified by repo-wide search) | Keep installed for now | No — do not remove without a build check |
| `ui-showcase` plugin | Development example, not in `core-plugins.json` | Yes, as reference | No |
| Electron desktop packaging | Milestone is web-first | Yes | No |
| Subscription providers | Requires desktop host and real accounts | Yes | No |
| Dictation and web-search providers | Not required for the milestone MVP, already working | Yes | No |

## 7. Unknown / further verification

| Question | What was inspected | Missing evidence | Next safe check |
|---|---|---|---|
| Plugin bundles build and load in this Next 16 tree? | `plugins/*`, `core-plugins.json`, `scripts/build-core-plugins.mjs` | **Resolved** | `npm run plugins:setup` (6) and `plugins:build-core` (5 staged) passed; core enable/assets/bridge, external fixture and plugin view unavailable state runtime verified (`PRODUCTION-VERIFICATION.md` §4) |
| Do the tests pass on Windows? | `package.json` test script is POSIX; full 520-file run + individual reruns | **No — Windows host fails 104 records for platform/checkout reasons** | `TEST-VERIFICATION.md`; run on Linux/WSL for a green gate; no confirmed web app defect from the failures |
| Is the standalone build excluding `data/` and `auth.json`? | `next.config.ts` tracing config + `scripts/build-server.mjs` | **Resolved** | Build passed; 170 runtime files, 9 payload roots, no leaked data/secrets; servers on 3210/3211 gave no auth/data errors |
| Are the seven unused deps truly unused (dynamic imports, scripts)? | Grep across source plus production build | Static zero-reference confirmed; no runtime trace taken | Keep installed; do not remove without a build check (deferred) |
| Do subscription flows work with a real account? | Adapter contracts, Electron files, browser flow | **Partial** — ChatGPT PKCE wiring observed to external auth; login not completed; Copilot/xAI source only | Real accounts unavailable; Electron not run; see `REA-INVESTIGATION.md` |
| Does the canvas hold frame rate on large graphs? | `graph-canvas.ts`; golden 278-node graph rendered | No frame-rate profile | Render/interaction verified; profiling still open |
| AGPL-3.0-only obligations for a derived distribution | `LICENSE`, `package.json` | No legal decision | Decide before any public release |
| Does `scripts/smoke-server.mjs --isolated` pass on this host? | Script run after build | **Blocked on Windows** — offline gates pass; server launch fails due to raw `--import` Windows path; components verified directly | Run on Linux/WSL or fix script in implementation phase with approval; not modified in read-only audit |
| Where is runtime/test/REA/Graphify detail? | Audit docs created 2026-12-20 | Resolved | `docs/rea/TEST-VERIFICATION.md`, `PRODUCTION-VERIFICATION.md`, `REA-INVESTIGATION.md`, `GRAPHIFY-FINDINGS.md` |

## 8. Provider and model matrix

| Provider/runtime | Existing adapter | Auth method | Subscription/OAuth allowed? | BYOK | Local endpoint | Verified source & runtime/test status |
|---|---|---|---|---|---|---|
| Pi built-in providers | `src/agent/models.ts` (`piEngineForSpec`) | API key | No | Yes | No | Source observed; `/api/models` lists 41 provider entries with 0 models/unconfigured; 10 native chat implementations evaluated offline by smoke provider gate; live calls not run |
| ChatGPT | `electron/chatgpt.cjs`, `chatgpt-stream.ts` | Subscription sign-in | Yes, in the desktop app | — | — | Source observed; **partial runtime** — PKCE S256 flow, loopback callback, scopes and one-use browser URL observed in web/browser mode; external auth login not completed; desktop host not run |
| GitHub Copilot | `subscription-bridge.ts`, `electron/subscriptions.cjs` | Device code | Yes | — | — | Source observed; runtime `/api/subscriptions` reports `available:true, connected:false`; device flow not run |
| Grok / xAI | same | Device code | Yes | — | — | Source observed; runtime `/api/subscriptions` reports available/unconnected; flow not run |
| Claude Code CLI | `src/agent/claude-code/*` | Installed CLI owns auth | CLI session, not an API key | — | — | Source observed; real `claude.exe` v2.1.126 installed; endpoint 403 “disabled” by default; `claude-code-harness` 8/8 pass; 2 child-shutdown tests fail on Windows; live model use not run |
| Google Antigravity | `src/agent/antigravity/acp-agent.ts` | Managed ACP agent | Yes | — | — | Source observed; endpoint 403 “disabled” by default; **runtime unverified** — no `agy.exe`; 41 tests fail on Windows POSIX CLI fixture |
| Custom OpenAI-compatible | `src/server/custom-provider*.ts` | Keyless or API key, bound to URL | — | Yes | Yes (Ollama etc.) | Source observed; provider catalog entry present; custom-provider-restart 8/8 pass; no live endpoint configured |
| Dictation: Deepgram / OpenAI / Groq / Custom / Parakeet | `app/api/stt/*`, `src/core/local-stt.ts` | Key, key, key, endpoint, on-device | — | Yes | Parakeet local | Source observed; settings UI rendered engines; `/api/stt/local` 200; no audio transcription run |
| Web search: Tavily / Brave / Exa / Firecrawl / Ollama-hosted / DeepSeek | `src/core/search.ts` (`SEARCH_ENGINES`) | API key | — | Yes | Ollama-hosted | Source observed; `/api/search` 200; settings list keys as not set; no search executed |

## 9. Milestone compatibility

| Requirement | Current status | Evidence | Gap / plan |
|---|---|---|---|
| Next.js | **Met** | `next ^16.4.6`, App Router, `proxy.ts` | None — no migration |
| React + TypeScript | **Met** | `react ^19.2.8`, `typescript ^5.6.0`, strict config | None |
| Reusable components | **Met** | `components/ui`, `ai-elements`, `artifacts`, `settings`; shadcn `new-york` | Restyle to OpenHarness tokens |
| React Context | **Met** | `app/layout.tsx` provider stack | Add OpenHarness providers only if needed |
| Dummy data | **Absent** | No seed/mock/demo-data found | Add fixtures and a seed path |
| Working MVP | **Partly** | Full product works desktop-only | Landing page, responsive layouts, monochrome restyle |

## 10. Recommendation

- **Reuse summary:** the entire engine — turn lifecycle, teaching agents, question/practice tools, plan, knowledge graph, extraction, background jobs, providers, dictation, search, plugins, tests.
- **Modify summary:** visual system (monochrome editorial preset), app chrome, transcript styling, settings presentation, graph palette.
- **Add summary:** landing page, responsive/mobile layouts, dummy data, brand assets, motion layer.
- **Exclude/defer summary:** seven unreferenced dependencies, `ui-showcase`, desktop packaging, subscription/dictation/search beyond MVP — preserved, not deleted.
- **Critical risks:** touching the turn/tool contracts; losing the subscription-vs-API-key distinction; AGPL obligations; desktop-only layout assumptions; token overrides colliding with existing status colours.
- **Proposed next phase:** user review of this audit package (`LEARNHARNESS-REUSE-MAP.md`, `CORE-FUNCTIONALITY-MAP.md`, `TEST-VERIFICATION.md`, `PRODUCTION-VERIFICATION.md`, `REA-INVESTIGATION.md`, `GRAPHIFY-FINDINGS.md`). If approved, scope the implementation plan for landing page, responsive shell, monochrome tokens, dummy seed data and Windows-safe verification tooling — without rewriting the engine.

**Verification status at audit close (2026-12-20):** read-only audit complete. Build/typecheck/lint/packaging pass; standalone runtime and plugin host pass; golden graph/teach/practice and settings render cleanly under REA; full suite triaged (no confirmed web runtime defect; 104 Windows/platform/checkout-associated failures remain documented; live model/subscription/Electron flows unverified). **Stop for user review. Do not edit product source or start implementation from this report alone.**
