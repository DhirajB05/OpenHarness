# Graphify Findings — LearnHarness Code Graph

**Audit date:** 2026-12-20
**Repository:** `C:\Users\dhira\learnharness` (read-only clone)
**Commit:** `36068401b2eea463b955e7783ef20a6bb19dea66` — v0.9.2
**Tool:** `graphifyy` 0.9.131 (Python, installed via `uv tool`), OpenCode Graphify skill installed
**Output:** `C:\Users\dhira\learnharness\graphify-out\` — `graph.json`, `GRAPH_REPORT.md` (≈85 KB), `graph.html`, `.graphify_analysis.json`
**Mode:** Code-only AST extraction. The clone's working tree is unmodified except for this generated untracked folder.

## 1. Extraction summary

| Metric | Value |
|---|---|
| Graph nodes | 14,295 |
| Graph edges | 42,044 |
| Communities detected | 431 |
| Extracted edges | 98% (inferred edges 2%, confidence 0.85) |
| Code files AST-extracted | 1,380 |
| Skipped non-code files | 124 |
| Skipped sensitive files | 2 (`cert.pem`, `key.pem`) |
| Unclassified files | 26 |
| Files with no extracted symbols | 65 |

**Syntax / extraction warnings:** `plugins/rich-code-blocks/tests/browser.mjs` and `tests/tex-source.test.ts` produced syntax-error warnings during extraction (likely browser/TS syntax outside the parser's grammar); they were excluded from AST symbols.

**Community labels:** Automatic LLM community naming did not run because no LLM API key / logged-in CLI was available (`claude -p` not logged in). Community labels in the report are therefore placeholders derived from member hubs; the structural graph itself is complete for code-only extraction.

**Not included:** docs/PDF/image semantic extraction (requires an LLM key), runtime traces, and non-code assets. No Graphify MCP server registration was applied; the CLI graph files were used directly.

## 2. God nodes (highest-degree)

From `GRAPH_REPORT.md` / `graph.json`:

| Node | Degree | Interpretation |
|---|---|---|
| `react` | 340 | Ubiquitous UI framework import across components |
| `@earendil-works/pi-ai` | 225 | Central model/agent SDK dependency used by agents, providers and server code |
| `react-dom` | 182 | Browser rendering entry |
| `LhMessage` | 157 | Core persisted conversation message contract shared across store/server/UI |
| `Chat()` | 148 | Main conversation component hub |
| `cn()` | 129 | Shared class-name utility used throughout the component tree |
| `useInteractionLayers()` | 115 | Shared overlay/dialog interaction-stack hook |
| `InteractionLayersProvider()` | 105 | App-wide overlay/modal coordination provider |
| `createPluginHost()` | 100 | Plugin host construction hub |
| `handleChatInput()` | 96 | Central composer input handler (attachments, commands, send/steer paths) |

## 3. Community hubs and architecture relationships

Graph communities (431) cluster around a small set of large hubs. The hub names match the source-observed architecture and confirm the layering:

| Hub | Role in the architecture |
|---|---|
| `chat.tsx` | Conversation transcript + turn controls; consumes message contracts and event streams |
| `agent-section.tsx` | Settings → Agent/providers; keys, endpoints, file-access settings, external CLI controls |
| `core/plugins.ts`, `plugin-manager.ts`, `plugin-ui-host.tsx` | Plugin API v1 contract, browser plugin lifecycle and host-rendered plugin UI |
| `settings-dialog.tsx` | Modal settings shell hosting all sections |
| `sidebar.tsx` | Session/history, folders, kind filter, activity and plugin entries |
| `extraction.ts` | Session → knowledge-graph extraction pipeline |
| `acp-agent.ts` | Antigravity ACP managed-agent adapter |
| `side-thread.tsx` | Inline side-question companion UI |
| `chat-handler.ts` | Server-side chat request entry and turn admission |
| `store/chats.ts` | Filesystem chat persistence (plain JSON records) |
| `model-catalog.ts` | Provider/model catalog, key presence, role pins and slots |
| `server/index.ts` | Server composition root exposing transports to API routes |
| `native-messages.ts` | Native message conversion/adaptation for providers |
| `core/side-chat.ts` | Side-question domain logic and persistence |

**Relationships observed in the graph and confirmed by source reading:**

- **Browser → Server boundary:** `components/` routes call `app/api/*` handlers, which delegate to `src/server` composition (`chat-handler`, `turn-runs`, `jobs`, `plugin-transport`, `subscriptions`, `stt`, `graph` APIs) rather than embedding store logic in components.
- **Core domain isolation:** `src/core` holds pure contracts/domain logic (`contracts/*`, `graph`, `question-core`, `plan-tree`, `compaction`, `themes`, `settings-resolution`, `side-chat`, `coverage`) shared by server, agent and browser code. The high-degree `LhMessage` node reflects this shared message contract.
- **Agent layer:** `src/agent/teacher-agent.ts` builds prober/teacher/practice agents on `@earendil-works/pi-ai`; tools live under `src/agent/tools/*`; subagents under `src/agent/subagents/*` (researcher, extraction, demo-builder, visual-maker, PDF pipeline, submit-agent). Provider adapters (Claude Code CLI, Antigravity ACP, custom OpenAI-compatible, subscription bridge) sit alongside the Pi model layer.
- **Storage layer:** `src/store/*` provides atomic-write JSON/JSONL stores for chats, jobs, graph ledger, settings, prompt overrides, theme/render settings, plugin data/task records and auth; `src/core/plugins.ts` consumes stores via plugin data-path adapters.
- **Plugin trust boundary:** plugin host is a first-class hub (`createPluginHost`, plugin manager/UI host) spanning server plugin transport, manifest/catalog, frontend asset allowlist, plugin views and backend bridge; the graph confirms plugins are loaded by the host process (no sandbox module).
- **Settings complexity:** `agent-section.tsx` and `settings-dialog.tsx` are among the largest hubs, consistent with the many provider/auth/dictation/search/file-access controls found in the settings UI.
- **Chat lifecycle hub:** `Chat()` / `handleChatInput()` connect transcript rendering, composer attachments/dictation/model picker, side chats, plans, question/problem docks and stats to the API routes.

## 4. How the graph was used in the audit

- Confirmed the top-level layering and identified the highest-risk shared nodes (`LhMessage`, agent SDK, chat handler, plugin host, interaction layers) before touching or recommending changes.
- Guided source inspection order for routing, store, agent tools/subagents and plugin host.
- Cross-checked the source-derived route/tool inventory and community hubs; all audit decisions remain anchored to named source files, runtime probes or test evidence, not graph inference edges (2% inferred edges are not treated as facts).

## 5. Limitations

- Labels are placeholder community names; no semantic doc/PDF graph.
- Two files had parse warnings; symbols from those files are absent from the graph.
- Sensitive files (`cert.pem`, `key.pem`) were skipped by design.
- Graphify reflects static code structure at the inspected commit only; it does not prove runtime behaviour, credential availability or test outcomes. Runtime evidence is in `PRODUCTION-VERIFICATION.md` and `REA-INVESTIGATION.md`; test evidence is in `TEST-VERIFICATION.md`.
