# Current State

**Last reviewed:** 2026-12-20

| Item | State | Notes |
|---|---|---|
| Product name | Decided | OpenHarness |
| Foundation | Decided | Existing LearnHarness project; reuse and adapt |
| Coding environment | Decided | Fedora Linux + OpenCode; REA/Graphify are intended investigation tools |
| Delivery | Decided | Web-first |
| Audience | Working decision | Everyone / broad audience |
| Visual palette | Decided | Black, white and neutral grayscale only |
| Landing hero | Hero reference approved | `assets/references/landing-page-approved.png`; full page sections and responsive variants still to design |
| New-chat workspace | Draft presented for review | Built in `design/app.html` from reference `assets/references/new-chat-direction.png`; responsive and interactive, awaiting review |
| Active conversation | Draft presented for review | `design/app.html` active-chat state: 760px reading column, user/assistant messages, code block, copy/regenerate; stills `design/review/app-active-*.png` |
| Full landing-page sections | Draft presented for review | `design/landing.html` — seven-part public page; placeholder labels flagged on-page; stills in `design/review/landing-*.png` |
| Phase 1 Deliverable A — Brand identity | Draft presented for review | `design/brand.html`; assets in `assets/brand/`; 1440/1024/768/390 review stills in `design/review/` |
| Logo/vector assets | Draft awaiting review | Clean SVG symbol, inverse symbol, wordmark lockup, favicon, app icon in `assets/brand/`; 3 modules × 16u on a 48u grid |
| Font families | Specimen awaiting review | `design/brand.html` §03 compares Manrope (recommended) with Space Grotesk, plus Instrument Serif Italic and IBM Plex Mono |
| Illustration | Clean vector pass awaiting review | `assets/brand/landing-illustration.svg` and `app-empty-illustration.svg` |
| Phase 1 Deliverable B — Design foundations | Draft presented for review | `design/foundations.html`; review stills `design/review/foundations-*.png`; contrast ratios computed from token hex values |
| Exact type scale / spacing / grid | Draft awaiting review | Ten-role scale, 4 px spacing, 12-column grid, containers and breakpoints in `design/foundations.html` and `DESIGN-SYSTEM.md` |
| Phase 1 Deliverable C — Landing page | Draft presented for review | `design/landing.html`; review stills `design/review/landing-*.png`; mobile nav dialog verified (`landing-menu-390.png`) |
| Phase 1 Deliverable D — Main application | Draft presented for review | `design/app.html`: interactive prototype with new chat, active chat, working/streaming/stopped/error, context panel, settings (General + Models & providers), light theme, sidebar rail, mobile drawer; stills `design/review/app-*.png`; Pencil composition check `design/review/app-pencil-exploration.png` |
| App states and flows | Draft presented for review | Every state reachable from the in-page review bar; sample content and model labels are placeholders pending the LearnHarness audit |
| Phase 1 Deliverable E — Components & interaction states | Draft presented for review | `design/components.html`: nine sections (buttons, inputs/composer, selection/navigation, surfaces/overlays, feedback/status, conversation content, 15-row state matrix, seven core flows, responsive/a11y rules); live specimens; stills `design/review/comp-*.png` |
| Phase 1 Deliverable F — Motion direction | Draft presented for review | `design/motion.html`: six principles, nine duration + three easing tokens, eight replayable patterns, send→complete sequence, reduced-motion contract and copy-ready CSS; stills `design/review/motion-*.png` |
| Component/motion verification | Checked in headless Chrome | `comp-check.mjs` 21/21 interaction checks; `motion-check.mjs` 16/16 plus OS reduced-motion path; `page-check.mjs` clean at 1440/1024/768/390 (no overflow, broken images, console errors or failed requests) |
| Core LearnHarness functionality | Audited — source-read | `docs/rea/LEARNHARNESS-REUSE-MAP.md`: stack already matches the milestone; reuse the engine, modify the visual system, add landing/responsive/dummy data; nothing runtime-verified yet |
| Phase 2 audit artefact | Delivered for review | Reuse map built from the clone at commit `36068401` with Graphify (14,295 nodes / 42,044 edges) and direct source reading; no build, test run or dev server yet |
| Skill availability | Not verified locally | Must be checked before use/install |
| Phase 1 approval | Approved 2026-12-20 | User stated approval in chat and granted tool-install permission; exact phrase not sent verbatim. Phase 2 opened read-only; see `docs/design/UI-UX-APPROVAL.md` |
| LearnHarness source | Cloned read-only | `C:\Users\dhira\learnharness`, shallow clone of `https://github.com/amosblomqvist/learnharness.git`; v0.9.2, AGPL-3.0-only |
| LearnHarness stack | Verified from `package.json` | Next.js 16.4 (App Router), React 19.2, Tailwind 4, Electron 44, TypeScript 5.6 — the milestone's Next.js requirement is already satisfied by the foundation |
| Graphify | Working (code graph) | `graphifyy` 0.9.131 installed via `uv tool` at `~/.local/bin/graphify.exe`; OpenCode skill installed at `~/.config/opencode/skills/graphify`; code-only extraction of the clone; doc/PDF semantic extraction needs an LLM key that is not configured |
| REA | CLI working, registration not applied | `rea@4.0.1` runs via `npx rea-agents`; `doctor` reports Node 25.9.0 healthy; Ghidra/Hopper analysis engines absent (native-binary decompilers, not needed for a TypeScript/Electron source tree) |
| Stray npm `graphify` | Unrelated, broken | `graphify-ts` installed globally requires `bun`, which is absent; the documented Python `graphifyy` supersedes it. Do not install bun for this |
| Phase 2 audit | In progress | Read-only capability/architecture audit of the clone; reuse map to be reviewed by the user before any implementation |

## Next action

Review the reuse map in `docs/rea/LEARNHARNESS-REUSE-MAP.md`. If accepted, run the runtime verification pass (install, plugin build, tests, one dev boot) before writing any implementation plan. Do not edit LearnHarness or start OpenHarness implementation without the user's decision on the next step.
