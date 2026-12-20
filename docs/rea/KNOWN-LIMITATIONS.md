# Known Limitations and Unresolved Questions — Phase 2 Audit

**Audit date:** 2026-12-20
**Repository inspected:** `C:\Users\dhira\learnharness`, commit `36068401b2eea463b955e7783ef20a6bb19dea66` (v0.9.2, AGPL-3.0-only), read-only.
**Purpose:** Single list of what was not verified, what failed only because of the Windows audit host, and what must be resolved or explicitly accepted before implementation.

## 1. Blocking-for-claims limitations (do not overstate)

| Area | What is not verified | Evidence status | Why | How to close |
|---|---|---|---|---|
| Live model inference | Any actual provider/model request and response streaming | `/api/models` lists 41 provider entries but 0 models without keys; no keys configured; all chat sessions were fixtures | No user credentials/keys supplied; audit stayed offline | Configure a throwaway key/local endpoint in a test profile; run one teach/practice turn |
| Subscription sign-in end to end | ChatGPT complete login and token refresh; GitHub Copilot device flow; xAI/Grok device flow | REA observed ChatGPT dialog → `/api/subscriptions` → one-use browser URL → loopback PKCE S256 callback/scopes → external `auth.openai.com` redirect; login timed out because external auth was unreachable. Copilot/xAI only `/api/subscriptions` reports `available:true, connected:false` | External account and internet auth interaction required; one-use URL returned 410 on retry as designed | Complete with real throwaway accounts in web mode and Electron desktop |
| Electron desktop host | Desktop packaging, secret header, native dialogs/file paths, desktop subscription credential storage, updater, native chrome | Source observed; `desktop-payload` tests 16/16 pass individually; desktop/platform tests have Windows path/mode failures; Electron binaries/runtime not present | Milestone is web-first; Electron not installed | Run Electron build/tests on supported host if desktop path is in scope |
| Google Antigravity ACP | Provider activation, ACP tools, question settlement/host flows | 41 tests fail on Windows because POSIX `agy` fixture / `agy.exe` is absent; `/api/antigravity` returns 403 “disabled” by default | Antigravity CLI not installed; tests assume POSIX CLI fixture | Install supported `agy` and verify on its platform |
| Claude Code CLI windows cleanup | Child shutdown escalation and late MCP compatibility error during cancellation | `claude-code-harness` 8/8 pass; real `claude.exe` v2.1.126 installed; endpoint disabled by default; 2 `claude-code-stream` tests fail on Windows (`SIGTERM !== SIGKILL` after ~298 s; compatibility callback error not observed during shutdown) | POSIX signal/timing assumptions or possible Windows cleanup issue — not distinguished on this host | Run `claude-code-stream` on Linux CI; if still failing, treat as real defect |
| `safe-fetch` DNS-rebinding test | Automated DNS-rebinding/HTTPS private-peer tests | 2 tests fail because test-injected `buildConnector({ lookup })` yields empty `socket.remoteAddress` on Node 25.9.0/Windows; direct probe showed default production connector reports `127.0.0.1` and succeeds | Test seam / Node-version platform behaviour | Re-run suite on repository CI Node version/Linux; verify private-address guard with test doubles compatible with Node 25 |
| Official production smoke gate | Full `node scripts/smoke-server.mjs --isolated` run, `--browser`, `--electron` | Offline payload/demo/provider/compression checks passed; server launch failed with `ERR_UNSUPPORTED_ESM_URL_SCHEME` because the script passes a raw Windows `C:\…` path to `--import`; standalone server boot/routes/plugins verified directly on 3210–3213 and `verifyCorePlugins`/`verifyPluginServer` passed directly | Windows incompatibility in the smoke script (not modified — read-only audit) | Run smoke on Linux/WSL or fix `pathToFileURL` handling in implementation phase with approval |
| Full test suite green on Linux | Any Linux/WSL run of the 520-file suite | Only Windows host run completed: 6,847 tests → 6,696 pass, 128 fail, 2 cancelled, 21 skipped; 26 failure records recovered on idle reruns; remaining 104 tied to Windows/platform/CRLF/symlink/CLI-fixture/test-seam causes | Host is Windows; repository test scripts are POSIX-oriented | Run on Linux or WSL CI before claiming green tests |

## 2. Graphify / analysis-tool limitations

- Graphify extraction is **code-only**. Documentation/PDF/image semantic extraction and automatic community naming need an LLM API key/login that was not configured; community labels are placeholders.
- `graphifyy` skipped 2 sensitive files (`cert.pem`, `key.pem`), 124 non-code files and 26 unclassified files; 2 files produced syntax warnings (`plugins/rich-code-blocks/tests/browser.mjs`, `tests/tex-source.test.ts`); 65 files had no symbols.
- Graphify edges are static relationships (98% extracted, 2% inferred at 0.85); inferred edges were not treated as facts.
- REA `analyze-web-bundle` parsed 13 scripts (1.36M AST nodes) with no parse failures, but cannot resolve string-built routes, server behaviour, source maps (none present) or artifact identity; its results were used only as supporting bundle inventory.
- REA Ghidra/Hopper engines are absent and unnecessary for this TypeScript/Next.js/Electron source tree.

## 3. Audit-host environment limitations (not product defects per se)

- **Windows symlink privilege:** 26 failing records across 18 files create file/directory symlinks with `fs.symlink`; host returns `EPERM` (Developer Mode/symlink privilege absent).
- **CRLF checkout:** `git core.autocrlf=true` converted working-tree files to CRLF; 4 tests compare byte-exact LF or parse Markdown fences with `\n` only (`app/globals.css` 1,428 CRLF / 0 LF-only; `docs/plugin-api/contracts-chat.md` 946 / 0).
- **Windows file-mode semantics:** 6 tests assert POSIX mode bits (0600/0o755); NTFS reports 438 (`0666`) etc.
- **Windows path separators:** 3 tests expect `/` but receive `\`.
- **Raw path to ESM loader:** `verify-release` (6), `data-dir-seam` (1) and `smoke-server.mjs` pass Windows drive paths to Node ESM loaders without `file://`.
- **Environment isolation test assumptions:** `session-identity` (10) clears `process.env` including `TEMP`/`TMP`; `os.tmpdir()` becomes `undefined\temp` on Windows. `model-catalog` (2) assumes POSIX `HOME`/`claude` script; Windows uses `USERPROFILE` and `claude.exe`.
- **Antigravity CLI fixture:** 41 tests assume POSIX `agy` script; Windows needs `agy.exe` (absent).
- **npm/cmd quoting:** 1 `plugin-install-local` test fails because a spaced Windows path passed through `npm run` is mangled.
- **Minor runtime console error:** fresh profile logged a `favicon.ico` 404; no other console/page errors in any REA scenario.

## 4. Capability limitations discovered in LearnHarness (facts to preserve/plan around)

- **No public landing page** in the app; `/` is the in-app Home graph view.
- **No responsive/tablet/mobile layouts** implemented in the app: 12 responsive Tailwind prefixes across 5 files; 0 width media queries in `app/globals.css`. Desktop workspace only; JS sidebar autoclose at 928 px.
- **No production seed/dummy-data flow**; only test fixtures (`tests/fixtures/golden-data`: 2 chats, graph ledger, 5 jobs, settings) which were used to seed the golden server.
- **No user authentication / multi-user isolation.** The origin/capability guard is a local-only access check, not login. One server owner per data/auth profile.
- **No collaboration/sharing** routes, links, teams or visibility model found.
- **No app billing/quota system** found. Subscription connections are provider access, not LearnHarness billing; the cost stats bar reflects provider-reported usage (`$0.0495` / `$0.0038` in fixtures).
- **No localization/i18n system** found; UI strings are English.
- **No external telemetry/crash reporting/support diagnostics integration** found; local activity/job ledgers and error surfaces exist.
- **Plugins are trusted, unsandboxed code.** Community mode is restricted by default; core plugins are disabled by default and must be enabled. `coding-questions` runs local code with user permissions — not sandboxed. Only `ui-showcase` registers a view (`gallery`); it is not staged in `core-plugins.json`.
- **Attachments are local paths, not uploads** in the desktop app; browser supports paste path only. Note import / PDF extraction is a separate upload flow (`.txt .md .markdown .rst .org .adoc .tex .pdf`, 25 MiB, 3 in flight, PDF local parse/no OCR).
- **Storage is plain JSON/JSONL files** under `LH_DATA_DIR`; auth keys live in a separate `auth.json` (`LH_AUTH_FILE`); single-process coordination is not transactional across files. Settings/API keys are locally stored (ChatGPT dialog warns about local unencrypted credentials).
- **Themes are colored presets (11)** and conflict with OpenHarness monochrome-only direction; token override must be checked against status semantics.
- **Electron desktop packaging** deferred (web-first delivery). Subscription credential handling lives in Electron main for desktop; web mode uses web server-owned files.
- **Seven unreferenced dependencies** remain installed (`@xyflow/react`, `next-themes`, `cmdk`, `embla-carousel-react`, `tokenlens`, `media-chrome`, `@rive-app/react-webgl2`); do not remove without a build check.
- **AGPL-3.0-only licence** of LearnHarness requires a legal decision before public distribution of a derived work.
- **Canvas performance** on large graphs not profiled (golden 278 nodes/204 chains rendered fine).

## 5. Open decisions before Phase 3 / implementation

1. Accept the reuse/adaptation map and capability matrix decisions (`REUSE` / `MODIFY` / `ADD` / `EXCLUDE` / `UNKNOWN`).
2. Decide whether verification gaps (live provider/subscription, Electron, Linux-green suite, Windows-safe smoke tooling) must be closed before implementation or can be tracked during implementation.
3. Approve the scoped implementation order (brand/tokens, landing page, responsive shell, dummy seed data, then engine preservation work) and any new additions with acceptance criteria.
4. Decide AGPL/distribution posture before any public release.
