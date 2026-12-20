# Files to Create in the Actual OpenHarness Repository

This separates project-control files in the pack from artefacts that must be produced during the staged workflow.

## Included in this pack

- `AGENTS.md`, `README.md`, `PACK-MANIFEST.md`
- `PRODUCT-ASSUMPTIONS.md` — blank student-authored scaffold only
- `DESIGN-SYSTEM.md` — detailed draft, finalized during Phase 1
- `.opencode/agents/*.md`
- `.opencode/commands/*.md`
- `.opencode/skills/*/SKILL.md`
- `docs/**/*.md` (including the capability audit and reuse-map template)
- `assets/references/*.png`

## Create or complete during the workflow

| File / artefact | Phase | Owner | Notes |
|---|---|---|---|
| `PRODUCT-ASSUMPTIONS.md` | Before coding / milestone requirement | Students | Must be written by students, not AI-generated |
| `WIREFRAME` (Figma link or export) | 1 | Design team | Page structure, navigation, forms, buttons, cards, user flow and key interactions |
| `DESIGN-SYSTEM.md` final | 1 | UI/UX | Exact font families, logo, colour tokens, type scale, spacing, components and states |
| Landing page designs (all included sections) | 1 | UI/UX | Hero plus only justified below-fold sections; content grounded in verified product capabilities |
| App shell/new-chat design | 1 | UI/UX | Desktop/tablet/mobile |
| Active conversation design | 1 | UI/UX | Messages, status, composer and error/empty states |
| `docs/rea/LEARNHARNESS-REUSE-MAP.md` | 2 | OpenCode + Graphify + REA | Fill from `LEARNHARNESS-REUSE-MAP-TEMPLATE.md`; evidence-based Reuse / Modify / Add / Exclude / Unknown |
| `docs/implementation/IMPLEMENTATION-PLAN.md` | 3 | Team + OpenCode | Completed from template and approved before implementation |
| GitHub Issues | 3 onward | Team | Description, expected outcome, assignee and priority |
| GitHub Project / task plan | 3 onward | Team | Dependencies, owner, status and milestones |
| Next.js application / integration | 4–5 | Implementation | Preserve LearnHarness behaviour; satisfy milestone requirement or document conflict first |
| Reusable React components | 4–5 | Implementation | Reuse/adapt existing components where possible |
| React Context | 4–5 | Implementation | Demonstrate createContext, Provider, useContext and shared state |
| Dummy data | 4–5 | Implementation | Realistic mock data; backend/API not required for this milestone |
| QA report / screenshots | 6 | Team + OpenCode | Actual checks and tested flows, not claims |
| Final presentation / demo | 7 | Team | Required presentation topics and live working MVP |

## Do not create blindly

Do not add speculative routes, features, APIs, provider support or framework migrations because a starter template commonly contains them. Inspect LearnHarness and the approved scope first.
