# Production Build and Runtime Verification — LearnHarness

**Audit date:** 2026-12-20
**Repository:** `C:\Users\dhira\learnharness` (read-only clone, commit `36068401b2eea463b955e7783ef20a6bb19dea66`, v0.9.2)
**Host:** Windows, Node v25.9.0, npm 11.12.1
**Mode:** Read-only verification. Generated build outputs live inside the clone's ignored/untracked paths; no source files were edited and nothing was committed.

## 1. Build and packaging gates

| Gate | Command | Result | Evidence |
|---|---|---|---|
| Install | `npm ci --no-audit --no-fund --prefer-offline` | Pass — 1,121 packages; Next.js 16.4.6 installed | `lh-npm-ci2.log` |
| Plugin setup | `npm run plugins:setup` | Pass — 6 plugins installed with `.sdk` | `lh-plugins-setup.log` |
| Core plugin staging | `npm run plugins:build-core` | Pass — 5 core plugins staged (`flashcards`, `coding-questions`, `drawing-pad`, `rich-code-blocks`, `session-notes`); `ui-showcase` intentionally not in `core-plugins.json` | command output |
| Type check | `npx tsc --noEmit` | Exit 0 | command output |
| Lint | `npx eslint .` | Exit 0 | command output |
| Production build | `npm run build` | Exit 0 — Turbopack, 222 s; only the standard root warning | `lh-build.log`; `.next/BUILD_ID` = `nRg19pI4aIyiWXlfTO54c` |
| Standalone server payload | `node scripts/build-server.mjs` | Exit 0 — 170 runtime files, 9 payload roots; no leaked data or secrets | `lh-build-server.log` |
| Dev boot (earlier check) | `npm run dev` | `/` 200 (`Learning Harness`, 51,819 bytes), `/chat/new` 200 | command output |

The standalone packaging script confirmed `.next/standalone/server.js` exists and the payload excludes `data/`, auth files and other non-runtime artefacts.

## 2. Standalone production runtime

Two isolation profiles were run from `C:\Users\dhira\learnharness\.next\standalone` with `node.exe server.js`:

- **Golden profile** — `http://127.0.0.1:3210`, data `%LOCALAPPDATA%\Temp\opencode\lh-runtime\golden` (seeded from `tests/fixtures/golden-data`), auth file `golden-auth.json`.
- **Fresh profile** — `http://127.0.0.1:3211`, data `%LOCALAPPDATA%\Temp\opencode\lh-runtime\fresh\data`, auth file `fresh\auth.json`.

Environment: `NODE_ENV=production`, `HOSTNAME=127.0.0.1`, `PORT=3210|3211`, `LH_DATA_DIR=<profile>`, `LH_AUTH_FILE=<profile>`, `LH_IGNORE_ENV_KEYS=1`, `NEXT_TELEMETRY_DISABLED=1`.

**Boot logs:** `lh-prod-golden.out/.err` and `lh-prod-fresh.out/.err` contain only the Next.js 16.4.6 banner, Local/Network URLs, “Ready in 0ms”, and “Running next.config took 27–28 ms”. Both `.err` files are 0 bytes. No runtime warnings or errors were logged.

## 3. HTTP route probes (production standalone)

Final probe run on 2026-12-20 (GET unless noted):

| Route | Golden 3210 | Fresh 3211 | Notes |
|---|---|---|---|
| `/` | 200 (33,029 B) | 200 (33,317 B) | App shell rendered |
| `/chat/new` | 200 (30,586 B) | 200 (30,874 B) | Sessionless draft |
| `/settings` | 307 (9,594 B) | 307 (9,594 B) | Redirects; settings is a modal over `/chat/new` |
| `/api/graph` | 200 (428,836 B) | 200 (148 B) | Golden graph data vs empty fresh graph |
| `/api/models` | 200 (3,881 B) | 200 (3,005 B) | 41 provider entries; models empty with no credentials |
| `/api/settings` | 200 (436 B) | 200 (40 B) | Fresh returns `{"settings":null,"dictationEngine":null}` |
| `/api/plugins` | 200 (2,612 B) | 200 (2,617 B) | 5 core plugins, all `enabled:false`, `status:"disabled"` |
| `/api/keys` | 200 (5,006 B) | 200 (5,006 B) | Empty key inventory without env keys |
| `/api/search` | 200 (159 B) | 200 (159 B) | Search provider config |
| `/api/activity` | 200 (81 B) | 200 (65 B) | Activity ledger |
| `/api/themes` | 200 (3,492 B) | 200 (3,492 B) | Theme presets |
| `/api/chats` | 200 (822 B) | 200 (12 B) | Golden: 2 fixtures (`chat_mv293wv5_10656952` practice, `chat_mv27rrra_feff23b6` teach) |
| `/api/stt/local` | 200 (107 B) | 200 (107 B) | Local STT capability check |
| `/api/jobs` | 400 (46 B) | 400 (46 B) | Expected: missing `chatId` |
| `/api/jobs?chatId=chat_mv27rrra_feff23b6` | 200 (4,773 B) | — | Golden job ledger readable |
| `/api/chats/chat_mv27rrra_feff23b6/markdown` | 200 (44,890 B) | — | Session Markdown export works |
| `/api/chats/chat_mv27rrra_feff23b6/side-chats` | 200 (29 B) | — | Side-chat read |
| `/api/graph/sources` / `status` / `costs` / `render-settings` | 200 (1,393 / 11 / 2,919 / 423 B) | — | Graph read model |
| `/plugins/ui-showcase/gallery` | 200 (26,904 B) | 200 (26,904 B) | App shell 200; client renders unavailable state "Plugin is not installed." (verified via REA on fresh 3212) |

### Same-origin capability guards

Required by design; not a failure:

| Endpoint | Without capability header | With same-origin headers | Result |
|---|---|---|---|
| `/api/subscriptions` | 403 | `x-learnharness-subscriptions: 1` → 200 (521 B) | Returns ChatGPT `available:true`, native GitHub Copilot and xAI `available:true, connected:false`; no accounts |
| `/api/claude-code` | 403 | `x-learnharness-claude-code: 1` + same `Origin` → 403 `{"error":"Claude Code is disabled."}` | Disabled by default (`claudeCode.enabled` null/false) |
| `/api/antigravity` | 403 | `x-learnharness-antigravity: 1` + same `Origin` → 403 `{"error":"Antigravity is disabled."}` | Disabled by default |

## 4. Plugin host runtime verification

Production standalone profiles were used; no real data/auth profile was touched.

1. **Core plugin catalog (3210/3211)** — `/api/plugins` reports 5 core plugins (`coding-questions`, `drawing-pad`, `flashcards`, `rich-code-blocks`, `session-notes`), all `origin:"core"`, `enabled:false`, `status:"disabled"`, `communityEnabled:false`, no conflicts. Manifests have `apiVersion:1`, `main:"main.js"`, `backend:"backend.cjs"`, `styles:"styles.css"`. (`ui-showcase` is not staged.)
2. **UI enable/disable scenario (REA, fresh profile 3212)** — Settings → Core plugins → Enable Flashcards switch toggled `flashcards` to `enabled:true, status:"active"` with no console/page errors; the app sidebar then shows a Flashcards entry.
3. **Assets and bridge (3212)** — `GET /api/plugins/flashcards/assets/main.js` → 200, `text/javascript`, 69,561 bytes. `backend.cjs` and `manifest.json` are blocked (404) as non-frontend assets. `POST /api/plugins/flashcards/call` with an invalid body returns 400 `{"error":"operation must be a nonempty string"}` — bridge input validation works.
4. **Plugin view unavailable state (REA)** — `/plugins/ui-showcase/gallery` on 3212 (plugin not installed) renders heading `Plugin`, paragraph `Plugin is not installed.`, link `Back to home`; 0 bad responses, 0 console/page errors. Screenshot: `out-fresh2-plugin-view/1-settled.png`.
5. **Official core plugin smoke function** — `verifyCorePlugins()` from `scripts/smoke-core-plugins.mjs` was invoked directly against fresh2 (port 3212): output `[smoke-core-plugins] four disabled defaults → direct core activation/assets/private-file refusal → separate data → reserved-ID collision → cooperative disable; code byte-identical`, then `CORE_PLUGIN_SMOKE_OK`.
6. **Official external plugin fixture** — `createPluginSmokeFixture()` + `verifyPluginServer()` from `scripts/smoke-plugin-runtime.mjs` were invoked directly against fresh3 (port 3213): output `[smoke-server] external plugin: disabled discovery → native backend/bridge/assets + idle loopback fixture → cooperative disable closes mock; data preserved`, then `PLUGIN_SERVER_SMOKE_OK`.

## 5. Official smoke-server gate — partial on Windows

Command: `node scripts/smoke-server.mjs --isolated` (with `NODE_ENV=production`).
Result: **exit 1**, log `lh-smoke-server2.log`.

Passing offline checks before the server launch attempt:

- `[smoke-demo-runtime]` puppeteer-core confined to payload; packaged PDF render passed (legacy entry, fake worker, native canvas; offline scan pixels verified).
- `[smoke-provider-runtime]` all 10 native chat implementations evaluated offline; google/opencode/opencode-go/amazon-bedrock adapters reached `onPayload` and generation stopped; github-copilot/xai native OAuth and transport APIs initialized offline; native Pi Google initialization with 634 modules confined to payload and zero network attempts.
- `[compression-runtime]` passed on v25.9.0 (gzip Node/Web, identity, no-transform, disconnect).

Failure stage:

```text
[smoke-server] runtime: host Node
node.exe : [smoke-server] FAIL: server exited before answering on http://127.0.0.1:50649
--- server log tail ---
Error [ERR_UNSUPPORTED_ESM_URL_SCHEME]: Only URLs with a scheme in: file, data, and node are supported by the
default ESM loader. On Windows, absolute paths must be valid file:// URLs. Received protocol 'c:'
```

Root cause: `scripts/smoke-server.mjs` spawns `node --import <guard.mjs absolute Windows path> server.js`; Node's `--import` expects a module specifier/URL, not a raw `C:\…` path. This is a **Windows incompatibility of the smoke script**, not a defect in `.next/standalone/server.js` — the same standalone server was launched and verified directly on ports 3210/3211/3212/3213 with clean logs and all routes above. The smoke log's individual components (`verifyDemoRuntime`, `verifyProviderRuntime`, `verifyCompressionRuntime`) passed; `verifyCorePlugins` and `verifyPluginServer` passed when invoked directly (§4).

Not run: `--browser` (blocked by the same server-launch step), `--electron` (Electron desktop runtime/binaries not present; desktop flows not exercised).

## 6. Production verification conclusions

| Area | Status | Notes |
|---|---|---|
| Build + typecheck + lint | Pass | Exit 0 on all |
| Standalone packaging + secret/data exclusion | Pass | 170 files, 9 payload roots, no leaked data/secrets |
| Standalone server boot | Pass | All four profiles started cleanly; stderr empty |
| Core pages (`/`, `/chat/new`, `/settings`, plugin view route) | Pass | 200/307 as expected; plugin view unavailable state rendered |
| Core API families | Pass (read-only probes) | 56 route files exist; 20+ endpoints probed across golden/fresh |
| Session Markdown export, side-chats, jobs, graph read model | Pass (read) | Golden fixture responses |
| Origin/capability guards | Pass | 403 without headers; subscriptions 200 with same-origin headers |
| Plugin host, core plugins, external fixture | Pass | Activation, assets, bridge validation, private asset refusal, cooperative disable, data preservation |
| Live model inference / provider keys | Not verified | No credentials configured; `/api/models` models list empty; no external provider requests made |
| Live subscription sign-in | Partial (wiring only) | ChatGPT PKCE browser flow reached external auth page; login not completed (see `REA-INVESTIGATION.md`) |
| Electron desktop host | Not verified | Milestone is web-first; Electron binaries absent |
| Official `smoke-server.mjs --isolated` | Blocked by Windows path bug | Individual components verified directly; see §5 |

**Known limitations / unresolved:** real provider/subscription end-to-end flows require user accounts; official smoke script needs a Linux/WSL or `pathToFileURL`-compatible environment (not modified in this read-only audit); Electron desktop paths are source-only evidence.
