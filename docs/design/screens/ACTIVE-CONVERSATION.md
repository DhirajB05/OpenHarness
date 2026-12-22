# Active Conversation — Screen Design Review

**Screen:** Active conversation (`/chat/[id]`, saved Teaching / Practice session)  
**Status:** **Delivered for user review on 2026-12-21 — pending approval.** New Chat / Home is approved (screen only, D-032); all later screens, complete UI/UX and Phase 5 remain locked.  
**Scope:** Isolated design-only preview built on the approved New Chat shell. No application source, dependency, route, asset, brand file or backend was changed.

## Revision history

- **Revision 1 (current, 2026-12-21):** first complete Active Conversation review — active-session top bar, reading column, user turn, assistant Markdown prose, seams, working/streaming/stopped/error states, abort confirmation, session find, side-conversation panel, composer states, stats/coverage popovers, responsive layouts and a full state strip.

## Preview artefacts

| State to review | Interactive preview |
|---|---|
| Interactive preview | `design/preview/active-conversation.html` |
| Default complete state, scrolled to latest turn (1440) | `design/preview/active-conversation.html` |
| Complete state, top of transcript (1440) | `design/preview/active-conversation.html?top=1` |
| Working / thinking, Stop button (1440) | `design/preview/active-conversation.html?state=working` |
| Streaming with caret, Stop button (1440) | `design/preview/active-conversation.html?state=streaming` |
| Stopped partial answer, composer focused (1440) | `design/preview/active-conversation.html?state=stopped` |
| Error row with Retry (1440) | `design/preview/active-conversation.html?state=error` |
| Error + sync failure banner (1440) | `design/preview/active-conversation.html?state=error&sync=1` |
| Practice pause, Next problem (1440) | `design/preview/active-conversation.html?state=practice` |
| Side conversation panel open (1440) | `design/preview/active-conversation.html?panel=side` |
| Abort confirmation dialog (1440) | `design/preview/active-conversation.html?dialog=abort` (renders over streaming) |
| Session stats popover (1440) | `design/preview/active-conversation.html?stats=1` |
| Extraction coverage popover (1440) | `design/preview/active-conversation.html?coverage=1` |
| Session Find with match highlights (1440) | `design/preview/active-conversation.html?find=1&q=cache` |
| Queued steer + typed composer Send (1440) | `design/preview/active-conversation.html?state=streaming&steer=1` |
| Browser-only attachment notice (1440) | `design/preview/active-conversation.html?attach=1` |
| Desktop ≥1280 default (1024×768) | `design/preview/active-conversation.html` at 1024×768 |
| Side panel as overlay below 1280 (1024×768) | `design/preview/active-conversation.html?panel=side` at 1024×768 |
| Tablet default (768×1024) | `design/preview/active-conversation.html` at 768×1024 |
| Tablet session drawer (768×1024) | `design/preview/active-conversation.html?drawer=1` at 768×1024 |
| Mobile default (390×844) | `design/preview/active-conversation.html` at 390×844 |
| Mobile session drawer (390×844) | `design/preview/active-conversation.html?drawer=1` at 390×844 |
| Mobile side panel overlay (390×844) | `design/preview/active-conversation.html?panel=side` at 390×844 |
| Mobile streaming (390×844) | `design/preview/active-conversation.html?state=streaming` at 390×844 |
| Mobile error row (390×844) | `design/preview/active-conversation.html?state=error` at 390×844 |

Generated PNG review screenshots are excluded from Git via `/design/review/` and can be regenerated locally by rendering these preview states. The dark control strip is preview-only and hidden by `?clean=1` for stills. Query parameters: `state=complete|working|streaming|stopped|error|practice`, `panel=side`, `dialog=abort`, `stats=1`, `coverage=1`, `find=1&q=…`, `steer=1`, `attach=1`, `sync=1`, `drawer=1`, `top=1`. The session title, history, cache explanation, model name (`deepseek-v4.1-flash`), thinking level (`medium`), cost/token figures and coverage figures are sample design placeholders, matching the existing placeholder-session convention; they are not product claims or real usage data.

## Source basis and route boundary

- **Route:** `/chat/[id]` renders `components/chat.tsx`. The preview represents a saved, multi-turn Teaching session; the Practice pause is shown as a dock/top-bar variant of the same shell.
- **Shell:** `app/layout.tsx` + `components/sidebar.tsx` wrap the session. The sidebar in this preview is the **approved New Chat sidebar** unchanged (288px, 68px header, Teaching/Practice doors, Sessions/search/filter/folder tree, Background agents, Settings), with the active session row marked by an inset 2px light bar and state-aware meta (`Working…` while a turn is busy).
- **Top bar:** `components/top-bar.tsx` (`TopBar`, 60px `h-15`) hosts the session title/rename control and the active-session chips. The preview uses the same 60px height and hairline bottom border as the chat surface.
- **Composer dock:** `components/composer.tsx`, `components/stats-bar.tsx`, `components/queued-steers.tsx`; the dock width and charcoal composer visual follow the approved New Chat composer.
- **Side conversation:** `components/side-thread.tsx`, `components/right-panel.tsx`, `components/transcript-entry-actions.tsx`. The panel is **only** shown after a native side-question action; no default context panel is invented.
- **Find:** `components/session-find.tsx` supplies the Find-in-session bar and match stepping.
- `design/app.html` was treated only as an earlier reference; its placeholder context panel, fake rows and unimplemented controls were not carried forward.

## Proposed layout

1. **Top bar (60px):** left-to-right — sidebar toggle (desktop collapse or mobile menu; the floating toggle appears only when the sidebar is collapsed), editable session title (`Explain cache memory`), flexible spacer, then the right cluster: `Plan` chip (only when a plan tree exists), extraction coverage ring (non-practice only, when graph metadata exists), phase chip (`Teaching`, or `Probing` / `Planning` as the turn advances), or the quiet dumbbell `Practice` tag for practice sessions. On mobile the phase chip is hidden, the `Plan` chip collapses to its icon, and the title takes the remaining width.
2. **Reading column:** centred, max 808px (736px content) so its edges align with the 800px / 736px composer content. Scrolls independently; the transcript sticks to the latest entry when the learner is at the bottom. 28px top padding, 46px bottom breathing room, 26px between entries.
3. **Transcript entries:**
   - **User turn:** full-width block on `#0d0d0d` with a 3px left rule (`#4a4a4a`), radius 4px on the right, small mono `YOU` label and 16px literal text. Not a right-aligned bubble.
   - **Phase seams:** dotted 2px rule with a centred mono pill — `Plan × 4 nodes` after the first learner turn and `Teaching` before teaching prose.
   - **Assistant turn:** optional `Agent’s thinking` chevron disclosure (collapsed by default), then Markdown prose — 16px / 1.68 Manrope, 20px semibold headings, tight lists, mono inline code, bordered code blocks and quiet ruled tables with hover/focus copy corners (`Copy code`, `Copy table`). One closing sentence in the sample answer uses Instrument Serif italic as an editorial emphasis (see points for confirmation).
   - **Action rail:** a slim, quiet icon column in the right gutter of each assistant segment (26px buttons, 14px icons). The preview shows the native side-question action (`Ask a side question`); plugin actions and the measured overflow menu (`Transcript actions`) stay source behaviour.
   - **Working tail:** braille-style ring + uppercase shimmer work label (`Thinking…`; source also uses `Evaluating` and `Compacting context`). This is a work label only — no hidden chain-of-thought is displayed.
   - **Streaming / stopped tail:** partial Markdown prose ending with a blinking block caret; stopping removes the caret, keeps the partial text and returns focus to the composer. No `Stopped` badge is added to the main transcript because source only shows one in side threads.
   - **Error row:** bordered neutral panel, `Something went wrong: {message}` at left and an outline `Retry` button at right. Sync failure appears separately above the composer as `Could not sync the saved session.` with `Retry syncing`.
4. **Composer dock:** charcoal composer (`#121212`, 1px `#5e5e5e`, radius 10px, soft shadow) with the source placeholder `Ask, answer, or steer the lesson…`. Paperclip at left; return-arrow send button at right, white when enabled, neutral dark when disabled. Busy + empty composer swaps Send for the square Stop button (neutral dark, not chromatic); busy + typed text returns Send, which steers the running turn. Practice pause swaps the placeholder to `Ask anything, or press Enter for the next one.` and the action to a white `Next problem →` button. A quiet mono queued-steer line sits right-aligned directly above the composer.
5. **Stats row below the composer:** stats summary (`12.4k / 200k · $0.042`) opening the Session stats popover (`Context (last call)`, `Total cost`, `Cache hit rate`, `Turns` with model/step/cost lines), Dictate, and the model / thinking-level pills. On mobile the summary collapses to a compact glyph and Dictate to its icon; model and thinking pills truncate.
6. **Side-conversation panel:** at ≥1280 a 352px full-height sibling on the right with its own 60px header (`Side question`, float/unpin, close) aligned to the top bar. Below 1280 it becomes a right-side overlay with scrim, width `min(364px, 94vw)`. It contains right-aligned user questions, helper replies, and a compact composer (`Ask a follow-up…`, side dictation, Send). It never appears without a native side-thread or plugin entry.
7. **Overlays:**
   - **Find in session bar** directly under the top bar: search input (`Find in session…`), match count (`1/12`), previous/next and close, with the current match inverted and other matches softly filled.
   - **Session stats / Extraction coverage popovers** anchored to their triggers; Escape or an outside click closes.
   - **Abort confirmation:** centred `#111111` card, `Abort this turn?` / `The partial answer stays in the transcript.` / `Cancel` + `Abort`. Confirm is white with dark text rather than source red (chromatic accents are not permitted). Focus starts on Cancel and cycles between the two actions.

### Visual decisions

- **Same world as the approved New Chat screen:** identical near-black planes (`#080808` conversation, `#070707` sidebar/panel, `#0d0d0d` quiet blocks), hairline rules, Manrope prose, IBM Plex Mono for every micro-label and metadata line, Instrument Serif italic used only for the single editorial emphasis.
- **One reading column, one dock:** the thread content and composer content share the same 736px edges at desktop so the eye moves straight down. The action rail lives in the right gutter rather than inside the prose.
- **Calm status language:** working, streaming and stopped states are communicated by a small work label, a caret, the Stop button and focus — not by banners or colour. Error and sync failures are neutral bordered rows with explicit Retry actions.
- **Practice is a dock/top-bar variant:** top-bar tag, hidden plan/coverage chips, pause placeholder and `Next problem` action follow the source branch; the transcript and seams stay in place.
- **No fabricated surfaces:** the right panel is only the native side thread; plugin entries would use the same container. No fake context panel, no chain-of-thought, no invented commands.

### Responsive behaviour

- **≥1280:** sidebar 288px + reading column + optional docked 352px right panel (sibling flex column); at 1440 with the panel open, the main column is 800px and the reading content 728px.
- **1024–1279:** sidebar stays visible; the right panel switches to a fixed overlay with scrim (reviewed at 1024).
- **≤1023 (preview):** sidebar becomes the approved drawer with scrim, labelled menu trigger, Escape/scrim close and focus return. As with New Chat, the preview uses 1023 so the 768 tablet state is reviewable; the real app's source auto-close/restore behaviour must be preserved in implementation.
- **≤700:** 56px top bar, 16px side padding, phase chip hidden, icon-only Plan chip, condensed stats summary, entry rail moves to a static row under the assistant turn, error row wraps, table scrolls horizontally inside its wrapper, code block scrolls horizontally under its copy corner, side panel is an overlay. Document width never exceeds the viewport at 1440 / 1024 / 768 / 390.

## Control → existing functionality map

| Preview element | Existing source / behaviour | What the design retains or intentionally defers |
|---|---|---|
| Sidebar shell | Approved New Chat sidebar (`components/sidebar.tsx`, `app/layout.tsx`) | Reused verbatim; active row gets inset light bar and `Working…` meta while busy. Folder/session context menus, drag/drop and populated Background agents remain source behaviours, not prototyped. |
| Session title / rename | Title click or F2 → inline input; Enter/blur commits, Escape cancels; hint `Rename this session` | Inline edit works in preview and updates the header and active sidebar row. Real save (`PUT /api/chats/:id`) is existing behaviour. |
| Plan chip | Present only when a plan tree exists; opens the full plan overlay | Chip shown with source label `Plan`; overlay contents deferred to the plan/practice screens, preview only notes it. |
| Coverage ring | `CoverageRing` (`components/extraction-coverage.tsx`): non-practice only when graph metadata/coverage exists; `aria-label="How much of this session isn't mapped yet"`; popover `Extraction coverage` | Ring + popover rows (`Uncovered`, `Covered`, `Messages`, `Chunk threshold`, `Last extraction`) shown with sample figures. |
| Phase chip / Practice tag | `PhaseChip` (`components/phase-divider.tsx`), `data-testid="phase-chip"`; labels `Probing` / `Planning` / `Teaching`. Practice sessions show the quiet dumbbell `Practice` tag | `Teaching` chip and the Practice tag are shown; phase transitions are source-driven. |
| Session Find | `components/session-find.tsx`: `Session Find`, input `Find in session…`, previous/next, close, live count and match highlights | Preview implements counting, stepping, wrapping and highlight visuals with the CSS Custom Highlight API. Real in-app range highlighting and scrolling come from source. |
| User turn | Full-width `border-l` block, `You` label, literal text via `PathText`, submitted images | Literal text block shown; textarea-based composer means no inline path chips or submitted image strip in the preview. |
| `Agent’s thinking` | Collapsible reasoning disclosure (`components/ai-elements/reasoning.tsx` + transcript summary/chevron) | Disclosure toggles in preview and is collapsed by default. No hidden chain-of-thought is shown while working. |
| Phase seams | `PhaseDivider` → `TranscriptCut`: dotted rule + pill (`Plan × N nodes`, `Teaching`) | Retained including dotted line, pill and labels. |
| Assistant prose | Streamdown Markdown: headings, lists, emphasis, inline code, code blocks with hover copy, tables with copy, equations, Mermaid diagrams, callouts, images | Headings, lists, inline code, code block + `Copy code`, table + `Copy table` shown and copy corners give `Copied` feedback. Mermaid, equations, callouts, images and the prose-rule separator (`TranscriptRule`) are existing renderer behaviour and are not redrawn here. |
| Action rail | `TranscriptEntryActions`: per-segment side action (`Ask a side question` / `Open side conversation`); overflow menu `Transcript actions`; plugin actions depend on enabled plugins | Native side action shown per assistant segment and opens the side thread. Plugin actions and measured overflow menu are source behaviour, deferred. |
| Working tail | `TranscriptNote` + `TranscriptWorkingNote` (`Thinking`, `Evaluating`, `Compacting context`), braille spinner + shimmer | `Thinking…` shown at the transcript tail with sidebar meta `Working…`. |
| Streaming / Stopped | Partial answer text; Stop aborts; stopped partial stays without caret and composer is usable | Caret, Stop button, partial-only stopped state and composer focus shown. |
| Error row + Retry | `Something went wrong: {message}` + outline `Retry` (`data-testid="retry-failed-turn"`); sync failure `Could not sync the saved session.` + `Retry syncing` | Both rows use exact source copy; Retry moves the preview to the working state; Retry syncing hides the banner. Actual resend/reconcile is source behaviour. |
| Abort dialog | `AbortTurnDialog`: Esc while busy opens confirmation (`Abort this turn?` / `The partial answer stays in the transcript.` / `Cancel` / `Abort`); Stop aborts immediately without the dialog | Exact copy and focus cycle; source red destructive action rendered monochrome. |
| Composer input | `Composer` + `PathInput`: placeholder `Ask, answer, or steer the lesson…`; Enter / Ctrl·⌘+Enter send; Shift+Enter newline; busy+empty → Stop; busy+typed → Send (steer); practice pause placeholder + `Next problem` | Preview uses a textarea to show autogrow, placeholder branches, send/stop/steer and practice states. Real implementation must keep `PathInput` chips, pasted images and send-with-images rules. |
| Attach files | `AttachFilesButton`: desktop-only menu (`Files`, `Folder`); browser notice `Local file paths can only be attached in the desktop app. You can paste a full path instead.` | Paperclip + exact browser notice shown with pressed state; Escape/outside click dismisses. OS picker is not faked. |
| Queued steers | `QueuedSteersBody`: quiet right-aligned indicator above composer while steers wait | Sample queued steer line shown above the composer; live queue behaviour is source. |
| Stats row | `StatsBar`: summary + popover (`Context (last call)`, `Total cost`, `Cache hit rate`, `Turns`); Dictate; model and thinking selectors | Summary, popover, Dictate and pills shown with sample values. Menus, dictation meter and shortcuts are source behaviour, deferred. Compact mobile glyph is a preview adaptation. |
| Side conversation | `SideThreadBody`: opened by a native side action or plugin entry; docked panel at wide widths, overlay below; header `Side question`; float/unpin + close; `Ask a follow-up…`; side dictation and send | Docked/overlay panel, header, messages, composer and focus return shown. Streaming reply and floating mode are noted in preview, not faked. |
| Plugin right-panel entries | Reveal control only when plugin/native right-panel entries are hidden | No plugin is enabled in the sample, so no reveal control or plugin tab is shown; the side thread uses the same panel slot. |
| HTTP, provider, persistence | Real sending, streaming, retries, steering, titles, find and side answers are source behaviour | Preview is local-only; it explains each action in a preview-only note strip and makes no network or persistence claim. |

## State coverage in this deliverable

- Complete multi-turn Teaching session, scrolled to the latest turn and at the top of the transcript.
- Working / thinking with Stop button and `Working…` sidebar meta.
- Streaming partial answer with caret and Stop button; busy + typed text showing Send, queued-steer line and submit behaviour.
- Stopped partial answer without caret, composer reverted and focused.
- Error row with Retry, error + sync banner with Retry syncing, Retry leading to working.
- Practice pause with `Practice` tag, hidden plan/coverage chips, pause placeholder and `Next problem`.
- Abort confirmation dialog (Esc while busy, focus cycle, Cancel, Abort).
- Session Find open with query, match count and highlights; Enter / Shift+Enter stepping and wrapping; Escape clearing.
- Side conversation: open via action rail, focus input, type/enable Send, close via button or Escape with focus return; docked at 1440, overlay at 1024 and 390.
- Stats popover, coverage popover, browser attachment notice, reasoning disclosure, copy corner feedback, rename happy path and cancel, sidebar search/filter/folder, desktop sidebar collapse/reopen, tablet/mobile drawer, mobile streaming, mobile error.
- **Deferred (verified source behaviour, not mocked):** full plan overlay, plugin action rail/overflow menu, Mermaid/equation/callout/image blocks and prose-rule seams, tool retry notes (`Retrying…`), compaction notices (`Context compacted`, `History compacted`), artifact/steer cards, practice problem/answer UI beyond the pause dock, floating side-thread mode, populated Background agents, dictation meter and provider menus, session context menus and drag/drop, model/thinking menus, image chip input and real desktop file menu, and every live network stream.

## Verification performed (prototype only)

- Rendered **24 locally generated stills** (excluded from Git) with Chrome via `puppeteer-core` at 1440×900, 1024×768, 768×1024 and 390×844: zero console or page errors, zero document horizontal overflow (tables and code scroll inside their own wrappers at 390), all three font families loaded (`Manrope`, `Instrument Serif` roman + italic, `IBM Plex Mono`), transcript scrolled to latest in every state.
- Interaction probe: **72/72 passed** — accessible names on every visible control, initial state and scroll position, rename (click, Enter, F2, Escape), coverage/stats popover open/Escape/outside-click, state switching, working meta and work label, busy+empty Stop vs busy+typed Send, stop settling, streaming caret, Escape abort dialog copy/focus trap/cancel/confirm, error row copy and Retry, practice tag/chips/placeholder/Next problem and typed revert, Find open/count/highlights/stepping/wrapping/close, side action rail, docked panel geometry, side input/send note, close/Escape focus return, composer newline vs send, attachment notice + Escape, copy feedback, reasoning disclosure, preview strip sync, steer and sync query states, sidebar search/filter/folder, desktop collapse/reopen, mobile drawer via button/scrim/Escape, mobile overlay panel, unique ids, Tab focus with visible outline, no page errors.
- Automated text-contrast scan across **15 states** at 1440 (default, working, streaming, stopped, error, sync, practice, panel, abort, stats, coverage, find, steer, attach, top): **0** low-contrast findings using WCAG AA thresholds for size/weight. The decorative `·` stats separator was lightened to pass; gradient shimmer text is excluded because its fill is transparent by design.
- Reduced-motion CSS stops the spinner, caret and shimmer; focus-visible outlines are 2px solid white where the base sheet defines them.
- **Not checked:** the live LearnHarness application, real screen-reader passes, 200% zoom, non-Chrome browsers, actual clipboard/desktop dialogs, network/API behaviour, and fonts loaded offline (the preview loads Manrope / Instrument Serif / IBM Plex Mono from Google Fonts, as the other previews do). Preview is design-only and makes no persistence claim.

## Points for confirmation

1. **Instrument Serif italic accent in prose:** the sample answer's closing takeaway is set in italic serif. Confirm whether markdown emphasis in assistant prose should map to serif italic (a styling change in implementation) or stay italic sans; the alternative is to drop this accent entirely.
2. **Reading measure:** 736px content at desktop, aligned exactly with the composer. Confirm it reads comfortably or whether a narrower prose measure with a wider gutter is preferred.
3. **Stopped state:** the partial answer simply loses its caret and the composer takes focus — no `Stopped` badge in the main transcript, matching source. Confirm this is legible enough.
4. **Abort confirmation:** monochrome white `Abort` action rather than source red, consistent with the grayscale-only rule.
5. **Side conversation panel:** 352px docked sibling at ≥1280 with a 60px header, right-aligned user bubbles, overlay below 1280. Confirm width, bubble treatment and breakpoint.
6. **Mobile top bar and stats:** phase chip hidden at ≤700, `Plan` reduced to icon-only, coverage ring kept, stats summary collapsed to a compact glyph (with full values in the popover). Confirm this prioritisation.
7. **Sidebar meta in the sample:** `Working…` while busy and the approved New Chat rows otherwise; confirm no additional session-state copy is needed on this screen.

## Gate

Active Conversation is **delivered for user review on 2026-12-21 and is not approved**. Do not begin Teaching / Explanation, Practice / Assessment, Knowledge Graph, Notes and Resources, Plugins, Settings and Models / Providers, or any Phase 5 UI implementation until the user gives explicit screen approval (or requests revisions) for Active Conversation, and Phase 4 checkpoint acceptance remains a separate requirement. Phase 5 stays locked.
