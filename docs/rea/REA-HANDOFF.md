# REA Handoff — OpenHarness

## Responsibility split

- **REA** investigates app/runtime behaviour and supported application internals.
- **Graphify** maps repository source code, relationships and architecture.
- **OpenCode** coordinates tools, verifies source evidence and later implements approved changes.
- **User** approves stage transitions, reuse decisions and implementation scope.

REA is not the coding agent and must not autonomously rewrite LearnHarness.

## Gate

Do not start the deep LearnHarness audit until the user explicitly writes:

`UI APPROVED — PROCEED TO PHASE 2`

## After approval

1. Confirm the local LearnHarness repository path and Git state.
2. Verify the REA MCP connection and installed version/capabilities.
3. Verify Graphify's OpenCode skill/tool is installed and available.
4. Generate/query the source graph with Graphify.
5. Use REA selectively for app/runtime behaviour that source inspection alone cannot establish.
6. Cross-check important findings against actual source files and tests.
7. Produce `docs/rea/LEARNHARNESS-REUSE-MAP.md`.
8. Present Reuse / Modify / Add / Exclude / Unknown decisions with evidence.
9. Stop for the user's acceptance before implementation planning.

## Do not

- Claim REA inspected the source repository if it did not.
- Use REA for tasks Graphify/direct source inspection handles better.
- Modify product source during the audit.
- Assume provider subscriptions, OAuth, routing or local inference are supported without evidence.
- Treat inferred behaviour as verified fact.
