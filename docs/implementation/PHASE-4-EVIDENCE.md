# Phase 4 — Foundation Integration Evidence

**Date:** 2026-12-21
**Branch:** `phase-4-integration`
**Host:** Windows, Node `v25.9.0`, npm `11.12.1` (WSL/Linux not available; Docker unavailable)
**Gate status:** Phase 4 checkpoint delivered; awaiting explicit user acceptance. **Phase 5 is locked.**

## 1. Source integration and provenance

- Imported LearnHarness `v0.9.2` from `https://github.com/amosblomqvist/learnharness.git` at commit `36068401b2eea463b955e7783ef20a6bb19dea66` with full 1,497-commit history.
- Git history merge: `e4186f23` (parents `e75f6f58` OpenHarness Phase 2/3 docs and `36068401` upstream).
- Preserved OpenHarness root docs, design files and assets; only exact path collisions were root `README.md` and `AGENTS.md`, both kept as OpenHarness versions. Upstream copies archived under `docs/learnharness/`.
- Upstream docs remain at original `docs/` paths because imported scripts/tests read them; upstream-only issue templates are archived under `docs/learnharness/upstream-github/ISSUE_TEMPLATE/`. Upstream release/notification workflows remain at their original `.github/workflows/` paths because imported tests validate their wiring; the notification workflows are guarded to the upstream repository, require upstream secrets, and were not run for OpenHarness.
- AGPL-3.0-only `LICENSE` and imported plugin/third-party notices preserved. Details: `docs/implementation/LEARNHARNESS-IMPORT-PROVENANCE.md`.
- No imported runtime source file was behaviourally rewritten; no dependencies added or upgraded; no screen/UI/route implementation performed.

### Source changes in Phase 4

| File | Change |
|---|---|
| `package.json` | Added `demo:seed` script only |
| `scripts/seed-demo-profile.mjs` | New isolated demo-profile seed/reset harness |
| `tests/demo-seed-profile.test.ts` | New seed safety/reset tests |
| `.github/workflows/ci.yml` | Added tracked-credential-file guard |
| `SECURITY.md`, `CONTRIBUTING.md` | Provenance notes; upstream contacts are not OpenHarness channels |
| `.github/ISSUE_TEMPLATE/*` | Moved to `docs/learnharness/upstream-github/ISSUE_TEMPLATE/`; upstream release/notification workflows left unchanged at their original paths |
| `docs/implementation/LEARNHARNESS-IMPORT-PROVENANCE.md` | New import manifest/provenance record |
| `docs/implementation/SEEDED-DEMO-PROFILE.md` | New seed/reset usage documentation |
| `docs/implementation/PHASE-4-EVIDENCE.md` | This evidence report |
| `docs/workflow/CURRENT-STATE.md`, `docs/workflow/DECISION-LOG.md`, `docs/00-START-HERE.md`, `README.md`, `AGENTS.md`, `docs/milestone/MILESTONE-TRACEABILITY.md` | Status/decision/traceability records updated for the Phase 4 checkpoint |

`PRODUCT-ASSUMPTIONS.md` remains untouched and blank.

## 2. Clean install and plugin staging (OH-004)

| Command | Result |
|---|---|
| `npm ci` | Exit 0; warnings only (`EBADENGINE` for `nanoid@6.0.1` on Node 25.9.0 and deprecated transitive packages). Lockfile unchanged. |
| `npm run plugins:setup` | Exit 0; plugin SDK/type setup completed |
| `npm run plugins:build-core` | Exit 0; all five core plugins built |
| `npm run plugins:build-authoring` | Exit 0; authoring bundle built |
| Staged core plugins | `coding-questions`, `drawing-pad`, `flashcards`, `rich-code-blocks`, `session-notes` |

## 3. Build and static checks (OH-005)

| Command | Result |
|---|---|
| `npm run typecheck` (`tsc --noEmit`) | Exit 0 |
| `npm run lint` (`eslint .`) | Exit 0 |
| `npm run build` | Exit 0; Next.js 16.4.6 production build completed |
| `node scripts/build-server.mjs` | Exit 0; standalone payload ready with 9 curated roots and 170 verified required runtime files |
| `git diff --check` | Clean |

Standalone payload safety check: `.next/standalone` contains no `auth.json`, `data/`, `.env` or `.env.local`; top-level roots are `.next`, `core-plugins`, `node_modules`, `plugin-authoring`, `public`, `scripts`, `src`, `package.json`, `server.js`.

## 4. Seed/demo-profile harness (OH-006)

Documented in `docs/implementation/SEEDED-DEMO-PROFILE.md`.

| Check | Result |
|---|---|
| `npm run demo:seed -- --data-dir <throwaway>` | Exit 0; seeded chats, graph, jobs, settings, empty `auth.json`, marker |
| `node scripts/seed-demo-profile.mjs --data-dir <throwaway> --replace` | Exit 0; resets only a previously seeded profile |
| `tests/demo-seed-profile.test.ts` | 7/7 pass (explicit path required; fixture copy; refuses non-empty without `--replace`; reset; refuses non-demo overwrite; refuses default `data/`; refuses active `LH_DATA_DIR`) |

Seeded profile loaded through normal standalone APIs (standard host Node, production build, no provider calls):

| Probe | Result |
|---|---|
| `GET /api/chats` | 200; 2 golden chats |
| `GET /api/graph` | 200; 371 nodes, 278 propositions, 173 chains |
| `GET /api/jobs?chatId=chat_mv27rrra_feff23b6` | 200; 3 jobs (`pdf`, `visual`, `research`) |
| `GET /api/settings` | 200; `settings`, `dictationEngine` |
| `GET /api/models` | 200; `models`, `defaults`, `rolePins`, `slots`, `providers` |
| `GET /api/plugins` | 200; five core plugins discovered and disabled |
| `GET /` | 200 HTML |

## 5. Plugin/provider architecture and guards (OH-007)

| Check | Result |
|---|---|
| `node scripts/smoke-provider-runtime.mjs --standalone .next/standalone` | Exit 0; all 10 native chat implementations evaluated offline; 634 modules confined to standalone; zero network attempts |
| `node scripts/smoke-compression-runtime.mjs --standalone .next/standalone` | Exit 0; gzip Node/Web, identity, no-transform and disconnect checks passed |
| `node scripts/smoke-demo-runtime.mjs --standalone .next/standalone --pdf` | Exit 0; puppeteer-core import and packaged PDF render passed offline |
| Core plugin direct verification (`verifyCorePlugins`) | Passed: five disabled defaults, direct activation/assets, private-file 404, separate data, reserved-ID collision, cooperative disable, code byte-identical |
| External plugin fixture (`verifyPluginServer`) | Passed: disabled discovery, native backend/bridge/assets, idle loopback fixture, cooperative disable, data preserved |
| Same-origin cross-site write probe | `POST /api/chats` with `Origin: https://evil.example` → 403 "Cross-site requests to the LearnHarness API are not allowed." |
| DNS-rebinding host probe (raw `Host: evil.example`) | `GET /api/chats` → 403 "This host name is not allowed..." |
| Desktop capability probe | With `LH_DESKTOP_SERVER=1` and 64-char secret: no header → 403; matching `x-learnharness-desktop` header → 200 |
| Direct plugin/guard probe script | Exit 0 (disposable fixture profile; no real keys or data) |

These guards are same-origin/capability controls, not user authentication. No sandbox or multi-user isolation was added or claimed.

## 6. Test baseline (OH-005)

### Windows full suite

Run as seven sequential chunks of up to 80 files via `NODE_ENV=test node --import tsx --test --test-reporter=dot` over all 521 `tests/*.test.ts(x)` files (a single process was impractical on this host):

- **7,474 pass, 120 fail (7,594 dot records). The suite is not green on Windows.**
- Failures cluster in the same Phase 2 environment/platform categories recorded in `docs/rea/TEST-VERIFICATION.md`: Windows symlink privilege (`EPERM`; plugin, SDK and source-access tests), Windows POSIX file-mode semantics (`0600`/`0700`), raw Windows paths to ESM loaders (`verify-release`, `data-dir-seam`), CRLF checkout comparisons (`themes`, `code-ligatures`, plugin docs), missing Antigravity CLI/provider fixtures (`antigravity-*`), missing Claude Code CLI/model catalog expectations, Windows temp-environment drop (`session-identity`), Windows path-separator expectations (`appearance-chrome`, `desktop-platform`), and load-sensitive timeouts/Claude Code shutdown cases. No confirmed web-runtime defect was found in this triage.
- During the run, temporarily archiving upstream release/notification workflows caused workflow-sensitive failures. The workflows were restored to their imported paths and `desktop-platform`, `plugin-setup`, `startup-messages` and `verify-release` were re-run: `plugin-setup` and `startup-messages` pass; workflow-wiring tests pass; 1 `desktop-platform` path-separator failure and 6 `verify-release` raw-import-path failures remain, both known Windows categories.
- `tests/demo-seed-profile.test.ts` passes 7/7; no OpenHarness-introduced runtime failure was identified.
- The Phase 2 clone baseline and its unresolved failures remain as recorded in `docs/rea/TEST-VERIFICATION.md`; this integrated run does not resolve them.

### Python skill tests

`python -B -m unittest discover -s tests/skills -v` → exit 0; 61 tests ran, OK, 3 skipped (Windows symlink privilege limitation).

### Official standalone smoke

`node scripts/smoke-server.mjs --isolated` → exit 1. The server child fails on Windows with `ERR_UNSUPPORTED_ESM_URL_SCHEME` because the smoke script passes a raw Windows `--import` path instead of a `file://` URL (OH-008, P1, not approved/implemented in Phase 4). Provider, compression, demo/PDF and plugin/guard verification were run directly against the standalone payload instead.

## 7. CI and other environment checks

- `.github/workflows/ci.yml` retains the upstream install/plugins/typecheck/test/lint and standalone platform jobs, with an added tracked-credential-file check. The guard was dry-run locally (`NO_TRACKED_CREDENTIAL_FILES`) and `git ls-files` confirmed no credential files are tracked.
- Upstream `release.yml`, `notify-website.yml` and `discord-progress.yml` remain unchanged at their imported paths for test compatibility; no OpenHarness remotes, tags, secrets or GitHub runs activated them.
- CI was not executed on GitHub because the branch has not been pushed and no remote for OpenHarness is configured.
- Linux/WSL verification was not run: WSL is not installed and Docker is unavailable on this host.
- Live model inference, real subscription login, Electron desktop packaging and Antigravity ACP were not exercised and remain unverified.

## 8. Unresolved issues and gate status

Open from Phase 2 and still unresolved:

- Linux-green test/smoke verification (including 128 failing / 2 cancelled / 21 skipped results from the Phase 2 clone suite; see `docs/rea/TEST-VERIFICATION.md`). The integrated Windows suite is also not green (7,474 pass / 120 fail; known Windows/platform categories above).
- Official Windows smoke tooling raw `--import` path (OH-008, P1 requiring explicit approval).
- Live model inference, real subscription login, Electron runtime, Antigravity ACP, Claude Code Windows cleanup and safe-fetch DNS test seam (see `docs/rea/KNOWN-LIMITATIONS.md`).
- Security limitations: no application auth/multi-user isolation, trusted unsandboxed plugins, pattern-based file guard, plaintext local credential storage; public deployment remains blocked by `docs/implementation/SECURITY-AND-DISTRIBUTION-PLAN.md`.
- AGPL-3.0-only legal review and distribution/source-offer decision remain open.
- Milestone admin: `PRODUCT-ASSUMPTIONS.md` still blank/student-authored; inspiration source not documented and original `Tech Week Sprint - Skill 60.pdf` not found locally for re-check; supplied 12 Oct 2026 deadline past; GitHub push/issues/project and both-member commits pending.

**Phase 4 checkpoint:** integration, provenance/licence hygiene, isolated seeding and Windows baseline verification are delivered. Phase 4 is **not self-approved**; explicit user acceptance is required. **Phase 5 remains locked** until that acceptance and individual application wireframe approval.
