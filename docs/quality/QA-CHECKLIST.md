# OpenHarness — QA Checklist

Use this checklist with the actual repository and the approved scope. A checked box needs observable evidence; do not mark it complete based only on a design document.

## Visual / design QA

- [ ] Only black, white and neutral grayscale are used, including status, focus and charts.
- [ ] The pixel-step logo/wordmark is consistent and legible at header, sidebar and favicon sizes.
- [ ] Font families, weights, type scale and fallback stacks match the approved design system.
- [ ] Landing and app use the same brand language with different information density.
- [ ] Headline, body, mono metadata and italic editorial emphasis have clear hierarchy.
- [ ] Grid, margins, content widths, spacing and alignment are consistent.
- [ ] No overlapping, clipped, cramped or off-screen content.
- [ ] Illustration clearly relates to learning/reasoning/connected knowledge and does not dominate the message.
- [ ] No unnecessary cards, labels, icon clusters, vague mascot or decoration.
- [ ] Landing sections are purposeful and every product claim is verified.
- [ ] Empty, loading, streaming, error, disabled, focus and unavailable states are designed.
- [ ] Responsive review at 1440, 1024, 768 and 390px or nearest practical widths.

## UX and accessibility QA

- [ ] All interactive controls have clear names and keyboard access.
- [ ] Visible focus uses grayscale and is not removed.
- [ ] Text/background contrast meets applicable WCAG contrast requirements.
- [ ] Heading structure, landmarks and reading order are logical.
- [ ] Icon-only buttons have accessible labels and appropriate tooltips.
- [ ] Navigation works without a pointer; dialog focus/escape behaviour is correct.
- [ ] Touch targets and spacing work on mobile.
- [ ] Motion respects `prefers-reduced-motion`; static equivalent exists.
- [ ] Composer has clear Enter/Shift+Enter/send/stop/disabled behaviour.
- [ ] User-facing activity does not expose hidden chain-of-thought.

## Core functional QA

- [ ] Every capability in `docs/product/CORE-FUNCTIONALITY-MAP.md` has a final disposition: Reuse, Modify, Add, Exclude or Unknown.
- [ ] Every retained LearnHarness capability has a test/demo path and no unintended regression.
- [ ] Every visible button/control has a real action; no dead buttons or decorative fake interactions.
- [ ] Conversation/session creation, response lifecycle and history actions work where in scope.
- [ ] Model/provider selection uses only verified supported access methods.
- [ ] BYOK/local model settings do not expose secrets in UI, logs or commits.
- [ ] Learning, practice, knowledge, research, code and file workflows are tested only if present/in scope.
- [ ] Dummy data is realistic, labeled and separate from production configuration.
- [ ] React Context demonstrates `createContext`, Provider, `useContext` and shared state where required by milestone.
- [ ] Error, empty, unavailable and loading behaviours have meaningful user outcomes.
- [ ] App build/test/lint/typecheck commands pass where available; exact command/output recorded.

## Performance and resilience

- [ ] No oversized decorative assets or avoidable layout shifts.
- [ ] Images have appropriate formats, sizing and alt text.
- [ ] Animation does not block interaction, typing or reading.
- [ ] Failed model/provider/tool requests show a recoverable state.
- [ ] Local-first/offline claims are tested before being documented.

## Git and milestone evidence

- [ ] Meaningful commits and regular pushes.
- [ ] GitHub issues include description, expected outcome, owner and priority.
- [ ] Branches/PRs used where appropriate.
- [ ] Both team members make meaningful contributions.
- [ ] README accurately documents the real implementation and setup.
- [ ] Product inspiration source meets the milestone rule and is documented.
- [ ] `PRODUCT-ASSUMPTIONS.md` is student-authored, not AI-generated.
- [ ] Working MVP demonstrated; screenshots alone are not presented as a working MVP.

## Evidence record

For each review, record date, build/commit, commands run, pass/fail results, screenshots, tested workflows and unresolved issues in a QA report. Never claim a check passed unless it was actually run.
