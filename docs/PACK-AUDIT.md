# OpenHarness OpenCode Pack — Content Audit

**Audit date:** 19 December 2026  
**Audit scope:** Documentation, OpenCode configuration conventions, design references, phase controls and milestone traceability.

## Audit outcome

The pack has been expanded and cross-checked for internal consistency. It is a staged project-control/design-handoff pack, not an implementation of OpenHarness itself.

### Coverage verified

- **Brand:** logo mark, wordmark, illustration direction, monochrome palette and voice.
- **Typography:** candidate type families, display/body/mono roles, type scale, weights, line heights, tracking and fallback requirements.
- **Layout:** 4px spacing scale, desktop grid, margins, content widths, app sidebar/chat widths, header heights and breakpoints.
- **Illustration:** accepted open-book + structured learning/code/knowledge composition, prohibited alternatives, responsive handling and production asset requirements.
- **Public website:** hero, proposed below-fold section architecture, navigation/anchor decisions, CTA destination and footer.
- **Application:** new-chat direction, active conversation, composer, message variants, status states, history, model/provider and optional context panels, conditional on actual LearnHarness support.
- **Interactions:** focus, hover, pressed, disabled, loading, streaming, errors, empty/unavailable states, keyboard and accessibility behaviour.
- **User flows:** app entry, conversation, learning, code/problem-solving, knowledge/context, provider selection and session management.
- **Core functionality:** repository-wide discovery sweep and capability audit matrix, explicitly marked as items to verify rather than assumed LearnHarness features.
- **Reuse strategy:** source/runtime evidence, Graphify/REA role separation and Reuse / Modify / Add / Exclude / Unknown decisions.
- **Implementation:** explicit approval gates, compatibility planning, reusable components, milestone React Context/dummy-data requirements and QA.
- **OpenCode:** root instructions, subagents, commands and project-local skills use the documented `.opencode/` structure.
- **Tooling:** Taste Skill, Graphify, pstack, REA, React Bits, GSAP and 21st.dev with roles, safe-use constraints and upstream references.
- **Milestone:** traceability, student-authored assumptions, GitHub evidence and final demo checklist.

## Important boundaries and unresolved decisions

1. **The actual LearnHarness source repository was not supplied inside this pack.** Therefore no statement here claims that a listed candidate capability exists. Phase 2 must audit the actual repository and running app, record source/runtime evidence and add any discovered features missing from the checklist.
2. **Fonts remain proposed.** Manrope, Instrument Serif Italic and IBM Plex Mono are candidates for a specimen, not final user-approved choices.
3. **The logo is a direction, not a final asset.** The pixel-step mark and wordmark still need exact vector geometry and a user-reviewed lockup.
4. **The landing hero reference is accepted; the full landing page is not yet approved.** Below-fold sections must remain purposeful and capability claims must be verified.
5. **The new-chat image is a direction reference, not a finalized screen.** Active conversation and responsive app states still need Phase 1 design review.
6. **Third-party tools are documented, not installed.** Verify current upstream docs, availability and configuration diffs before installing anything. pstack is recorded as the `painhardcore/pstack` candidate; confirm this is the intended distribution before adopting it.
7. **The milestone PDF date is stale relative to this audit date.** The document lists 12 October 2026; confirm with the instructor whether a newer brief/date supersedes it.
8. **The initial `PRODUCT-ASSUMPTIONS.md` remains a student-written deliverable.** This pack deliberately leaves the answers as blank prompts.

## Structural validation

- Markdown files: 41.
- Visual reference images: 2.
- YAML frontmatter: parsed for all OpenCode agents, commands and project-local skills where present.
- Relative Markdown links: checked against files in the pack.
- Broken relative links: 0 at audit time.
- Missing referenced core workflow/design documents: 0 at audit time.
- ZIP archive: rebuilt and integrity-tested after this audit.

## Phase status

**Phase 1 — Complete UI/UX design remains active and NOT APPROVED.** The approved landing-page hero image is a visual reference only. The app new-chat image is a visual direction reference only. Do not begin the deep REA/Graphify audit or application implementation until the user provides the exact approval phrase recorded in `docs/workflow/PHASE-GATES.md`.
