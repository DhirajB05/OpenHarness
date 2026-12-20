# OpenHarness — UI/UX Brief

**Phase:** 1 — UI/UX design  
**Status (corrected 2026-12-20, D-030):**
- **Landing-page visual direction:** approved (for later Phase 5 implementation).
- **Main chat interface:** initial visual direction only — not final.
- **Individual application page wireframes:** pending approval — finalize and approve one by one before Phase 5 UI work.
- **Complete application UI/UX:** not finalized / not approved as a whole.
- **Previously generated generic wireframe collages:** rejected; do not use or treat them as approved designs.

This brief and its draft artefacts are design inputs, not blanket approval of the application UI. Phase 4 is authorised for integration and baseline verification only; no screen redesign or application UI implementation may start. Phase 5 UI work requires individually approved wireframes and explicit approval.

## 1. Goal

Create a coherent web-first OpenHarness experience using the approved visual direction, while keeping functionality grounded in LearnHarness. This phase is design-led. It may inspect existing UI source read-only and may build a UI-only prototype for review, but it must not change product logic, providers, authentication, persistence, APIs or the learning engine.

## 2. Approved visual references

- `../../assets/references/landing-page-approved.png` — landing hero direction.
- `../../assets/references/new-chat-direction.png` — new-chat workspace direction.

They are visual direction references, not pixel-perfect specifications and not complete page designs. Improve actual spacing, typography, responsive behaviour, accessibility and asset quality.

## 3. Landing page

### Hero composition

- Compact header with pixel-step logo/wordmark.
- Navigation: Product, Features, Open Source and Docs; determine whether these are page anchors or routes during design.
- One primary `Get Started` action.
- Small `AI / LEARNING / REASONING` descriptor, only if it remains visually quiet.
- Main headline: `From Answers to Understanding.`
- Short supporting copy, ideally one or two lines at desktop.
- One primary action and one low-emphasis secondary action.
- Single product-relevant editorial illustration on the right; use `LOGO-AND-ILLUSTRATION-SPEC.md` for the approved open-book + structured learning/code/knowledge composition. Do not substitute a mascot or generic brain illustration.

### Below-the-fold section architecture

Create a restrained full landing-page structure. The exact capability copy must wait until LearnHarness features are evidenced; Phase 1 may design structure and placeholder labels only.

1. **Hero** — approved direction; refine spacing and responsive behaviour.
2. **Product explanation** — a concise statement of what OpenHarness is and how its learning/reasoning approach differs from a generic answer box.
3. **Core workflow** — an editorial step sequence; use only steps verified in LearnHarness (do not invent terms such as diagnose/plan/practice unless source evidence supports them).
4. **Core capabilities** — up to three or four strongest verified capabilities, presented as editorial blocks or a product walkthrough, not a grid of generic cards.
5. **Workspace preview** — one large, legible product screenshot or composed UI preview.
6. **Open and extensible model approach** — describe only provider and local-model integrations verified after the repository audit.
7. **Closing CTA and footer** — one decisive action, concise navigation and source links.

Sections 2–6 are proposed structure, not approved product claims. Their content and inclusion must be reconciled with the LearnHarness reuse map and the student's actual MVP scope. Do not add sections merely to make the page longer.

## 4. Application shell / new chat

The new-chat direction reference (not yet a finalized screen) establishes:

- persistent left sidebar for new chat and session history;
- central workspace with a quiet empty state;
- concise welcome message;
- only a few useful suggested starting actions, if these map to real workflows;
- composer anchored near the bottom of the central workspace;
- compact, purposeful top-right controls;
- monochrome treatment and thin separators.

Do not copy sample chat titles, icons or sample content from the generated reference as requirements.

## 5. Active conversation screen

Design this as a primary screen, not an afterthought. The default should be one central reading column, with any supporting panel optional and closed by default.

Include designs for:

- user message;
- assistant answer with headings/lists;
- code and formatted content if supported;
- source/citation presentation if supported;
- assistant working/streaming status (status and tool activity only; do not expose hidden chain-of-thought);
- message actions and retry/error states;
- composer with multiline input, send/stop, keyboard behaviour and attachment affordance only if supported;
- optional context/knowledge panel only if a verified workflow justifies it.

## 6. Screen and route scope

Use `SCREEN-INVENTORY.md` as the working list. Route names are provisional. Do not create login, account, profile, billing, provider, knowledge-graph, learning-path or admin screens unless LearnHarness contains the feature or the user approves it. Map existing features first, then design the minimum navigation and page set that exposes them.

## 7. Interaction and state design

For every approved control, specify:

- purpose and expected action;
- default, hover, focus, pressed, disabled and loading states as applicable;
- keyboard interaction and accessible name;
- success, empty, error and unavailable outcomes;
- mobile behaviour and whether the control moves, collapses or becomes a drawer.

See `INTERACTION-STATES.md` and `USER-FLOWS.md`.

## 8. UX principles

- Default to one central conversation column.
- Do not overload the first-use screen.
- Keep composer and conversation readable at common widths.
- Distinguish learning guidance from ordinary answer content through hierarchy, not colour.
- Show user-facing progress (status, activity, concise summary) rather than hidden internal reasoning.
- Preserve user control over sessions, model choice and context where the existing product supports those actions.
- Every visible control must have a defined, working destination/action in the final MVP.

## 9. Phase 1 deliverables

1. Complete screen/page inventory and public landing-page section map.
2. Landing page desktop/tablet/mobile composition.
3. New-chat app shell desktop/tablet/mobile composition.
4. Active conversation composition and key message/streaming/error states.
5. Core user-flow diagrams and control behaviour.
6. Finalized `DESIGN-SYSTEM.md` (fonts, logo, colour, spacing, grid, breakpoints, components, states and motion rules).
7. Illustration specification and asset treatment.
8. Review at 1440px, 1024px, 768px and 390px or nearest practical widths.
9. User-facing checkpoint with open decisions and approval request.

## 10. Constraints

- Black, white and neutral grayscale only.
- Do not force a mascot character; the current landing artwork is explanatory illustration.
- Do not invent or promise unverified product capabilities.
- Do not start deep REA/Graphify repository investigation before UI approval.
- Do not change backend, auth, provider, persistence, APIs, learning engine or architecture in Phase 1.
