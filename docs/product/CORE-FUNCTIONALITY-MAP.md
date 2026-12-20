# OpenHarness — Core Functionality and LearnHarness Capability Map

**Status:** Capability inventory to verify in Phase 2. This is not a claim that every item exists in LearnHarness or must ship in the milestone MVP.

## Purpose

OpenHarness must inherit the useful functionality of LearnHarness rather than accidentally drop it during visual redesign. REA, Graphify and direct source inspection must identify the real feature set, implementation paths, state/data dependencies and user-visible behaviour.

## Phase 2 discovery sweep — do not rely on the checklist alone

Before filling the matrix, inventory the entire LearnHarness repository and running app. The matrix below is a minimum checklist, not an exhaustive feature list. Add every real feature found, even when it does not fit a predefined row.

| Inventory | Inspect | Evidence to capture |
|---|---|---|
| Pages and routes | App router/pages, route groups, layouts, navigation, dialogs and hidden/conditional screens | Route path, component, access condition |
| UI and user actions | Buttons, menus, context menus, keyboard shortcuts, slash commands and forms | User action → handler → outcome |
| Agents and tools | Agent definitions, tool schemas, MCP servers, function calls, background tasks and orchestration | Name, trigger, permissions, inputs/outputs, lifecycle |
| Learning engine | Prompts, assessment, adaptation, lesson/practice pipelines and learner state | Workflow steps, state transitions, stored artefacts |
| Models and providers | Adapters, model registry, credentials, local endpoints, routing, fallback and usage limits | Provider, model, auth path, configuration and constraints |
| Data and storage | Database schemas, files, vector/graph stores, browser/local storage, caches and exports | Data model, lifecycle, access, retention and deletion |
| APIs and services | API routes, server actions, workers, cron jobs, queues and external services | Entry point, caller, dependency and failure behaviour |
| Security and privacy | Secret handling, permissions, sandboxing, data exposure, logs and deletion controls | Trust boundary, secret location, access check and risk |
| Tests and operations | Unit/integration/e2e tests, telemetry, error reporting, build/deploy and environment config | Existing checks, coverage and operational dependency |

## Capability audit matrix

| Area to inspect | What to verify | Evidence required | Decision after audit |
|---|---|---|---|
| Conversation lifecycle | New conversation, send/stream/stop/retry, session persistence, history actions | Routes, components, handlers, state/storage | Reuse / Modify / Add / Exclude with rationale |
| Learning diagnosis | Any learner assessment, knowledge baseline or gap identification | UI route, state model, workflow implementation | Same |
| Learning plan | Any personalized sequence, goals, ordering or progress tracking | UI and service/logic paths | Same |
| Teaching / explanation | Concept explanation, lesson flow, multi-turn tutoring, content structure | UI and prompt/workflow implementation | Same |
| Practice / assessment | Exercises, quiz, answer evaluation, feedback, retries | Components, evaluator, data model | Same |
| Knowledge representation | Knowledge graph, propositions, concepts, edges, confidence or learner-state representation | Schema, graph queries, visualizations, mutations | Same |
| Research / background agents | Delegated research, asynchronous task status, tool orchestration | Agent definitions, task lifecycle, event flow | Same |
| Visual / interactive learning | Diagrams, simulations, visual tools, generated artifacts | Component catalogue, runtime dependencies | Same |
| Code/problem-solving | Code input, formatting, execution, debugging, analysis | Editor components, tools, sandbox/security boundaries | Same |
| Context and files | Uploads, document parsing, citations, retrieval, context selection | File flow, storage, indexing, references | Same |
| Model/provider system | Provider list, models, keys/OAuth/local endpoints, routing/fallback | Adapter code, auth flow, env/config requirements | Same |
| User/session data | Profile, preferences, settings, persistence, export/delete | Schema, storage, UI and permissions | Same |
| Observability / errors | Logs, error surfaces, usage/limits, retries, tracing and support diagnostics | Error pathways, event handling and UI | Same |
| Security / privacy | Secret storage, permissions, sandboxing, privacy controls, data export/delete and retention | Auth/permission checks, secret handling, schemas, settings and logs | Same |
| Collaboration / sharing | Shared sessions, links, collaboration, public/private visibility or team workspaces | Permission model, sharing routes, data access and audit trail | Same |
| Accessibility / localization | Keyboard support, screen-reader semantics, language settings and content localization | UI components, settings and tests | Same |
| Billing / limits (if present) | Plans, usage metering, quota/rate-limit behaviour and upgrade prompts | Provider/service integration, usage model and UI | Same |

## Decision rules

1. **Reuse:** feature is working and compatible; preserve it and adapt presentation only as required.
2. **Modify:** a documented OpenHarness or milestone need requires a behaviour change; state exactly what changes and why.
3. **Add:** capability is absent and explicitly required by an approved decision or milestone. New additions require user approval and an acceptance criterion.
4. **Exclude / defer:** feature exists but is outside the agreed milestone MVP; document it so it is not accidentally deleted or falsely claimed.
5. **Unknown:** evidence is incomplete; do not decide based on inference alone.

## Mandatory audit output

Create `docs/rea/LEARNHARNESS-REUSE-MAP.md` and include every row above. Each entry must include:

- capability and user-visible purpose;
- observed route/component/function/data model;
- exact source paths and relevant symbols;
- whether the behaviour was directly tested or only read from source;
- dependencies and state flow;
- Reuse / Modify / Add / Exclude / Unknown recommendation;
- risk, milestone relevance and approval requirement.

## Completeness rule

The Phase 2 auditor must add a row for every additional feature discovered in the repository, including small utilities and background behaviour. The final map should be reconcilable against the route inventory, UI action inventory, agent/tool list, API/service list and data-model inventory. “Not found” is a valid finding only after searching the relevant repository areas and recording the paths searched.

## Provider access caution

Keep these categories separate:

- official OAuth/subscription connections supported by the provider for third-party clients;
- BYOK/API key integrations;
- open-source models served locally (for example through a compatible local runtime);
- hosted open-weight model endpoints.

Do not imply that a normal consumer subscription can be used as an API credential. Verify the exact provider terms, supported OAuth route and current LearnHarness implementation before documenting support.
