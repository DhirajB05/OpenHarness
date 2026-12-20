# OpenHarness — Product Brief (Working Context)

## Product identity

OpenHarness is an open, extensible learning and reasoning environment built by adapting LearnHarness.

## High-level promise

**From Answers to Understanding.** Help people explore concepts, reason through problems and build connected understanding rather than simply collecting answers.

## Audience

Broad audience / everyone. Do not narrow to a single profession or student segment without new user evidence.

## Product foundation

LearnHarness is the functional baseline. OpenHarness should preserve working learning workflows, knowledge representation, provider integrations and useful supporting tools where appropriate. Changes must be based on a concrete product or milestone need, not novelty for its own sake.

## Core capability inventory

The actual baseline is not yet verified. Phase 2 must inspect these areas against the repository and running app using `docs/product/CORE-FUNCTIONALITY-MAP.md`:

- conversation lifecycle and session history;
- learning diagnosis / assessment, if present;
- learning plans or personalized sequences, if present;
- teaching, concept explanation and guided learning;
- practice, exercises, feedback and progress, if present;
- knowledge graph / connected knowledge representation, if present;
- background research or delegated agents, if present;
- visual and interactive learning tools, if present;
- code/problem-solving workflows, if present;
- files, context, citations and retrieval, if present;
- model/provider selection and authentication;
- persistence, settings, user/session preferences and data controls.

This list is an audit checklist, not a promise that every capability exists or must be in the milestone MVP. Never remove a verified LearnHarness capability simply because it is not visible in the new OpenHarness mockup.

## Delivery direction

Web-first for the initial release. The application should feel like a spacious desktop workspace while responding sensibly to tablet and mobile screens. Do not require Electron for the first release.

## Model/provider direction

Aim to accommodate, where technically and contractually supported:

1. Provider access through official subscription-linked integrations or OAuth flows.
2. User-provided API keys (BYOK).
3. Open-source and locally hosted models.
4. Hosted open-weight model endpoints.

Keep these access types distinct. Do not describe a provider as supported until authentication, terms, adapter implementation and actual behaviour are verified.

## Local-first direction

Local-first is a working preference, not a promise of offline operation. Validate existing storage, sync, auth and model architecture before making guarantees or proposing changes.

## Milestone MVP vs long-term product

The supplied sprint milestone requires a working MVP, Next.js, React/TypeScript, reusable components, React Context and dummy data. Backend/API integration is not required for the milestone. The team must distinguish:

- existing LearnHarness capabilities preserved in the wider OpenHarness product;
- UI flows included in the milestone demonstration;
- future capabilities not implemented for the milestone.

## Not decided yet

- exact differences from LearnHarness;
- prioritized milestone feature subset;
- final public landing page section copy;
- exact routes and navigation destinations;
- provider list/auth methods;
- persistence and offline guarantees;
- product-launch scope beyond the milestone.

Resolve these through the staged workflow and evidence; do not invent them.
