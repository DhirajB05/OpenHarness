# Screen and Page Inventory — Phase 1

**Purpose:** define what must be designed without inventing routes or product features. The route column is provisional until the LearnHarness reuse map is reviewed in Phase 2.

## A. Public website

| Page / section | Route / anchor (provisional) | Required content | Design status |
|---|---|---|---|
| Landing page header | `/` | Step-pixel logo, wordmark, Product / Features / Open Source / Docs navigation, Get Started | Designed in `design/landing.html` (draft): sticky header, anchor nav, bracket Get Started, mobile nav dialog |
| Hero | `/#top` | Headline, short copy, primary/secondary CTA, explanatory illustration | Designed in `design/landing.html` (draft) at 1440/1024/768/390; illustration is the A vector pass |
| Product explanation | `/#product` | Short explanation of OpenHarness and its learning/reasoning approach | Structure + flagged draft narrative in `design/landing.html`; claims pending evidence |
| Core workflow | `/#how-it-works` | Steps supported by verified LearnHarness workflow | Three-slot structure in `design/landing.html`; every step flagged Placeholder; copy pending verification |
| Core capabilities | `/#features` | Up to 3–4 verified capabilities | Four editorial rows in `design/landing.html`; every row flagged Placeholder; copy pending verification |
| Product preview | `/#workspace` | Actual product UI preview | Static composed preview in `design/landing.html`; not final app UI (Deliverable D) |
| Open-source / model flexibility | `/#open-source` | Verified open-source and model-access story | Reserved copy + scope card in `design/landing.html`, rows marked Awaiting audit; no provider/licence claims |
| Final CTA / footer | `/#start` | Clear action, restrained navigation, repo/docs links | Designed in `design/landing.html` (draft); actions are placeholder anchors |

**Deliverable C navigation decision (draft):** in the prototype, Product / Features / Open Source / Docs are on-page anchors and `#docs` resolves to the open-source scope card. Whether Docs becomes a separate route, and the real Get Started destination, stay open until Phase 2.

Do not automatically create separate Product, Features, Open Source and Docs routes. Decide anchors versus routes based on the actual content and milestone scope.

## B. Application workspace

| Screen / state | Route (provisional) | Source evidence | Design status |
|---|---|---|---|
| App shell / new chat | `/app` | New-chat visual direction reference (not a finalized screen); source UI to inspect read-only | Designed in `design/app.html` (draft): 272px sidebar, 68px collapsed rail, mobile drawer, topbar, illustration, four suggestion chips, composer; open in a browser to review |
| Active conversation | `/app/chat/:id` | LearnHarness route/component to identify | Designed in `design/app.html` (draft): 760px reading column, right-aligned user message, assistant header with mark, headings/lists/code block; sample content is placeholder |
| User / assistant message variants | Inside active conversation | LearnHarness message renderer to identify | User bubble, assistant prose with inline code and fenced code block with copy; message actions Copy / Regenerate; stopped partial variant |
| Streaming / working / tool status | Inside active conversation | Use actual LearnHarness labels and events | Working card with spinner, elapsed timer and three high-level steps (no hidden reasoning), then plain-text streaming with Stop; stopped state keeps the partial answer |
| Composer states | New and active chat | Existing composer to inspect | Autogrow textarea, focus ring, empty/send-disabled, busy with Stop, Enter sends / Shift+Enter newline, attachments button shows an unavailable notice (pending audit) |
| Session history / search | Sidebar or dedicated view | Existing history behaviour to inspect | Sample Today/Yesterday groups, live filter, clear button, no-match empty state, active row `aria-current`; rows are placeholders |
| Context / knowledge view | Optional panel | Only if supported and useful | Proposal in `design/app.html`: closed by default, toggled from topbar, column at ≥1280px and overlay below; contents marked Awaiting audit |
| Settings | Route or dialog | Existing settings to inspect | Provisional native dialog: General (dark/light theme, fixed prototype notes) and Models & providers; nothing is persisted |
| Model/provider selector | Settings or composer | Existing provider controls to inspect; no assumed subscription support | "Model · Auto" pill opens the provisional Models tab; Auto selected, Local endpoint and Connected provider shown as unavailable placeholders — no network, keys or login |
| Learning/practice/research/knowledge workflows | Routes, panes or inline steps | Only if evidenced in LearnHarness | Pending Phase 2 feature mapping |
| Empty/loading/error/unavailable states | Across relevant screens | Derived from actual workflows | Drafted in `design/app.html`: empty composer, no search results, working/streaming, stopped, error card with Try again, unavailable attachment/provider rows, nothing-persisted note; review in the browser |

**Deliverable D decisions (draft):** dark theme is the default; a light token set is reviewable from Settings → General in the prototype only (not persisted). The context panel is an optional proposal, closed by default. All session titles, answers, model rows and provider labels are sample placeholders pending the Phase 2 LearnHarness audit — none is a capability claim. Review at `design/app.html`; `?chrome=0` hides the prototype review bar.

## C. Responsive variants

Design each in-scope page for:

- Wide desktop: `>=1440px`.
- Standard desktop: `1024–1439px`.
- Tablet: `768–1023px`.
- Mobile: `<768px`, with a concrete review at 390px.

## D. Component and motion sheets

| Sheet | Purpose | Design status |
|---|---|---|
| Components (`design/components.html`) | Buttons, inputs/composer, selection and navigation, surfaces/overlays, feedback/status, conversation content, a 15-row state matrix, the seven core flows and responsive/accessibility rules | Draft presented for review; live specimens include theme toggle, tabs with roving tabindex, search clear/Escape, composer autogrow and Shift+Enter, native confirmation dialog, drawer with scrim/inert/focus return, tooltip, capped toasts, copy restore; review in the browser |
| Motion (`design/motion.html`) | Six motion principles, nine duration and three easing tokens, eight replayable patterns, the send→complete sequence, reduced-motion contract and copy-ready CSS custom properties | Draft presented for review; every pattern is replayable and has a reduced-motion equivalent; review in the browser |

Generated PNG review screenshots for these sheets are excluded from Git via `/design/review/` and can be regenerated locally from `design/components.html` and `design/motion.html`.

Neither sheet adds a route or a feature. They specify behaviour for the screens in sections A and B and stay subordinate to the Phase 2 LearnHarness audit: any state belonging to an unverified capability is marked proposal or placeholder.

## E. Evidence and scope rules

- Every inherited screen must eventually record its LearnHarness route, component or screenshot/source reference.
- Proposed OpenHarness-only screens must be labelled **Proposal** and justified by an approved user need or milestone requirement.
- No feature is considered confirmed merely because it appears in a generated design image.
- If an existing feature has no separate route, design it as an inline workflow/panel rather than adding a redundant page.
