# New Chat / Home — Screen Design Review

**Screen:** New Chat draft (`/chat/new`, plus `/chat/new?mode=practice`)  
**Status:** **Approved by the user on 2026-12-21 (screen only, Revision 3).** All other screens and Phase 5 remain locked.  
**Scope:** Isolated design-only preview. No application source, dependency, route, asset or backend was changed.

## Revision history

- **Revision 2:** dark charcoal composer with subtle border and white enabled send button; restrained open-book companion; editorial heading with mono eyebrow removed; 288px sidebar; shortened supporting copy trialled.
- **Revision 3 (current):**
  1. Increased the empty-state illustration approximately **1.4x** (desktop max 258px, mobile 194px). The open book is now the primary shape, roughly half the composition width, with the connected-knowledge and code planes reduced and emerging subtly from its centre.
  2. Restored the exact product wording for the empty-state supporting copy. Teaching once again reads **“The teacher will open by probing what you already know.”** and Practice is also restored to its source description because no product wording change was approved.
  3. Everything else is unchanged from Revision 2: sidebar layout/spacing, logo and wordmark, Manrope / Instrument Serif / IBM Plex Mono, dark composer and white send button, monochrome palette, controls and responsive behaviour.

## Preview artefacts

| Artefact | Path |
|---|---|
| Interactive preview | `design/preview/new-chat.html` |
| Preview-only companion illustration | `design/preview/app-empty-illustration.svg` |
| Default Teaching state (idle, 1440) | `design/review/oh-newchat-1440.png` |
| Teaching state, prompt typed (ready / white send, 1440) | `design/review/oh-newchat-1440-ready.png` |
| Default Teaching state, 1024 | `design/review/oh-newchat-1024.png` |
| Tablet, 768 | `design/review/oh-newchat-768.png` |
| Mobile, 390 | `design/review/oh-newchat-390.png` |
| Practice draft, 1440 | `design/review/oh-newchat-1440-practice.png` |
| Practice with two picked nodes, 1440 | `design/review/oh-newchat-1440-practice-picks.png` |
| Unconfigured: "Set up your models", 1440 | `design/review/oh-newchat-1440-models.png` |
| Zero keys: "Add a provider key", 1440 | `design/review/oh-newchat-1440-keys.png` |
| Opening failure, 1440 | `design/review/oh-newchat-1440-error.png` |
| Practice with picked nodes, 390 | `design/review/oh-newchat-390-practice.png` |
| Session drawer open, 768 | `design/review/oh-newchat-768-drawer.png` |
| Session drawer open, 390 | `design/review/oh-newchat-390-drawer.png` |

The preview's dark control strip is for review only and is hidden by `?clean=1` for stills. Other preview query parameters: `mode=practice`, `setup=models|keys`, `picks=N`, `error=1`, `busy=1`, `drawer=1`. The sample history, model name, thinking level and session titles are design placeholders, matching the existing placeholder-session convention.

## Source basis and route boundary

- `app/chat/new/page.tsx` → `components/new-session.tsx`: `/chat/new` is a chrome-less, sessionless draft. Teaching is the default; `?mode=practice` renders the Practice draft. There is no top bar, session title or saved session until the first message succeeds.
- `components/sidebar.tsx` + `app/layout.tsx`: the AppShell sidebar wraps the draft. The sidebar lockup links to the existing in-app Home (`/`), not the public landing page. In the isolated prototype it points at `design/landing.html` as a safe placeholder destination.
- `components/home.tsx` is the separate in-app Home/graph surface (including its own Teach | Practice switch). It is not this `/chat/new` screen and was not redrawn here.
- `components/right-panel.tsx`: the reveal control appears only when plugin/native right-panel entries are hidden. A default draft with no entries correctly shows no right-panel control.
- No suggestion-chip row, top-right profile menu or fake context panel is included: none exists on `/chat/new`. The earlier `design/app.html` placeholders were not treated as final.

## Proposed layout

1. **Sidebar (expanded desktop):** 288px on a separate near-black plane with one hairline divider. Top-to-bottom order:
   - OpenHarness lockup plus Close sidebar icon button (68px header).
   - Two explicit creation doors: **Teaching** (solid light button, the current draft type) and **Practice** (outlined secondary).
   - `Sessions` heading with Add folder icon button (shown in the organized-history state; the real control appears when organization exists).
   - Search field (`Search sessions`, `aria-label="Search sessions"`).
   - Three-part filter `Teaching | Practice | All`, matching source order, with `All` selected; underline treatment instead of a boxed segmented control.
   - Scrollable session tree: one folder (`Systems`) with two child sessions plus direct session rows. Practice rows carry a dumbbell mark and the source metadata state (`Problem waiting · 3h ago`). Rows use 9px/10px padding, 34px folder rows and 9px vertical session-row padding for a calmer rhythm.
   - `Background agents` pinned as an always-present section header at the bottom; empty means header only.
   - `Settings` row at the very bottom.
2. **Workspace:** full remaining width, no header chrome. A quiet centred empty state uses the enlarged open-book companion, the editorial heading (roman sans + italic serif emphasis) and the exact source description. Teaching shows `New session`; Practice shows `New practice session`. There is no mono eyebrow or decorative label.
3. **Composer dock:** bottom-anchored, max 800px wide (736px content width at 1440), aligned to the workspace centre:
   - Optional row above the composer: Practice node picker chip / Clear, or the first-run setup CTA, or the opening-failure alert.
   - **Dark charcoal composer** (`#121212`, radius 10px, 1px `#5e5e5e` border, soft shadow) with autogrowing input, paperclip attach, and a return-arrow send button. When enabled, the send button is white (`#f7f7f5`) with a dark glyph; when disabled (empty input), it is neutral dark grey. Focus-within lightens the border to `#d8d8d5` with a subtle white ring.
   - Toolbar below: Dictate at left; model pill and thinking-level pill at right.
4. **Workspace controls:** a floating Open sidebar button appears only after a manual desktop collapse; below the drawer breakpoint, a slim top row holds the menu button and centred lockup.

### Visual decisions

- **Language:** inherits the approved landing-page direction rather than the LearnHarness skin — Manrope for sans, Instrument Serif italic for emphasis, IBM Plex Mono for metadata; near-black planes (`#080808` / `#070707`), neutral grey rules and borders. No chromatic accents or gradients.
- **Dark composer, single quiet focal point:** the composer is charcoal on near-black, separated by a subtle light border and a white send action rather than a bright paper panel. This matches the previously established OpenHarness chat direction and keeps the screen cohesive.
- **Open book as the primary illustration shape:** `design/preview/app-empty-illustration.svg` reuses the approved landing-page open-book/halftone/glass-plane vocabulary. The book now spans roughly 280 of the 320-unit SVG canvas and displays at 1.4x previous CSS width; the knowledge-node and code planes are reduced to a subtle pair emerging from the book's centre. It is decorative (`alt=""`, `aria-hidden="true"`) because the heading already names the state; widths are capped at 258px desktop, 236px tablet and 194px mobile (174px ≤370px). The repo asset `assets/brand/app-empty-illustration.svg` was **not** modified in this design-only pass; promoting the preview SVG happens only if approved.
- **Editorial hierarchy:** the heading keeps large display scale (42–58px desktop, 38–48px tablet, 34–40px mobile) with roman sans and italic serif emphasis. The mono eyebrow was removed. Supporting copy is the exact source sentence (15px, max 38ch desktop) and balances across two lines in the Teaching state.
- **Sidebar spacious but functional:** widened to 288px with more horizontal breathing room, a quiet underline tab filter and an icon-only add-folder affordance. Density is reserved for history rows; the workspace stays open and generous.
- **No fake first-run handling:** unconfigured and zero-key states are shown as real variants. In those states the model and thinking pills show `—` (matching source's unset display), and the setup CTA remains above the composer.
- **Practice is a variant, not a second screen:** same shell and dock; only heading, supporting description, placeholder and the picker chip change, following the source `mode` branch.

### Supporting copy — exact source wording retained

No product wording is changed in this revision. The preview uses the existing source strings:

| Mode | Title | Source description (retained) | Placeholder (retained) |
|---|---|---|---|
| Teaching | `New session` | `The teacher will open by probing what you already know.` | `What do you want to learn?` |
| Practice | `New practice session` | `Pick nodes from your knowledge graph, describe what you want to practice, or bring your own problem.` | `What do you want to practice?` |

Error copy (`Couldn't open the session. Your message is still here. Try sending again.`) and the browser attachment notice remain exact to source.

### Responsive behaviour

- **≥1024:** expanded 288px sidebar with manual collapse to a floating reopen button.
- **≤1023 (preview):** sidebar becomes a drawer with scrim, labelled menu trigger, Escape/scrim close and focus return on close. The real app uses `SIDEBAR_AUTOCLOSE = 928` plus auto-restore when the window widens again; implementation must preserve that source behaviour, while the preview uses 1023 to make the 768 tablet state reviewable as a drawer.
- **≤600:** mobile top row 54px, composer side padding 12px, illustration 194px, title 34–40px, supporting line 13.5px / max 30ch, Dictate collapses to its icon button, model pill truncates; no horizontal overflow.
- Minimum interactive targets are preserved or enlarged relative to source (sidebar icon buttons 32–36px; composer tools 36–40px; send 38–40px; setup CTA 34–36px).

## Control → existing functionality map

| Preview element | Existing source / behaviour | What the design retains or intentionally defers |
|---|---|---|
| Sidebar lockup | `sidebar.tsx` `<Link href="/">` (Home) | Existing in-app Home destination. Preview visually uses the OpenHarness mark and wordmark; no public-landing route is claimed. |
| Close sidebar / floating Open sidebar / mobile menu | `toggle-sidebar`, `SidebarProvider`, `SidebarToggle`; narrow-window auto-close/restore | Collapse/reopen and drawer model retained. Preview drawer breakpoint is a review convenience (see above). |
| Teaching | `new-session` button → new teaching draft at `/chat/new` | Primary creation door; switches preview to the Teaching draft copy. |
| Practice | `new-session-practice` → `/chat/new?mode=practice` | Secondary creation door; switches preview to the Practice draft copy and reveals the picker chip. |
| Sessions heading / Add folder | Sidebar sessions heading; `sidebar-add-folder` rendered when organization exists | Present in organized sample state; prototype does not create real folders. Icon-only button has `aria-label="Add folder"`. |
| Sessions search | `session-search`; placeholder `Search…`, `aria-label="Search sessions"`; source supports ↑/↓ walk, Enter open first/walked row, Esc blur | Live text filter over sample rows in the preview; the accessible name `Search sessions` is also used as the visible placeholder for clarity. Keyboard walking/results stays an implementation behaviour, not mocked. |
| Teaching / Practice / All | Source kind filter, source order teach/practice/all | Three-way filter works on sample rows in the preview; `All` default. |
| Folder and session rows | `SessionRow`: title, state-aware meta (`Working…`, `Waiting for input…`, `Problem waiting…`, `Compacting context…`), practice dumbbell; folders/subfolders, rename/delete/export context menus and drag/drop exist in source | Sample tree shows expansion/collapse, kind, open menu affordance via native button semantics; context menus and drag/drop are **not** prototyped and must be preserved from source in implementation. |
| Background agents | `ActivitySection`: always rendered; empty = heading only; running rows show elapsed/cost/detail and abort | Empty header state shown. Running rows are a separate populated state to review with the activity detail, not faked here. |
| Settings | `open-settings` / sidebar row → modal Settings dialog | Row and destination label retained; clicking only notes that Settings is reviewed on its own screen. |
| Empty-state illustration | New design companion; `assets/brand/app-empty-illustration.svg` remains untouched in repo | `design/preview/app-empty-illustration.svg`: enlarged open book as primary shape, with subtle connected-knowledge and code planes emerging from it; decorative, 1.4x previous size. Promote to brand asset only if approved. |
| Empty-state heading and supporting copy | `ConversationEmptyState` title/description in `new-session.tsx`; source copy listed above | Title retained; mono eyebrow removed; exact source description retained for both Teaching and Practice. No product wording changed. |
| Node picker chip / Clear | `NodePickerControl`; Practice always shows it, Teaching only when picks exist; opens `ChainTableOverlay` and clears picks | Practice picker shown; preview toggles 0/2 picked nodes to show both states. Picker overlay is not drawn here. |
| Setup CTA above composer | `ZeroKeysPill` `Add a provider key` when zero keys; otherwise `Set up your models` when unconfigured; opens `SetupDialog` | Both labels and the `—` model/thinking state shown. Send interception into setup is existing behaviour, not simulated with real data. |
| Opening failure alert | `OPENING_PROMPT_FAILURE`: `Couldn't open the session. Your message is still here. Try sending again.` | Exact copy in the alert slot, draft remains in the composer. |
| Composer input | `PathInput` (contenteditable, file-path and citation chips, autogrow) inside `Composer`; Enter / Ctrl·⌘+Enter sends, Shift+Enter newline; pasted images; placeholder exact per mode | Preview uses a textarea to demonstrate autogrow and disabled/enabled send. Real implementation must keep `PathInput` chips, image strip and send-on-empty-with-images rule. |
| Attach files | `AttachFilesButton`: desktop-only menu (`Files`, `Folder`); browser shows `BROWSER_NOTICE`: `Local file paths can only be attached in the desktop app. You can paste a full path instead.` | Paperclip and the honest browser notice are shown. Preview does not fake an OS picker; desktop menu/inserted path chips stay source behaviour. |
| Send | Return-arrow glyph; disabled when empty; `starting` locks the composer (`aria-busy`, `inert`) | White enabled send button with dark glyph (`rgb(247,247,245)` on `rgb(10,10,10)`); neutral disabled state; starting lock styled. Preview submit explains that the first message creates the session instead of navigating. |
| Dictate | `DictationBar` idle `Dictate` button; starts dictation or opens key setup; active meter / Stop | Idle button shown; active meter and key setup remain source behaviours, not mocked. |
| Model and thinking pills | `ModelControl`: draft binds to the Strong slot, unset shows `—`, menus pick model/level, saves to settings; ⌘K opens model menu, Shift+Tab cycles level | Pills, unset `—` state and labels shown. Menus/save/shortcut behaviour are existing source; preview only notes them. |
| Right-panel reveal | Conditional on hidden plugin/native entries in `right-panel.tsx` | Deliberately absent in the default draft; no invented side panel. |
| Session save / persistence | First successful message creates the chat and opens it; failure leaves draft in place | Not persisted in the prototype by design. |

## State coverage in this deliverable

- Default Teaching draft (configured, model + thinking set), idle and prompt-typed/ready.
- Practice draft, with and without picked nodes.
- Unconfigured draft (`Set up your models`) and zero-key draft (`Add a provider key`), with unset `—` pills.
- Opening failure alert with draft retained.
- Empty send disabled / typed send enabled (white send button) / starting lock (`busy=1` or preview strip toggle).
- Browser attachment notice; Escape dismisses it.
- Session search, no-match empty state, kind filter, folder collapse, desktop sidebar collapse/reopen, tablet/mobile drawer open/close via button, scrim and Escape.
- Still to design for this screen before final sign-off if requested: full model/thinking menus, SetupDialog, node-picker overlay, populated Background agents, active dictation bar, session-row context menus/drag/drop, folder creation inline state. These exist in source and are not new features.

## Verification performed (prototype only)

- Rendered **13 stills** with Chrome via `puppeteer-core` at 1440×900, 1024×768, 768×1024 and 390×844: no horizontal document overflow, no console/page errors, all three font families (`Manrope`, italic `Instrument Serif`, `IBM Plex Mono`) loaded.
- Interaction probe: **35/35 passed** (control accessible names, mode switching with source copy, picker select/clear, send enable/disable, enabled send computed white/dark colours, Enter submit, starting lock, browser attachment notice + Escape, setup CTA labels, error copy, search filter/empty state, kind filter, folder collapse, desktop sidebar collapse/reopen, mobile drawer + scrim + Escape, Tab focus and visible focus outline, no page errors).
- Automated text-contrast scan across default, practice-picks, zero-key and error states at 1440: no visible text below WCAG AA thresholds for its size/weight.
- **Not checked:** the live LearnHarness app, real screen-reader passes, 200% zoom, non-Chrome browsers, actual clipboard/desktop file dialogs, model/thinking menus and network/API behaviour. Preview is design-only and makes no persistence claim.

## Points for confirmation

1. Confirm the **1.4x open-book companion illustration** with knowledge/code planes emerging subtly from the book.
2. Confirm the **dark charcoal composer** with subtle light border and white enabled send button.
3. Confirm the **288px sidebar** spacing and the two-button Teaching/Practice door treatment.
4. Confirm whether the **All** filter default and the visible Add folder state match the intended organized-history default.

## Gate

New Chat / Home is **approved by the user on 2026-12-21 as a screen-only approval (D-032)**. Active Conversation is authorised next; Teaching / Explanation and all later screens are not started. Phase 5 remains locked until each screen is individually approved, the Phase 4 checkpoint is accepted and Phase 5 is explicitly authorised.
