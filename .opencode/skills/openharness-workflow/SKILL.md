---
name: openharness-workflow
description: Enforce OpenHarness phase sequencing, explicit user approval gates, LearnHarness reuse discipline, evidence traceability and milestone requirements. Use for every OpenHarness planning, implementation or review task.
---

# OpenHarness Workflow

1. Read `AGENTS.md`, `docs/workflow/CURRENT-STATE.md` and `docs/workflow/PHASE-GATES.md` before each project task.
2. Identify the active phase; never skip a gate.
3. Phase 1 is complete UI/UX only: landing page and sections, app shell, active conversation, states, flows, responsive layouts, logo, typography, illustration and design tokens. Do not deep-audit LearnHarness with REA/Graphify yet.
4. Phase 1 advances only when the user explicitly writes `UI APPROVED — PROCEED TO PHASE 2`.
5. In Phase 2, use Graphify to map source relationships, REA for supported app/runtime behaviour, and direct source inspection to verify both. Start read-only.
6. Produce a Reuse / Modify / Add / Exclude / Unknown map for all capability domains in `docs/product/CORE-FUNCTIONALITY-MAP.md`.
7. Preserve existing LearnHarness features unless the user explicitly approves a scoped change/removal.
8. Separate directly observed facts, runtime-tested facts, inference and proposals.
9. No implementation until the user approves the reuse map and the completed implementation plan.
10. Never assume provider subscription support, offline guarantees, model adapters or features without evidence.
11. Keep the monochrome design system and all visual approval decisions intact.
12. Keep `PRODUCT-ASSUMPTIONS.md` student-authored; do not fill it with AI-generated content.
13. Update the decision log and current state only when a real decision/phase changes.
14. Stop at every phase gate and present a checkpoint; do not continue while awaiting approval.
