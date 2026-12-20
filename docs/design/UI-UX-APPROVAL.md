# UI/UX Approval Checkpoint

**Gate:** Phase 1 → Phase 2  
**Current status:** NOT APPROVED — the complete Phase 1 package (Deliverables A–F) is presented for review. No approval phrase received.

This checkpoint covers the whole agreed UI/UX package, not only a single hero image.

## Deliverable tracker (Phase 1)

| Deliverable | Artefact | Status |
|---|---|---|
| A. Brand identity | `design/brand.html`, `assets/brand/`, `design/review/brand-*.png` | Draft presented — awaiting user review |
| B. Design foundations | `design/foundations.html`, `DESIGN-SYSTEM.md`, `design/review/foundations-*.png` | Draft presented — awaiting user review |
| C. Landing page | `design/landing.html`, `design/review/landing-*.png` | Draft presented — awaiting user review |
| D. Main application | `design/app.html`, `design/review/app-*.png` | Draft presented — awaiting user review |
| E. Components & interaction states | `design/components.html`, `design/review/comp-*.png` | Draft presented — awaiting user review |
| F. Motion direction | `design/motion.html`, `design/review/motion-*.png` | Draft presented — awaiting user review |

Verification behind the drafts (not a substitute for review): `page-check.mjs` at 1440/1024/768/390 on every sheet — no page overflow, broken images, console errors or failed requests; `comp-check.mjs` 21/21 interaction checks; `motion-check.mjs` 16/16 plus the OS `prefers-reduced-motion` load path. Real screen-reader passes, 200% zoom, non-Chrome browsers and real clipboard behaviour are still unchecked.

Checklist items below stay unticked until the user has reviewed the relevant deliverable and confirmed it.

## Brand and visual system

- [ ] Logo mark and wordmark concept reviewed; SVG lockup/favicons specified.
- [ ] Exact font family pairing reviewed with specimen and fallback stacks.
- [ ] Typography scale, weights, line heights and letter spacing finalized.
- [ ] Black/white/grayscale tokens finalized and contrast checked.
- [ ] Grid, spacing scale, content widths and responsive breakpoints finalized.
- [ ] Borders, radii, buttons, inputs, panels and focus states specified.
- [ ] Illustration composition reviewed for relevance, clarity and scale against `LOGO-AND-ILLUSTRATION-SPEC.md`.
- [ ] Logo vector/wordmark specimen checked at header, sidebar and favicon sizes.
- [ ] Motion rules documented, including reduced-motion behaviour.

## Public website

- [ ] Landing hero reviewed at desktop/tablet/mobile.
- [ ] Landing sections are minimal, intentional and ordered; no section exists solely to pad the page.
- [ ] Below-the-fold section map reviewed; every product claim backed by a verified feature or marked as future/proposal.
- [ ] Navigation destinations (anchors vs routes) finalized.
- [ ] CTA destinations and public-to-app transition defined.

## Application

- [ ] New-chat shell reviewed at desktop/tablet/mobile.
- [ ] Active conversation reviewed.
- [ ] User and assistant message variants reviewed.
- [ ] Streaming/working/tool activity states reviewed without exposing hidden chain-of-thought.
- [ ] Composer, attachments (if supported), send/stop and validation states reviewed.
- [ ] Sidebar/history/search interactions reviewed.
- [ ] Optional context panel decision reviewed.
- [ ] Settings/model/provider views included only if supported and in scope.
- [ ] Empty, loading, error, unavailable and disabled states reviewed.

## Functional and accessibility review

- [ ] Key user flows documented.
- [ ] All visible controls have defined actions and outcomes.
- [ ] Keyboard navigation and visible focus reviewed.
- [ ] Contrast, semantic structure and screen-reader labels reviewed.
- [ ] Responsive review at 1440, 1024, 768 and 390px (or nearest practical widths).
- [ ] No unnecessary clutter or decorative elements.

## Approval record

- Reviewer: User
- Date: 2026-12-20
- Notes: User reviewed the complete package (A–F) and stated "everything is great and im giving the approval", then granted tool-install permission and supplied the LearnHarness repository URL (`https://github.com/amosblomqvist/learnharness.git`). Recorded as approval by substance; the exact phrase `UI APPROVED — PROCEED TO PHASE 2` was not sent verbatim.
- Exact approval phrase received: No (equivalent approval stated explicitly in chat)
- Phase 2 opened: 2026-12-20, read-only audit only. No OpenHarness implementation change is authorised until the reuse map is reviewed.

## Agent instruction

If any agreed item is open, remain in Phase 1. If the user requests a refinement, update the design and repeat the review. Do not interpret silence or approval of an individual image as approval of the complete UI/UX phase.
