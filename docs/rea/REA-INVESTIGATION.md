# REA Investigation Report — LearnHarness Runtime Evidence

**Audit date:** 2026-12-20
**Repository:** `C:\Users\dhira\learnharness` (read-only clone, commit `36068401b2eea463b955e7783ef20a6bb19dea66`, v0.9.2)
**REA:** `rea@4.0.1` via `npx rea-agents@4.0.1`
**Evidence directory:** `%LOCALAPPDATA%\Temp\opencode\rea-scenarios\`

## 1. REA capability availability and setup

- `rea@4.0.1` CLI ran on Node v25.9.0; `rea doctor` reported Node healthy.
- **Available capabilities used:** `capture-browser-scenario` against a self-launched headless Chrome, and `analyze-web-bundle` against the production standalone server.
- **Unavailable / not applicable:** Ghidra and Hopper analysis engines are absent (native-binary decompilers, not needed for this TypeScript/Next.js/Electron source tree). REA launch mode was not used because its cleanup failed on this host; connect mode against headless Chrome on `http://127.0.0.1:9222` was used instead.
- Chrome: `C:/Program Files/Google/Chrome/Application/chrome.exe --headless=new --remote-debugging-port=9222 --user-data-dir=rea-chrome-profile2 …`; page target `0E47B2CD0644967F9C01CDC32C3523A9`.
- Scenario actions used: `goto`, `click` (test_id / role locators), `fill`, `press`, `wait_for`, `wait_for_timeout`. Evidence captured per step: screenshot, final DOM, accessibility snapshot, URL, console/page-error/network events.
- Evidence JSON written as UTF-8 (`[IO.File]::WriteAllText(..., UTF8Encoding(false))`); PowerShell 5 `>` redirection had produced UTF-16 and was avoided.

## 2. Scenarios and findings

All scenarios captured **0 console errors, 0 page errors, and 0 HTTP >= 400 responses** unless noted. Production standalone servers were used (golden 3210, fresh 3211/3212/3213).

| Scenario | Evidence files | Scope observed | Key findings |
|---|---|---|---|
| **Fresh settings — all sections** | `lh-fresh-settings-sections.evidence.json`; `out-fresh-sections/` | 16 steps through Settings navigation on fresh profile | Agent, Appearance, Graph, General, Core plugins and Community plugins sections rendered. **Community plugins** showed Restricted mode (“Community plugins are off”, “Exit restricted mode”, trust warning, “Build a plugin” and authoring skill link `/plugin-authoring/learnharness-plugins.zip`) rather than an offline catalog error. **Core plugins** listed the 5 built-in plugins with enable switches. A11y snapshot captured. |
| **Fresh settings — providers/subscriptions/dictation/search** | `lh-fresh-settings.evidence.json`; `out-fresh-settings/` | Providers & connections section | 37 provider rows rendered in the settings UI; subscriptions show ChatGPT, GitHub Copilot and Grok (xAI) Connect controls; External CLI rows for Claude Code and Antigravity switches; Dictation engine selector; Search keys section lists Tavily, Brave, Exa, Firecrawl, Ollama, DeepSeek as not set. 79 network events, 0 failures/errors. |
| **Fresh ChatGPT sign-in flow** | `lh-fresh-chatgpt-login.evidence.json`; `out-fresh-chatgpt/` | Settings → ChatGPT Connect → Start sign-in | Dialog warns that credentials are stored locally unencrypted. `chatgpt-proceed` POSTed `/api/subscriptions`, received a one-use browser action URL `/api/subscriptions/browser?id=95909489-…`, and the server opened a loopback callback `http://127.0.0.1:61344/auth/callback` with PKCE S256, state, nonce and scopes `openid profile email offline_access resource.invoke chatgpt.tokens.use.direct`, redirecting to `https://auth.openai.com/api/accounts/authorize?…`. The external auth page never completed in this environment (outbound blocked) → UI showed “ChatGPT sign-in timed out. Try again.” Retrying the one-use browser URL returned **410 Gone** as designed. One minor console error: `favicon.ico` 404. **Only auth wiring up to the external provider is verified; login/account use is not.** |
| **Golden knowledge graph** | `lh-golden-graph.evidence.json`; `out-golden-graph/` | `/` graph view on golden profile | Canvas rendered **278 nodes / 204 chains** with clusters; search `a` worked; chain table showed `204 chains · 278 nodes`; graph APIs (`/api/graph`, `/sources`, `/status`, `/costs`, `/render-settings`) returned 200. |
| **Golden chain table interactions** | `lh-golden-chain-actions.evidence.json`; `out-golden-chain-actions/` | 12 steps on graph chain table | Sort by Props reordered rows (71/54/48/23/21/20/17/16/13/0); expanding cluster `learn computer` revealed 9 nested chains (e.g. “Compilation ∧ Fetch-decode-execute loop ∧ Machine instruction ⟹ Machine-code program”, count 4); search `learn` filtered to `learn database` with 20+ expanded chains; closing returned to graph canvas. 67 events, no errors. |
| **Golden teach conversation** | `lh-golden-chat-teach.evidence.json`; `out-golden-chat-teach/` | `/chat/chat_mv27rrra_feff23b6` (teach session fixture) | Rendered 805 KB DOM (46,641 chars text). Observed testids include `plan-chip`, `plan-block-full`, `plan-node-*`, `coverage-ring`, `phase-chip`, `phase-divider-plan`, `phase-divider-teach`, `user-message`, `tool-call-card`, `tool-retry`, `answered-card`, `answered-other`, `answered-confidence`, `your-thinking`, `confidence-rail`, `probe-done-card`, `dismissed-question-card`, `reading-thinking-block`, `research-complete-badge`, `research-brief-card`, `job-aborted-badge`, `compaction-cut-divider`, `compaction-divider`, `md-mermaid`, `md-mermaid-expand`, `visual-card`, `visual-svg`, `visual-download`, `visual-open`, `pdf-brief-card`, `demo-preview`, `composer`, `attach-files-input`, `attach-files`, `dictation-toggle`, `model-control`, `stats-bar`, `stats-summary`, `stats-context`, `stats-cost`, `stats-model`, `stats-thinking`, `setup-cta-keys`. Visible content included the plan map, tool cards, answered questions, thinking, compaction, cost **$0.0495**, model `deepseek-v4.1-flash`, and “Add a provider key” CTA. 0 errors. |
| **Golden practice conversation** | `lh-golden-chat-practice.evidence.json`; `out-golden-chat-practice/` | `/chat/chat_mv293wv5_10656952` (practice session fixture) | Rendered Problem cards, `YOUR THINKING`, a dismissed problem, “Next problem”, cost **$0.0038**, and graph context **23 propositions / 17 chains**. 69 events, no errors. |
| **Fresh plugin enable via UI** | `lh-fresh2-enable-flashcards.evidence.json`; `out-fresh2-flashcards/` | 8 steps on fresh2 (3212): open Settings → Core plugins → toggle Enable Flashcards | 124 network events, 0 non-network errors; toggle changed the plugin to active. API confirmed `flashcards: enabled:true, status:"active"`. |
| **Plugin view route (uninstalled)** | `lh-fresh2-plugin-view.evidence.json`; `out-fresh2-plugin-view/` | `/plugins/ui-showcase/gallery` on 3212 | Body text: `Plugin` / `Plugin is not installed.` / `Back to home`; a11y tree confirms heading and alert region; 0 bad responses/errors. Sidebar showed the enabled Flashcards entry plus fixture sessions. |
| **Web bundle analysis** | `lh-bundle.evidence.json` | `analyze-web-bundle` on golden practice chat (3210) | 13 scripts observed and analyzed; completeness status `complete`, 13 parsed scripts, 0 parse failures, 1,364,763 AST nodes visited. Observations: terms next 14, react 4, api/ 23; static string-built routes are not recoverable as literal route lists; no source maps. Limitations recorded by REA: no artifact identity/signature binding, static observations only, server behaviour out of scope, WebMCP untrusted. |

### Endpoints exercised in the golden teach/practice scenarios

`/api/settings`, `/api/chats/<id>`, `/api/models`, `/api/chats/<id>/side-chats`, `/api/chats/<id>?view=stats`, `/api/jobs?chatId=<id>`, `/api/subscriptions`, `/api/activity`, `/api/themes`, `/api/plugins`, `/api/graph/sources`, `/api/chats`, `/api/events` (stream). Together with the graph scenarios: `/api/graph`, `/api/graph/render-settings`, `/api/graph/status`, `/api/graph/costs`.

## 3. What REA contributed beyond source/tests

- **Actual client rendering of production standalone builds** across fresh and golden data profiles, including CSS/DOM/accessibility of settings, graph canvas, chain table, teach and practice transcripts.
- **Real network traces** for the ChatGPT sign-in flow, including the loopback callback origin, PKCE parameters, scopes and one-use browser URL semantics (410 on retry).
- **Real UI state transitions** (plugin enable toggle → server status active; plugin view unavailable state) and no-error verification.
- **Actual bundled JavaScript inventory** (13 scripts, AST analysis) to bound what static bundle inspection can and cannot establish.

## 4. Evidence limitations and unresolved questions

1. **No live provider inference.** All sessions were fixture data; model calls and subscription logins were not completed. Real ChatGPT/Copilot/xAI login and model use remain unverified end-to-end.
2. **ChatGPT external auth page blocked.** The flow timed out at `auth.openai.com`; only pre-auth wiring and timeout behaviour were observed.
3. **Electron desktop host not run.** Subscription credential storage, desktop API secret, Electron-specific flows and desktop packaging are source-observed only.
4. **Plugin state on main fresh/golden profiles** (3211/3210) remained disabled by default; install/enable tests used separate throwaway profiles (3212/3213) so canonical evidence data was not mutated.
5. **Screenshots** were captured at every step; final screens for each scenario were inspected, not every intermediate frame. DOM/body-text/a11y extraction was used for high-density pages (teach DOM 805 KB).
6. **REA `analyze-web-bundle`** cannot resolve string-built routes or server-side behaviour; those were covered by source/Graphify/production route probes instead.
7. **`favicon.ico` 404** on the fresh profile is a minor console-only issue; no other console/page errors occurred in any scenario.
8. **`htmltext.cjs`/`extract-evidence.cjs` extraction quirk:** `extract-evidence.cjs` printed an empty body-text section due to a helper bug; `htmltext.cjs` was used for body text/testids/a11y. Evidence JSON files remain the primary source.

## 5. Reproduction pointers

- Scenario definitions: `%LOCALAPPDATA%\Temp\opencode\rea-scenarios\*.json`.
- Helper scripts: `extract-evidence.cjs`, `htmltext.cjs`, `events.cjs`, `bundle-summary.cjs`, `bundle-detail.cjs`, `step-summary.cjs`, `categorize.cjs`, `list-fail.cjs`.
- Headless Chrome profile: `rea-chrome-profile2`; REA connect target was read from `http://127.0.0.1:9222/json/list`.
- Production servers were started from `.next/standalone` with `LH_DATA_DIR`/`LH_AUTH_FILE` pointed at throwaway directories under `%LOCALAPPDATA%\Temp\opencode\lh-runtime\`.
