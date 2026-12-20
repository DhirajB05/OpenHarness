# OpenHarness — Project Instructions for OpenCode

## Project intent

Build **OpenHarness** by adapting the existing **LearnHarness** project. Preserve useful working functionality, workflows, integrations and architecture wherever possible. Do not independently reinvent features that LearnHarness already provides.

## Mandatory phase gate

- Current active phase: **Phase 1 — Complete UI/UX design**.
- Work only on Phase 1 UI/UX deliverables and isolated UI-only prototype changes.
- Do not begin deep REA/Graphify investigation, architecture changes, provider/auth/persistence changes, feature integration or milestone implementation until the user explicitly approves the completed UI checkpoint.
- Required approval phrase: **`UI APPROVED — PROCEED TO PHASE 2`**.
- Praise, silence, approval of one screenshot or a request to refine one detail is not approval to advance.
- At every phase exit, present evidence and stop for the user's explicit decision.

## Phase 1 scope

Phase 1 includes:

1. Public landing page — complete page structure, hero, below-fold sections and navigation destinations.
2. Brand system — pixel-step logo direction, wordmark, font families, type scale and usage.
3. Visual system — grayscale palette, spacing, grid, responsive breakpoints, borders, radii and component rules.
4. Landing illustration — coherent product-relevant illustration communicating learning, reasoning and connected knowledge.
5. App shell/new-chat state — sidebar, history, central workspace, top controls and composer.
6. Active conversation — user/assistant messages, working/streaming status, composer and message actions.
7. Interaction states — focus, hover, disabled, loading, empty, error and unavailable states.
8. User flows and responsive layouts — desktop, tablet and mobile.

Read these sources before Phase 1 work:

- `docs/design/UI-UX-BRIEF.md`
- `DESIGN-SYSTEM.md`
- `docs/design/LOGO-AND-ILLUSTRATION-SPEC.md`
- `docs/design/BRAND-DIRECTION.md`
- `docs/design/SCREEN-INVENTORY.md`
- `docs/design/INTERACTION-STATES.md`
- `docs/design/USER-FLOWS.md`
- `docs/design/UI-UX-APPROVAL.md`
- `assets/references/`

You may inspect existing UI source read-only to understand reusable visual patterns, but do not perform the deep capability/architecture audit before Phase 1 approval.

## Design decisions already established

- Product name: **OpenHarness**.
- Foundation: existing LearnHarness project.
- Initial delivery: web-first.
- Audience: broad/everyone.
- Application: desktop-workspace oriented with responsive behaviour.
- Palette: black, white and neutral grayscale only; no chromatic accents or coloured gradients.
- Art direction: editorial, minimal, generous whitespace and strong typographic hierarchy.
- Typography direction: geometric/contemporary sans for display and UI, sparing italic serif emphasis, monospace for metadata/code. Exact font families are proposed, not locked; see `DESIGN-SYSTEM.md`.
- Logo direction: ascending pixel-step symbol plus clean sans-serif wordmark; final vector asset still pending.
- Illustration direction: a single cohesive open-book/learning/knowledge composition; no generic robot or vague mascot character.
- Current references are visual directions, not pixel-perfect specs or complete page designs.

## Core functionality — do not invent or delete

The full LearnHarness feature set has not yet been audited. `docs/product/CORE-FUNCTIONALITY-MAP.md` is the checklist for Phase 2. Do not claim any candidate capability exists until verified. Do not remove a verified LearnHarness capability without explicit user approval. Keep Reuse / Modify / Add / Exclude / Unknown decisions evidence-based.

## LearnHarness, Graphify and REA responsibilities

- **OpenCode** is the coding agent/orchestrator and later implements approved changes.
- **Graphify** maps local source-code relationships, modules and architecture.
- **REA (Reverse Engineer Anything)** investigates supported app/runtime behaviour and internals where source mapping alone is insufficient.
- Direct source inspection and tests must verify important findings.
- REA/Graphify deep inspection begins only after Phase 1 approval, starts read-only and stops for user review of the reuse map.
- Never claim a tool or skill ran if it was not actually available and used.

## Existing code and architecture

- Inspect before editing. Preserve the actual package manager, framework conventions, routes, state management and working behaviour unless a documented decision justifies change.
- The supplied milestone requires Next.js. Verify the LearnHarness framework and create a compatibility assessment before any migration proposal.
- The milestone requires React Context and realistic dummy data; backend/API integration is not required for that milestone.
- Avoid destructive commands, broad rewrites, bulk dependency upgrades, migrations or deletion of features without explicit approval.
- Never assume subscription plans are equivalent to API access. Verify each provider's authentication method and terms.

## Required skills and tools

Use `docs/tooling/SKILL-INTEGRATION.md` for the current source, purpose and safe use of Taste Skill, Graphify, pstack, REA, React Bits, GSAP and 21st.dev.

- Taste Skill: public landing-page art direction and browser QA only; not the app dashboard design authority.
- Graphify: source graph after Phase 1 approval.
- REA: runtime/app investigation after Phase 1 approval.
- pstack: engineering workflow support; never bypass approval gates.
- React Bits and 21st.dev: selective component references only.
- GSAP: restrained, approved motion only after static UI approval; respect reduced motion.

Check installation and compatibility before use. Review remote installer/configuration diffs before applying them. Do not leak API keys/tokens.

## Communication and reporting

At the start of each phase, report the objective, allowed scope, planned files, tools/skills needed and exit criteria.

After a work unit, report:
- files/screens changed;
- visual/functional result;
- checks and evidence;
- unresolved issues/unknowns;
- whether the phase gate is met.

Do not silently move to the next phase.
