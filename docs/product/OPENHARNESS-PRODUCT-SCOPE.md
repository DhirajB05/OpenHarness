# OpenHarness — Product Scope

**Status:** Phase 3 planning deliverable — **awaiting user approval**. Planning only; no application source, dependencies, routes or architecture have been changed.
**Prepared:** 2026-12-20
**Inputs:** accepted Phase 2 audit (planning basis only) at LearnHarness `36068401` (v0.9.2), Phase 1 approved design package, `docs/milestone/MILESTONE-TRACEABILITY.md`.
**Companion plans:** `docs/implementation/ARCHITECTURE-ADAPTATION-PLAN.md`, `docs/product/MVP-FEATURE-PRIORITY.md`, `docs/implementation/SECURITY-AND-DISTRIBUTION-PLAN.md`, `docs/implementation/OPENHARNESS-IMPLEMENTATION-ROADMAP.md`.

> Phase 2 acceptance opens planning only. The unresolved test failures, Windows/platform limitations, provider verification gaps, security gaps and licensing questions in `docs/rea/KNOWN-LIMITATIONS.md` remain **unresolved** and must not be represented as fixed or verified by this plan.

## 1. Scope rules

1. **One product, not two apps.** OpenHarness adapts the LearnHarness codebase. It does not build a parallel mock application beside it.
2. **Preserve first.** Verified LearnHarness capabilities are retained in the product codebase. A capability omitted from the milestone demonstration is **deferred from the demo**, not deleted or declared unsupported.
3. **Evidence-labelled claims.** Verified runtime/test evidence, source-only capabilities and unverified capabilities stay distinct in UI copy, documentation and demos.
4. **Product vision ≠ milestone MVP.** The milestone requires a working web-first MVP with Next.js, React, TypeScript, reusable components, React Context and dummy data. It does not require every LearnHarness capability to be redesigned or demonstrated live.
5. **No silent architecture change.** Reusing the engine, adding authentication, sandboxing plugins or adding a separate settings route are separate changes requiring explicit approval.
6. **No unapproved removal.** Nothing marked "deferred" or "excluded from MVP" authorises deleting existing LearnHarness functionality.

## 2. A. OpenHarness product vision

**Promise:** *From Answers to Understanding.* A complete, open, extensible learning and reasoning environment that helps a broad audience explore concepts, reason through problems, diagnose gaps, practise and build connected understanding.

### Product pillars

| Pillar | Product outcome | Existing LearnHarness foundation |
|---|---|---|
| Learning loop | Diagnose current understanding, build a visible plan, teach with tools, practise and assess, feed results back into the knowledge record | Prober → plan → teacher → practice agents, question/practice docks, coverage ledger |
| Connected knowledge | Sessions produce propositions and reasoning chains with provenance; learners can inspect, search and navigate the graph | Graph ledger/JSONL stores, extraction pipeline, Canvas graph and chain table |
| Research and learning tools | Background research, visual explanations, interactive demos, PDF/notes grounding, session memory, file context | Subagent runner/jobs, visual/PDF/demo workers, notes import, file/query tools |
| Model access without lock-in | Official subscription-linked integrations where supported, BYOK, hosted open-weight endpoints and local/OpenAI-compatible endpoints — kept visibly distinct | Pi provider catalog, subscription bridge, Claude Code CLI, Antigravity ACP, custom/local endpoint, dictation/search keys |
| Local-first and extensible | User-owned plain-file workspace on their machine, plus a trusted plugin/extensibility model and core learning plugins | Filesystem stores, `LH_DATA_DIR`, separate auth file, plugin host/API v1, five core plugins |

### Vision boundaries (not promised today)

- **Local-first, not "works offline".** Model calls, subscriptions and some tools need network/services. Existing plain-file storage supports local ownership; offline behaviour must be verified feature by feature.
- **Single-owner local workspace, not multi-user SaaS.** Application login, tenancy and collaboration do not exist. They are prerequisites for public multi-user deployment (see `SECURITY-AND-DISTRIBUTION-PLAN.md`), not features to imply.
- **No app billing, plans or quotas.** Subscription connections are provider access routes, not LearnHarness/OpenHarness billing. Cost figures are provider-reported usage.
- **No promises for unverified providers.** ChatGPT/Copilot/xAI sign-in, Claude Code streaming, Antigravity ACP and live inference remain unverified end-to-end to the extent documented in Phase 2.
- **Web-first.** Electron desktop packaging is preserved in source but deferred.

## 3. B. Initial milestone MVP

### Milestone obligations

| Requirement (from the supplied sprint brief) | Phase 3 position |
|---|---|
| Next.js application, React, TypeScript | Already met by the LearnHarness stack (Next.js 16.4 App Router, React 19.2, TypeScript 5.6); no migration |
| Reusable React components | Reuse existing component system; restyle through OpenHarness tokens and layouts |
| React Context | Already met by the existing provider stack; document it as milestone evidence; add no parallel state layer unless a real need appears |
| Dummy data | Add an isolated **seeded demo profile** using realistic fixtures; do not fake engine behaviour inside components |
| Working MVP, not static screenshots | Real app navigation, persisted seeded sessions/graph, interactive graph, settings/theme, responsive UI and real empty/error/unavailable states |
| Required product pages with clear purposes | Public landing page + workspace shell/new chat + active conversation + knowledge graph + settings/model surface + preserved plugin view route |
| Backend/API integration not required | Existing real backend/routes are retained; live provider calls are not required for milestone acceptance |
| Own visual identity; not copied UI | Approved OpenHarness monochrome editorial system, logo, typography, landing illustration and layout; LearnHarness engine retained behind it |
| Team/inspiration/student assumptions/commits | Project obligations tracked in `OPENHARNESS-IMPLEMENTATION-ROADMAP.md`; `PRODUCT-ASSUMPTIONS.md` remains student-authored and is not touched by agents |

### Proposed milestone MVP boundary

**In the milestone demonstration and acceptance gate**

1. Public landing page at `/` using the approved Phase 1 design and only verified capability claims (no placeholder claims left live).
2. Working workspace shell and new-chat view at `/chat/new` with responsive sidebar/drawer, real session history from seeded data, composer states and honest unavailable states.
3. Active conversation at `/chat/[id]` rendering seeded teach and practice sessions through the real LearnHarness transcript components — plan, diagnosis/question cards, practice cards, tool/job/visual/PDF/compaction cards, message actions and error/empty/stopped states.
4. Knowledge graph workspace at `/graph` (former `/` app home) with the seeded 278-node/204-chain graph, search, cluster expansion, sorting and responsive/monochrome styling.
5. Settings and model/provider surface in OpenHarness styling, preserving the existing modal settings mechanism and showing subscription / BYOK / local-endpoint categories honestly without fake sign-in or fake keys.
6. Seeded demo data profile and reset path, isolated from real user data and containing no secrets; clearly labelled as demonstration/fixture content.
7. OpenHarness brand/tokens/assets/motion, monochrome-only presentation, and responsive/accessibility checks at 1440, 1024, 768 and 390 px.
8. Milestone evidence: working demo path, README/setup, GitHub issues/project, student-authored assumptions, inspiration proof, both-member commit history, presentation.

**Preserved in code/product vision, not required as live demo acceptance in the milestone**

Live model/provider inference and subscription logins; Electron desktop build; live background workers/extraction; live dictation/web search; code-execution plugin demonstration; community plugins; notes-import upload execution; plugin document conversion; multi-user auth; collaboration; billing; localization; production public hosting.

These remain reachable where already present, must not be broken by the adaptation, and are not represented as verified live flows. The exact demo-ability of each capability is in `docs/product/MVP-FEATURE-PRIORITY.md`.

### Proposed route/navigation position (for planning approval)

| URL | Purpose | Treatment |
|---|---|---|
| `/` | Public landing page | **Add**; replaces LearnHarness's in-app graph home at `/` |
| `/chat/new` | New-chat workspace | **Reuse route**, restyle |
| `/chat/[id]` | Active conversation | **Reuse route**, restyle |
| `/graph` | Knowledge graph home (moved from old `/`) | **Add wrapper/move** reusing existing graph view; update home links |
| `/settings` | Existing redirect into modal settings over `/chat/new` | **Retain for MVP**; restyle modal; standalone route remains a decision |
| `/plugins/[pluginId]/[viewId]` | Plugin view shell | **Reuse**, inherits shell/tokens |
| `/api/*` | Existing API surface (56 route files) | **Retain unchanged** unless a later approved change requires otherwise |

This is the smallest route change that gives the approved landing page `/`. Moving the old graph home requires a link/redirect audit; details are in `ARCHITECTURE-ADAPTATION-PLAN.md` §4. Landing `Get Started` opens `/chat/new`. Public nav `Product / Features / Open Source / Docs` stays on-page anchors for the MVP unless a separate Docs route is approved.

## 4. Capability-by-capability disposition

All rows from `docs/product/CORE-FUNCTIONALITY-MAP.md` are covered. "Retain unchanged" means engine/contracts/behaviour remain; restyling never changes tool/turn contracts. "Investigate" items remain unresolved and are not claims of success.

| Capability | Retained unchanged | Brand / UI adaptation | Functional modification | Added | Deferred / excluded from MVP demo | Still requires investigation |
|---|---|---|---|---|---|---|
| Conversation lifecycle (new/send/stream/stop/retry/persist/history/folders/search) | Server-owned turns, SSE/stream, turn-runs, chat store, APIs | Sidebar, topbar, history, composer, messages, states to OpenHarness tokens/type/layout | None to turn logic; entry points updated after `/` becomes landing; responsive behaviour added | Seeded history/demo profile; first-run empty copy | Live model send/stream, live stop/retry in demo | Live provider turn; full end-to-end stream/retry; Windows/runtime caveats |
| Side questions | Inline side-thread + side-chat APIs/storage | `side-thread` / composer styling; responsive overlay/drawer | None | Optional seeded side-thread only if a fixture exists | Live side-answer demo | Live generation; golden side-chat list was empty |
| Steering, abort, retry | Steer API, abort endpoint, queued steer, retry dialog | Controls/menus/dialog tokens | None | None | Live steer/abort interaction | Requires active live turn to verify |
| Compaction | Core/server compaction and transcript dividers | Divider/transcript styling | None | Seed usage via golden fixture | Live summarisation | Model-backed summary run |
| Learning diagnosis (prober) | Prober agent, probe tool, question core/dock | Question cards, confidence rail, coverage ring tokens/layout | None | Seed golden teach transcript | Live diagnosis run | Model/prompt-driven diagnosis |
| Learning plan | Plan/Mermaid tool, plan tree, plan UI | Plan chip/block/nodes typography and monochrome rules | None | Seed golden plan transcript | Live plan generation | Model-generated plan; large-plan layout |
| Teaching / explanation | Teacher agent, tools, prompts, transcript lifecycle | Reading column, headings, tool/thinking cards, statuses | None | Seed golden teach session (805 KB DOM evidence) | Live lesson generation | Real provider teaching turn |
| Practice / assessment | Practice agent, problem/conclude tools, practice dock | Problem cards, "YOUR THINKING", next-problem styling | None | Seed golden practice session | Live grading/assessment | Model grading, graph-context linkage at runtime |
| Question mechanics + plugin question APIs | Core question/pending logic, question dock, plugin contracts | Dock/card components to tokens; grayscale meaning | None | Seeded answered/dismissed states | Live plugin question host demo | Windows SDK type tests blocked; plugin question runtime |
| Knowledge representation (graph ledger) | Contracts, graph/coverage stores, deletion, APIs | Context/graph typography and grayscale rules | None | Golden graph seed (278 nodes / 204 chains) | Live extraction updates | Live extraction/coverage mutation |
| Graph visualisation | Canvas physics/zoom/pan, clusters, chain table, search | Monochrome canvas palette, responsive controls, table/mobile layout | Move home route to `/graph`; responsive/touch adaptation of controls | `/graph` entry; seeded graph demo | Frame-rate profiling | Large-graph performance and mobile/touch validation |
| Extraction pipeline & coverage | Extraction subagent, coverage logic/API | None in MVP | None | None | Live extraction demo | Requires model key; not run offline |
| Notes import / document extraction | Import API/limits, notes UI, PDF readers (25 MiB, 3 in flight, no OCR) | Notes import surface restyle if exposed | None | None | Live import/upload demo | Parser/runtime upload/security validation |
| Research / background agents & jobs | Subagent runner, researcher/demo/visual/PDF workers, job ledger/APIs | Job/research cards/badges restyle | None | Seed golden job ledger | Live workers/background jobs | Model + browser/Electron helper contexts; Electron unrun |
| Visual / interactive learning | Visual-maker/demo-builder/PDF/annotation subagents, artifact components, Mermaid | Visual/PDF/demo cards, SVG container, Mermaid tokens | None | Seed golden visual/PDF/demo transcript | Live artifact generation | Rendering dependencies/live worker pipeline |
| Code / problem-solving | Coding-questions, rich-code-blocks, drawing-pad plugins + host | Plugin UI inherits tokens when enabled | None in MVP; **must be sandboxed before public deployment** | None | Enabling/coding execution in milestone demo | Local unsandboxed execution; Windows plugin tests incomplete |
| Plugin document conversion | `documents.toMarkdown`, server `convertDocument`, SDK types | None | None | None | Runtime conversion demo | Runtime untested; Windows symlink type test blocked |
| Context and files (attachments) | Local path chips/drop/paste; browser paste-path support | Attach control and chips to design; honest web-state copy | No general upload in MVP; browser path-only limitation stays explicit | Demo profile labels; UX copy for path vs upload | General web file upload / drag-drop parity | Whether web upload parity is needed later (new scope) |
| Learner images / annotations / PDF figures | Learner-image tools, PDF page/figure tools, artifact cards | Card/figure styling, grayscale | None | Seed golden visual/PDF cards | Live snapshot/annotation generation | Subagent/runtime generation; Windows symlink test |
| Model / provider system & BYOK | Catalog, 41 provider entries, key store/env rules, slots, custom endpoint, model picker/APIs | Settings provider rows, model picker, status copy to monochrome design; no color-only status | None to auth/key semantics; preserve subscription-vs-key-vs-local distinction | Honest unavailable/demo labels; seeded settings state | Live inference/key setup demo | Real provider requests; key validation gaps |
| Subscription connections (ChatGPT, Copilot, xAI) | Adapters, web/desktop bridges, guarded APIs, credential storage paths | Settings connection rows/dialogs to tokens | None in MVP; no fake connection or login | Status explanation in UI | Live login/use demo | External login blocked in audit; Copilot/xAI flows unrun; Electron unrun |
| Claude Code CLI provider | Adapter, binary discovery, MCP bridge, settings toggle | Settings status row restyle | None in MVP | None | Live CLI turn demo | Live model use; 2 Windows shutdown tests unresolved |
| Google Antigravity ACP provider | Adapter/server/endpoints, opt-in setting | Settings status row restyle if surfaced | None | None | Entire provider demo | No `agy.exe` runtime verification; 41 Windows test failures |
| Custom OpenAI-compatible / local endpoints | Custom provider config/API/validation | Settings endpoint form restyle | None in MVP | Optional deterministic local mock endpoint if user approves offline send demo | Live local-model demo | Real endpoint/restart behaviour beyond tests |
| Dictation | Cloud/custom/on-device engines, composer control, STT APIs | Dictation control/settings tokens | None | None | Live dictation demo | No audio runtime exercised; native deps/keys |
| Web search | Six search adapters, research/web tools, settings keys | Search-key settings restyle | None | None | Live search demo | No live query; keys absent |
| Settings & preferences | Modal settings over `/chat/new`, per-section writes, prompts/theme/render stores | All settings sections re-skinned for monochrome/type/spacing and responsive layout | **Recommended:** keep modal redirect for MVP; standalone `/settings` route remains a user decision | Demo-profile isolation copy | Full visual polish of every advanced section can follow MVP if core sections pass | 16-step sections rendered, individual writes not all runtime-tested; modal vs route decision |
| Session data, storage & export | Plain JSON/JSONL stores, atomic writes, separate auth file, `LH_DATA_DIR`, Markdown export | Export action styling; settings/data wording | None to schema | **Seed script/demo profile** isolated from real data; reset procedure | Multi-user storage, sync, concurrent writers | Deletion/backup behaviour; Windows data-dir seam test; transaction limits |
| Themes & appearance | Theme engine, import/overrides, appearance settings | **Add OpenHarness monochrome theme/preset as default**; restyle appearance UI | Default theme resolves to OpenHarness monochrome; legacy colour presets not removed from data/engine, but primary UI should not encourage non-grayscale themes without approval | Monochrome token bridge, grayscale semantic statuses | Retaining coloured presets as prominent choices | Token collisions with status/error semantics; CRLF test cause |
| Keyboard shortcuts | Registry, rebinding, cheat sheet | Cheat sheet/dialog styling | None | None | Full shortcut QA | Not runtime-tested in REA; dialog conflicts unknown |
| Plugins host & core plugins | Plugin host/API v1, 5 core plugins, community restriction, backend bridge/assets, smoke-verified lifecycle | Plugin manager/view shell inherits OpenHarness shell tokens | None in MVP; no sandbox change | Optional seed of plugin states only | `ui-showcase` (dev reference, not staged); community plugins; coding demo | Sandboxing, public plugin safety, Windows SDK tests |
| Session memory tools | `query_sessions`/`grep_sessions` child workers/tools | None in MVP | None | None | Live query demo | Runtime not exercised |
| File/context tools & sensitive-path guard | Agent read/ls/find/grep/fs/safe-fetch/web tools and guard | None in MVP | None in MVP; confinement plan required for public deploy | None | Live tool demo | Guard is pattern-based; sandbox/root confinement; safe-fetch DNS test unresolved |
| Session Markdown export | `/api/chats/[id]/markdown` export | Export action/menu styling if surfaced | None | None | None (API demonstrated; UI click optional) | Formatting parity across transcript variants |
| Observability / errors / activity | Activity/job ledgers, abort endpoint, UI errors/toasts | Error/toast/empty/loading surfaces to tokens and reduced motion | None | None | External telemetry/crash reporting | No telemetry found; local diagnostics unverified |
| Security / privacy | Origin/capability guards, separate auth file, sensitive-path guard, plugin trust defaults | Security messaging in settings/dialogs (no false reassurance) | **None for local MVP**; public deploy requires auth/tenancy, sandboxing, secret management (separate plan) | Local-only deployment guardrails/documentation | Public multi-user auth, encryption-at-rest claims, hosted hardening | All public-deployment blockers in `SECURITY-AND-DISTRIBUTION-PLAN.md` |
| Collaboration / sharing | Nothing exists | — | — | — | **Excluded from product/MVP** (not present; would be new product scope) | — |
| Accessibility / localization | Keyboard/ARIA/testids/focus layers | Re-skin must preserve labels, roles, focus, contrast; grayscale focus/status not colour-only | Responsive/focus-trap adjustments as needed | Screen-reader/zoom/reduced-motion QA in Phase 6 | Localization (English-only; absent) | Full screen-reader, 200% zoom, non-Chrome validation; 4 responsive widths |
| Billing / limits | None exists; provider-reported cost stats only | Cost/usage display styling only | None | None | **App billing/quota excluded** (not present) | Preserve "subscription ≠ API key"; do not show costs for fixture if misleading |
| App entry / onboarding | No onboarding/auth; landing absent; LearnHarness `/` is graph home | Landing header/hero/CTA; new-chat empty state | `/` becomes public landing; graph home moves `/graph`; CTA opens `/chat/new` | Minimal first-run state via existing empty profile; no fake login | Multi-step onboarding, accounts | Nav Docs route vs anchor; public-to-app transition |
| Public landing page | Absent | **Add** full Phase 1 landing with verified copy, logo/illustration/type, responsive/accessible | None | 7-section editorial page at `/` | Live product preview screenshot is a real app capture, not a fake UI | Final copy approved against evidence; docs/anchor destinations |
| Responsive / tablet / mobile | Desktop-only engine shell | Add responsive sidebar drawer, topbar, transcript, composer, settings, graph, chain table, plugin shell | Responsive adaptations of existing components, not separate mobile app | Breakpoint tests at 1440/1024/768/390 | Dedicated touch/tablet native apps | Dialog/graph touch patterns; real-device checks |
| Dummy / seed data | Test fixtures exist in clone; no user-facing seed path | Demo labels/banners only where needed | None to production stores | **Seed/reset script** for isolated `LH_DATA_DIR` profile | Fake provider responses inside components | Whether an offline deterministic send demo is required; see decisions |
| Brand, monochrome tokens & motion | Theme/token mechanism exists | **Add** approved logo/wordmark, fonts, illustrations, monochrome tokens and CSS-only motion layer | Default app appearance moves to OpenHarness monochrome; semantic statuses use text/icons/borders | Font/asset hosting and token mapping | Animation library (not needed); introducing chromatic status colours | Font licences/local hosting; token migration breaks hard-coded component colours |
| Electron desktop shell | Source preserved; desktop host, IPC, subscription storage | Not restyled in MVP | None | None | **Deferred** — web-first milestone; no Electron build/demo | Electron runtime/packaging/subscription storage unverified |

## 5. Excluded or deferred — explicit wording

| Term | Meaning here |
|---|---|
| **Deferred from MVP demo** | Code remains; not required for milestone acceptance or demo script; may still be visible/preserved; not claimed verified live |
| **Preserved for product vision** | Retained unchanged in architecture and must not regress during adaptation |
| **Excluded from MVP** | Not built for milestone; if already absent it stays absent (collaboration, billing, localization) |
| **Deferred platform** | Electron desktop packaging and native-dependent flows (web-first decision D-003) |
| **Not authorised** | Removing any verified LearnHarness capability, rewriting the engine, adding fake provider auth, public deployment before security/licence gates |

## 6. Trade-offs

1. **Adapt the real app vs build a lightweight mock MVP.** Real adaptation is more complex and exposes existing gaps, but it satisfies "not static screenshots" and preserves the learning engine. A separate mock would duplicate UI and lose the differentiators.
2. **Seeded real data vs fake in-component data.** Seeding the existing stores exercises real APIs/components and avoids damaging architecture; it cannot alone demonstrate new model generation without a provider.
3. **Landing at `/` vs preserving graph home at `/`.** Approved design uses `/` for the public page; moving the graph home to `/graph` is a contained route/link change but needs a caller audit.
4. **Keep settings modal vs add `/settings` page.** Keeping the modal minimises breakage; a standalone page could look cleaner but duplicates navigation/state unless carefully wrapped.
5. **Local-only milestone vs public hosted demo.** Local loopback demo avoids public-deployment blockers; a public URL makes multi-user auth, sandboxing, credential protection and hardening immediate P0 scope.
6. **Broader preserved UI vs minimal restyle.** Restyling only the demo-critical screens limits regression risk, but untouched coloured/advanced surfaces may look inconsistent. Monochrome token baseline should apply app-wide; advanced surfaces can be polished after the gate.

## 7. Decisions required before implementation

1. Approve this product scope and the capability dispositions, including the recommended `get started` route flow and keeping `/settings` as a modal in the MVP.
2. Confirm whether **the milestone demo is local-only or publicly deployed**. This changes the security scope from guardrails to public-deployment blockers.
3. Confirm how LearnHarness source enters the OpenHarness repository (`ARCHITECTURE-ADAPTATION-PLAN.md` §2) and approve licence/provenance hygiene.
4. Confirm milestone demo depth: seeded existing sessions only, or also an explicit deterministic local-mock send flow using the existing custom-endpoint mechanism.
5. Confirm the `Docs` nav destination (on-page anchor vs separate route) and whether the optional context panel is in MVP or later.
6. Confirm the unresolved test/provider/Electron/Linux-CI items are accepted as tracked gaps for the MVP (not resolved), and name the Linux/WSL verification environment available.

## 8. Approval gate

This document is planning only. No source changes, dependency installs, UI implementation or architecture changes are authorised by it. Implementation begins only after the user reviews the complete Phase 3 package and gives explicit approval.
