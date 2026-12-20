# OpenHarness — Skill and Tool Integration Plan

**Policy:** These tools are requested by the project, but this pack does not install them. OpenCode must verify local availability, inspect current official instructions, show any installation/configuration diff and obtain user approval before changing the environment.

## Tool roles and order

| Tool | Role | When to use | Avoid |
|---|---|---|---|
| Taste Skill (`design-taste-frontend`) | Art direction, composition and browser-based visual QA for public-facing websites | Phase 1 | Not the primary authority for app/dashboard screens |
| React Bits | Optional React component and motion-effect catalogue | Phase 1 reference; install only a chosen component after approval | Whole-page templates or unnecessary animation |
| 21st.dev | Search, inspect and install individual UI components; UI review | Phase 1 selectively | Duplicating LearnHarness UI or adding components without a clear need |
| GSAP skills | Correct motion design, React lifecycle and performance patterns | Motion plan in Phase 1; implementation after static UI approval | GSAP for decoration alone |
| pstack | Portable engineering workflows/playbooks for agent-led planning and implementation | Across phases, after distribution and dependency review | Bypassing OpenHarness approval gates |
| Graphify | Local source-code knowledge graph and architecture navigation | Phase 2, after UI approval | Treating inferred edges as source facts |
| REA | App/runtime reverse-engineering and evidence gathering through MCP/CLI | Phase 2, after UI approval | Treating REA as the coding agent |

## 1. Taste Skill — public website only

- Canonical source: https://github.com/Leonxlnx/taste-skill
- Skill ID: `design-taste-frontend`.
- Install: `npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend"`
- Use the Skills CLI and explicitly select OpenCode if prompted; verify that the skill lands in an OpenCode-discoverable location.
- Use for landing-page/public marketing art direction and real-browser checks across desktop/tablet/mobile.
- Its own description targets websites/landing pages, not dashboards. For the app workspace, use OpenHarness tokens, UI-specific review and selective 21st.dev component discovery.
- **Project override:** keep black/white/grayscale only; disregard any suggestion that violates the approved palette, whitespace or minimalist direction. If the current Taste version asks for a fixed minimum number of landing-page sections, follow OpenHarness content needs instead; do not pad the page. The user has explicitly prioritized a restrained, uncluttered composition.
- The browser inspector may load local pages and external assets. Run only against trusted local project content and keep screenshots private.

## 2. Graphify — local source graph

- Canonical repository: https://github.com/Graphify-Labs/graphify
- Official documentation: https://graphify.com/ and https://graphify.com/integrations
- Python package name: `graphifyy` (double `y`); executable command: `graphify`.
- Fedora/Linux local install (current official package guidance): `uv tool install graphifyy`.
- OpenCode integration: `graphify install --platform opencode`.
- Verify the current CLI help/version before running. Run it from the LearnHarness repository only after Phase 1 approval.
- The installer may add/update instruction, skill or config files; inspect the diff and avoid overwriting existing project instructions.
- Use the graph report and graph queries to map routes, imports, call relationships, state, data flow and architectural hubs. Record the graph path and generation date.
- Distinguish source-extracted and inferred edges. Cross-check important findings in source.
- Prefer the local engine for the local-first workflow. The hosted Graphify MCP service is a separate option and must not be enabled without explaining OAuth/data handling and receiving approval.

## 3. pstack — portable OpenCode distribution

- Candidate used in this pack: https://github.com/painhardcore/pstack (portable adaptation for OpenCode, Codex and Claude Code).
- Current README OpenCode install: `npx skills add painhardcore/pstack --skill '*' -a opencode`.
- The current README says partial installation can break workflows that load shared principle skills. Install all skill IDs with `--skill '*'` if adopting pstack; do not install a subset unless upstream documents that it is safe. The Skills CLI installs the skills but does not install pstack’s OpenCode agent files; review and copy those separately only if needed, checking for name collisions with OpenHarness agents.
- The project includes OpenCode agent definitions. Review them and compare IDs against `.opencode/agents/` before copying; do not overwrite the OpenHarness agents without review.
- Use relevant skills/playbooks such as `poteto-mode` to plan and execute an approved task. OpenHarness phase gates and explicit approval remain higher priority.
- If the user meant another project named `pstack`, stop and ask. Do not install multiple similarly named distributions.

## 4. REA — Reverse Engineer Anything

- Official setup: https://rea.tools/get-started/
- Official repository: https://github.com/morluto/rea
- OpenCode setup ID: `opencode`.
- Current documented command: `npx rea-agents setup --client opencode` (or `npx rea-agents setup` and choose OpenCode).
- The official setup guide currently specifies Node.js 22.23.4+, 24.22.1+ or 26.12.1+. Verify the live guide at installation time because requirements can change.
- Setup presents a plan and asks before applying it. Review configuration changes, preserve backups and restart/reconnect OpenCode if instructed.
- REA connects the coding agent to supported investigation tools using MCP/CLI. OpenCode remains the orchestrator and code editor.
- Use only after Phase 1 approval; begin with read-only LearnHarness inspection.

## 5. React Bits

- Official docs: https://www.reactbits.dev/get-started/introduction
- Open-source React components, backgrounds, text animations, micro-interactions and animated effects.
- Choose the TypeScript/CSS or Tailwind variant to match the actual LearnHarness stack.
- Use only when an existing LearnHarness component does not meet an approved UI requirement. Inspect code, dependencies, accessibility and license before copying/installing.
- Do not install the whole library. Keep monochrome tokens and remove unneeded effects.

## 6. GSAP

- Official docs: https://gsap.com/docs/v3/Installation/
- Official skills: https://github.com/greensock/gsap-skills
- Relevant skills if required: `gsap-core`, `gsap-timeline`, `gsap-scrolltrigger`, `gsap-react`, `gsap-performance`.
- Follow the current upstream installation instructions and verify the skill IDs in OpenCode. The upstream repo documents OpenCode's skill directory as `~/.config/opencode/skills/`.
- Add runtime dependencies `gsap` and `@gsap/react` only when an approved animation is implemented and required by the actual app stack.
- In React, use scoped lifecycle/cleanup guidance from the current GSAP React skill. Respect reduced motion and avoid layout-thrashing animations.

## 7. 21st.dev

- Official agent docs: https://docs.21st.dev/mcp
- Current documented setup: `npm i -g @21st-dev/cli`, then `21st login`, then `npx @21st-dev/cli install-skill`.
- Login opens a browser and stores a token locally; the user must perform the sign-in.
- Use `21st search "<query>"`, then `21st add <publisher/component>` for a selected component; the agent skill may also use `21st find` for deeper inspection. Review dependencies, source, accessibility and compatibility, then restyle to OpenHarness tokens.
- Use only when an existing component is insufficient. Do not generate a whole page as a shortcut.

## Conflict-resolution rules

1. User-approved OpenHarness design and explicit decisions outrank external skill suggestions.
2. Phase gates outrank all agentic/autonomous playbooks.
3. Existing LearnHarness behaviour outranks a shiny replacement component.
4. Use one tool for one clear job; avoid duplicate libraries/components.
5. Never expose API keys/tokens in Markdown, commits or screenshots.
6. Never claim a skill was used unless OpenCode verifies it loaded and applied it.
7. Third-party output is advisory; verify code and behaviour before accepting it.
