# OpenHarness — Phases and Approval Gates

The project is intentionally sequential. OpenCode must complete the active phase, present its output and stop for user approval before advancing.

| Phase | Name | Work allowed | Exit condition |
|---|---|---|---|
| 0 | Pack/workspace setup | Read instructions, locate LearnHarness read-only, verify skill/tool status; no product changes | User accepts workspace/tooling report |
| 1 | Complete UI/UX design | Public page and sections, app shell, active chat, flows/states, visual tokens, responsive design, UI-only prototype | User writes `UI APPROVED — PROCEED TO PHASE 2` |
| 2 | LearnHarness / REA / Graphify audit | Read-only source graph and app-behaviour investigation; capability/reuse map | User accepts evidence-based reuse map |
| 3 | Product and technical planning | Reconcile milestone requirements, decide Reuse/Modify/Add/Exclude, architecture/compatibility plan, issues and task plan | User approves implementation plan |
| 4 | Foundation and integration | Approved integration path; preserve LearnHarness functionality; satisfy Next.js/React Context milestone requirements where compatible | Foundation passes agreed checks and user accepts checkpoint |
| 5 | Feature adaptation | Apply approved OpenHarness differences and adapt verified LearnHarness workflows | Feature acceptance checks pass and user accepts checkpoint |
| 6 | QA and polish | Functional, visual, accessibility, responsive, performance and regression checks | QA report accepted |
| 7 | Milestone preparation | README, GitHub evidence, student-authored assumptions, demo path, presentation materials | Final milestone review accepted |

## Phase 1 boundaries

Allowed:
- Read-only inspection of the existing UI and relevant routes/components.
- Use the approved images as references.
- Create UI specifications, screen maps, interaction descriptions, design tokens and responsive prototypes.
- Use mock data clearly labelled as mock for visual review.
- Make isolated UI-only changes only after listing the exact files to be changed.

Not allowed:
- Deep REA/Graphify audit before UI approval.
- Rewriting architecture or changing framework/package manager.
- Changing backend/API/provider/authentication/persistence logic.
- Replacing the learning engine or removing existing features.
- Claiming core capabilities that have not been evidenced.

## Later gates

- Phase 2 must produce a source-evidenced Reuse / Modify / Add / Exclude / Unknown map.
- Phase 3 must resolve the milestone/framework conflict, MVP scope, providers, ownership and tasks before implementation.
- Phases 4–5 must not begin until the implementation plan is approved.
- Every destructive, architectural or provider-auth change requires explicit user approval even if it appears in the plan.

## Approval is explicit

Approval of one screen or one image is not approval of Phase 1. The user must have reviewed the landing page (including below-fold structure), app shell/new-chat, active conversation, key states, responsive behaviour and design-system draft, unless they explicitly narrow the agreed scope.

## Stop behaviour

At each phase exit, report:
1. Work completed.
2. Files/screens changed.
3. Checks and evidence.
4. Remaining issues and unknowns.
5. Next phase and exact approval required.

Then stop. Never infer approval or continue automatically.
