# OpenHarness — Core User Flows (Design Stage)

These are flow outlines for UI/UX review. Steps marked **verify** must be confirmed against LearnHarness before labels and detailed behaviour are locked.

## Flow 1 — Enter the product

Landing page → Get Started → app entry / onboarding / auth (whichever exists in LearnHarness) → new-chat or existing workspace.

**Questions:** Is authentication required? Does LearnHarness have first-run onboarding? Does it support guest mode? Do not invent answers.

## Flow 2 — Start and continue a conversation

New chat → enter prompt → submitting state → assistant working/streaming state → completed response → follow-up prompt → session persists in history.

**Verify:** message lifecycle, session persistence, retry/stop behaviour, citations, attachments, tool states and history actions.

## Flow 3 — Learn a concept

User selects or asks to learn a concept → the product's actual learning workflow → explanation/lesson → user interaction or practice if supported → feedback/progress if supported.

**Verify:** diagnostic step, learning plan, lesson structure, exercises, assessment and progress semantics. Keep only evidenced steps.

## Flow 4 — Use code / problem-solving support

User submits code or problem → assistant response / tool activity → code or formatted output → user follows up.

**Verify:** whether code execution, debugging, file upload, syntax highlighting or external tools exist. Do not imply code execution if the app only explains code.

## Flow 5 — Inspect knowledge or context

User opens a knowledge/context view → inspect relevant items and relationships → return to conversation.

**Verify:** whether a persistent knowledge graph or context panel exists, what data it contains and whether it is editable. This flow may be omitted if not supported.

## Flow 6 — Change model or provider

Open model/provider settings → choose an available configured provider/model → connect credentials or local endpoint if supported → select model → return to conversation.

**Verify:** each provider's supported authentication path. Never promise generic third-party subscription login.

## Flow 7 — Manage sessions

Create, select, rename, search, archive or delete a session only where the existing application supports that action. Confirm destructive actions and provide empty/error states.

## Flow design outputs

For every kept flow, provide a flow diagram, key screen snapshots, alternate/error paths, keyboard path and mobile path. Mark source behaviour separately from OpenHarness UI proposals.
