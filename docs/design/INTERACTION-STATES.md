# Interaction and Component States

This document is a Phase 1 design checklist. The implementation contract should be filled from the actual LearnHarness component inventory and approved UI.

**Status:** every row below is now demonstrated visually — component states and the 15-row state matrix in `design/components.html` (Deliverable E), timing, easing and reduced-motion behaviour in `design/motion.html` (Deliverable F). The checklists still describe intent, not verified product behaviour: any row that depends on a LearnHarness capability stays unconfirmed until the Phase 2 audit.

## Global controls

| Component | States to design | Behaviour to specify |
|---|---|---|
| Primary / secondary button | Default, hover, focus-visible, pressed, disabled, loading | Click/keyboard action; loading lock; accessible label |
| Icon button | Default, hover, focus-visible, pressed, disabled | Tooltip/name; minimum target; keyboard access |
| Navigation item | Default, hover, active, focus-visible | Current location, active semantics, mobile drawer behaviour |
| Dialog / popover | Closed, open, focus, validation/error | Escape behaviour, focus trap/return, outside click policy |
| Toast / status | Informational, success, warning, error — grayscale | Message text and dismissal; no colour-only semantics |

## Chat and composer

| Component | States to design | Behaviour to specify |
|---|---|---|
| Composer | Empty, focused, typing, multiline, submitting, disabled | Enter vs Shift+Enter, send, stop, resize, focus restoration |
| Attachment affordance | Idle, selected, upload/progress, failed, removed | Only include if LearnHarness supports the type and workflow |
| User message | Normal, edited/retry if supported | Timestamp/actions only when useful |
| Assistant message | Streaming, complete, failed, interrupted | Preserve reading order; define stop/regenerate/retry if supported |
| Code block | Static, copy, expand/collapse if supported | Keyboard focus and copy feedback |
| Source/citation | Default, hover/focus, unavailable | Open behaviour and source label, if supported |
| Tool/agent activity | Queued, working, completed, failed | Show action/status, not hidden chain-of-thought |

## Learning-specific components

Do not create a component merely because it is common in educational software. First map LearnHarness. If present, define state models for:

- diagnostic / assessment step;
- learning plan or sequence;
- lesson / concept explanation;
- practice question and feedback;
- knowledge item / relationship;
- background research or delegated task;
- visual / interactive learning aid.

For each confirmed feature, specify initial, in-progress, completed, retry, unavailable and error states as applicable.

## Accessibility and responsive behaviour

- Visible focus in grayscale; never remove focus indicators.
- Minimum practical target size and spacing for touch controls.
- Keyboard navigation and logical tab order.
- Screen-reader labels for icon-only controls.
- Dialog focus handling and Escape behaviour.
- Reduced-motion alternative.
- Mobile controls must not rely on hover.
