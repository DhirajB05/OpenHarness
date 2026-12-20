# OpenCode Quickstart — OpenHarness

## 1. Place the pack safely

- Open the actual LearnHarness/OpenHarness repository as the OpenCode workspace.
- Copy/merge the pack files into the repository root. **Do not blindly overwrite an existing `AGENTS.md`, `README.md`, `.opencode/agents/` or configuration.** Compare and merge the instructions.
- Keep `assets/references/` and the `docs/` tree available to the agent.

## 2. Check OpenCode discovery

OpenCode's current project conventions are:

- project instructions: `AGENTS.md`;
- project agents: `.opencode/agents/<name>.md`;
- project commands: `.opencode/commands/<name>.md`;
- project skills: `.opencode/skills/<skill-id>/SKILL.md`.

Verify with the OpenCode agent/command/skill pickers or the current CLI help after opening the workspace. See official docs linked in the pack manifest.

## 3. Start with status

Run:

`/openharness-status`

Expected result: Phase 1 — UI/UX design; Phase 2 and later remain locked.

## 4. Run the current phase

Run:

`/openharness-next`

OpenCode should use `ui-ux-designer` and `openharness-visual-language`, plus Taste Skill only for the public landing page if installed.

## 5. Review the UI

Run:

`/openharness-ui-review`

Review the produced screens and request revisions as needed. A revision keeps the project in Phase 1.

## 6. Unlock Phase 2 only after approval

When satisfied with the complete UI package, send exactly:

`UI APPROVED — PROCEED TO PHASE 2`

Then run:

`/openharness-rea-audit`

OpenCode must verify REA/Graphify availability, investigate read-only and stop after producing the reuse map for user approval.

## Notes

- Do not paste API keys, passwords or subscription tokens into the repository.
- Review all third-party skill installers and generated configuration diffs.
- External skills are not included in this pack; install them separately after source verification and approval.
