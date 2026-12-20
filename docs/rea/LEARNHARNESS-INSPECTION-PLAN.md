# LearnHarness Inspection Plan — Phase 2

**Gate:** Locked until explicit Phase 1 UI/UX approval.  
**Mode:** Read-only investigation first.

## Roles of the tools

- **OpenCode:** coding agent/orchestrator; reads the repository, invokes tools, writes reports and later performs approved changes.
- **Graphify:** maps the local source repository into a queryable code/dependency knowledge graph. Use it to discover modules, imports, call relationships and architectural hubs.
- **REA (Reverse Engineer Anything):** investigates application behaviour/runtime and supported app internals through MCP/CLI where source inspection alone does not explain a workflow. Use only capabilities supported by the installed REA release and target type.
- **Direct source inspection:** verify every important Graphify/REA claim against the actual files and code.

REA and Graphify are complementary; neither replaces OpenCode or the user's approval.

## Investigation questions

1. What framework, runtime, language versions and package manager does LearnHarness actually use?
2. What are the routes, page entry points and major UI components?
3. What are the complete user-facing product capabilities? Use `docs/product/CORE-FUNCTIONALITY-MAP.md`.
4. What are the major flows and how do they connect?
5. How are conversations, sessions, learning progress and knowledge/context represented?
6. What state-management approach is used? Where is state persisted?
7. Which model/provider adapters and authentication mechanisms exist?
8. Which external services, API routes, background jobs and agents exist?
9. Which UI components can be reused without modification?
10. Which components need visual-only adaptation?
11. Which behaviour changes are required by an approved OpenHarness decision or milestone?
12. What genuinely does not exist and would need to be added?
13. What conflicts with the supplied milestone's Next.js and React Context requirements?
14. What can be included in the milestone MVP with dummy data while preserving the longer-term product design?

## Procedure

1. Confirm the local LearnHarness repository path and current Git state.
2. Confirm REA MCP is connected and identify its installed version/capabilities.
3. Confirm Graphify is installed and its OpenCode integration is available.
4. Build or refresh the graph for the local LearnHarness repository. Record graph path/version/time.
5. Query major subsystems, imports, route-to-component relationships and high-connectivity modules.
6. Use REA selectively for app behaviour/runtime details that source mapping alone cannot establish.
7. Verify important findings by opening source files and, where safe, running existing tests or the app read-only.
8. Record observations, test evidence, inference and unknowns separately.

## Required output

Create `docs/rea/LEARNHARNESS-REUSE-MAP.md` from `docs/rea/LEARNHARNESS-REUSE-MAP-TEMPLATE.md`. Use `docs/product/CORE-FUNCTIONALITY-MAP.md` as the capability checklist. Do not fill the implementation-plan template until Phase 3.

For every capability, include Reuse / Modify / Add / Exclude / Unknown, source paths, symbols/routes, evidence, dependencies, risk, milestone relevance and approval requirement.

## Safety

- Start read-only; do not edit product source files.
- Do not run migrations, rewrite architecture, remove features or update dependencies.
- Do not reverse-engineer third-party proprietary binaries/services. Target the local LearnHarness project and app behaviour the user has authority to inspect.
- Do not invent findings or say a feature works unless it was actually verified.
- Present the reuse map and stop for user review.
