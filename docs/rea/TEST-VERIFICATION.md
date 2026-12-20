# Test Verification — LearnHarness Foundation

**Audit date:** 2026-12-20
**Repository:** `C:\Users\dhira\learnharness` (read-only clone)
**Commit:** `36068401b2eea463b955e7783ef20a6bb19dea66` — v0.9.2
**Host:** Windows 11-class host, Node v25.9.0, npm 11.12.1, Git for Windows
**Mode:** Read-only audit. No LearnHarness source or test files were modified.

## 1. Summary

The full suite was run across all **520 test files** in two chunks:

| Metric | Count |
|---|---|
| Test files | 520 |
| Tests | 6,847 |
| Passed | 6,696 |
| Failed | 128 |
| Cancelled | 2 |
| Skipped | 21 |
| Non-passing records (fail + cancelled) | 130 |
| Files containing non-passing records | 43 |

Logs: `%LOCALAPPDATA%\Temp\opencode\lh-tests-spec.log` (0–299) and `lh-tests-spec-300.log` (300–519). Parsed failure records: `%LOCALAPPDATA%\Temp\opencode\rea-scenarios\all-failures.json`; exact blocks in `blk0.txt`–`blk5.txt`.

The chunked run used Git Bash `-lc` and was CPU-saturated in places, so several records were load/timeout flakes. Every failing file was therefore triaged on an idle machine from PowerShell with `NODE_ENV=test` and a relative test path (`node --import tsx --test --test-reporter=spec <path>`).

**Outcome of triage:** of the 130 non-passing records, **26 were recovered on individual rerun** (six files fully pass, plus one targeted test in `claude-code-stream`). The remaining **104 records across 37 files** are consistent with **test/suite platform assumptions on Windows, a CRLF checkout, missing Windows symlink privilege, missing Antigravity CLI, or test-only seams**. No confirmed defect in the web runtime was demonstrated by these failures. Two Claude Code child-shutdown behaviours and the `safe-fetch` DNS seam remain explicitly unverified beyond this Windows host.

## 2. Recovered load/timeout flakes (26 records)

These files failed in the chunked run but pass when run individually on an idle machine:

| File | Chunk failures | Individual rerun | Notes |
|---|---|---|---|
| `tests/claude-code-harness.test.ts` | 1 | 8/8 pass | Offline fake CLI harness |
| `tests/custom-provider-restart.test.ts` | 8 | 8/8 pass (195 s) | Child-process restart tests; slow |
| `tests/desktop-payload.test.ts` | 11 | 16/16 pass | Payload assertions; heavy |
| `tests/host-markdown.test.tsx` | 1 | 12/12 pass | Markdown renderer |
| `tests/job-delivery-recovery.test.ts` | 1 | 18/18 pass | Child process / recovery |
| `tests/plugin-highlight-code.test.ts` | 3 | 11/11 pass | Syntax highlighter |
| `tests/claude-code-stream.test.ts` — “a changed model prevents reuse of a held process” | 1 | passes (1.1 s) | Targeted rerun; other 3 tests in this file still fail (see §3) |

**Total recovered:** 25 recorded failures across 6 fully passing files (73 tests total) plus 1 targeted test. Classification: **test-run environment / CPU load**, not application defects. The 128 fail count is therefore a lower bound on “real” failures; the exact per-record disposition is below.

## 3. Remaining failures by root cause (104 records, 37 files)

Counts here sum to the 130 non-passing records together with §2.

| # | Category | Records | Files | Observed error / root cause | Classification | Evidence |
|---|---|---|---|---|---|---|
| 1 | Google Antigravity ACP host tests | 41 | `antigravity-acp`, `antigravity-annotated-question-host`, `antigravity-app-contracts`, `antigravity-host-settlement` | Provider reports `Antigravity (ACP) is unavailable. Enable and set it up in Settings → Providers.`; two tests time out. Tests expect POSIX `agy` script/colon `PATH`; Windows needs `agy.exe`, which is not installed. | Environment/platform (missing POSIX-only CLI fixture) | `all-failures.json`; source `src/agent/antigravity/*` |
| 2 | Windows symlink privilege (`EPERM`) | 26 | 18 files: `community-plugin-catalog`, `core-plugin-build`, `core-plugins` (2), `file-access-settings`, `learner-image-snapshots`, `plugin-api-reference`, `plugin-authoring-bundle` (3), `plugin-host` (3), `plugin-install-local` (2), `plugin-problem-types`, `plugin-question-types`, `plugin-submission-types`, `plugin-task-records` (3), `plugin-types`, `plugin-view-types`, `plugin-document-types`, `plugin-grading-types`, `source-access` | `fs.symlink`/`symlinkSync` fails with `EPERM: operation not permitted, symlink '…' -> '…'`. Host lacks symlink privilege / Developer Mode. `plugin-document-types` and `plugin-grading-types` first timed out at 120 s in the loaded chunk (`null !== 0`), then hit the same symlink creation in the same test body (`fs.symlinkSync`); `source-access` fails at import-time fixture setup. | Environment/platform (Windows symlink privilege) | Exact blocks in `blk*.txt`; individual reruns in `%LOCALAPPDATA%\Temp\opencode\rr-*.out`; test source (`tests/plugin-document-types.test.ts:17`, `tests/source-access.test.ts:34`) |
| 3 | CRLF checkout vs LF assertions | 4 | `code-ligatures.test.tsx`, `themes.test.ts`, `plugin-api-reference.test.ts`, `plugin-authoring-bundle.test.ts` | Working tree has CRLF because `git config core.autocrlf = true`; committed files are LF. Byte checks: `app/globals.css` 1,428 CRLF / 0 LF-only; `docs/plugin-api/contracts-chat.md` 946 CRLF / 0 LF-only. Failures: CSS block `missing :root,\n  .dark`; code-ligature deep-equal `\r\n` vs `\n`; `Regenerate stale reference: contracts-chat.md` (only line endings differ); README link `learnharness-plugins/plugins/coding-questions/README.md: 3` because `markdownProse()` splits on `\n` only and CRLF prevents fence detection, exposing `['square'](3)` from a code block as a Markdown link. | Checkout configuration/platform (test assumes LF checkout) | `rr-code-ligatures.test.out`, `rr-themes.test.out`, `rr-plugin-api-reference.test.out`, `rr-plugin-authoring-bundle.test.out` |
| 4 | Windows POSIX file-mode semantics | 6 | `auth-store`, `batch-stt`, `chatgpt-auth`, `subscription-auth` (2), `claude-code-stream` (1) | `438 !== 384` / `438 !== 448` / comparable: chmod `0o600` / `0o700` is not enforced by NTFS; stat mode reads `0666`/`438` instead of `0600`/`0384`. The `claude-code-stream` failure is “cwd is an empty temp dir” asserting mode 384 (`0o600`) got 438. | Environment/platform (Windows chmod semantics) | `rr-claude-code-stream` targeted output; chunk blocks |
| 5 | Windows path-separator expectations | 3 | `appearance-chrome`, `automatic-updates`, `desktop-platform` | Assertions compare POSIX-style `/` fixture/asset paths against Windows `\` paths returned by path APIs. | Test/platform assumption | `all-failures.json` blocks |
| 6 | Raw Windows path to ESM loader in child commands | 7 | `verify-release` (6), `data-dir-seam` (1) | Child process receives `--import <C:\…>` or `import("C:\…")`; Node rejects: `ERR_UNSUPPORTED_ESM_URL_SCHEME … On Windows, absolute paths must be valid file:// URLs. Received protocol 'c:'`. `verify-release` 44/50 pass, 6 CLI-spawn tests fail. `data-dir-seam` 1/2 fails. | Test/platform (same pattern affects `scripts/smoke-server.mjs`; see `PRODUCTION-VERIFICATION.md`) | `rr-verify-release.test.out`, `rr-data-dir-seam.test.out` |
| 7 | Claude Code CLI fixture assumptions | 2 | `model-catalog` | Test writes a POSIX `claude` script into a temp dir, sets `PATH` and `HOME`. On Windows the lookup expects `claude.exe` and `os.homedir()` uses `USERPROFILE`, not `HOME`; the host's real `C:\Users\dhira\.local\bin\claude.exe` (v2.1.126) is still discovered in “CLI missing” cases → `true !== false`. | Test/platform assumption (Windows lookup semantics) | `rr-model-catalog.test.out`; `src/agent/claude-code/binary.ts` |
| 8 | Cleared environment drops temp vars | 10 | `session-identity` | Test helper `closed()` replaces `process.env` with an object that has no `TEMP`/`TMP`/`SystemRoot`. On Windows `os.tmpdir()` then resolves to `undefined\temp`, so `mkdtempSync('undefined\\temp\\lh-plugin-oneshot-session-XXXXXX')` fails `ENOENT`. POSIX falls back to `/tmp`. | Test/platform assumption (Windows `os.tmpdir()` behaviour) | `rr-session-identity.test.out`; `tests/session-identity.test.ts:63,195` |
| 9 | `safe-fetch` deterministic DNS test seam | 2 | `safe-fetch-connector` | `refusing to connect to a private or local address (research.invalid)` in both tests. A direct probe (`%LOCALAPPDATA%\Temp\opencode\sf-debug.mjs`) showed the injected `buildConnector({ lookup })` yields `socket.remoteAddress === ""` on this Node 25.9.0/Windows path, while the default production connector (`sf-debug2.mjs`) reports `remoteAddress: '127.0.0.1'` and succeeds. | Test-only seam / Node-version platform issue (production connector unaffected in probe) | `sf-debug.mjs`, `sf-debug2.mjs` outputs |
| 10 | Claude Code child-process shutdown/signal tests | 2 | `claude-code-stream` | (a) “a late MCP compatibility error cannot restore a cancelled worker continuation”: stderr did not receive the expected compatibility error during shutdown; (b) “normal completion escalates termination when the child ignores SIGTERM”: took ~298 s, failed `signalCode` `SIGTERM !== SIGKILL`. Both depend on POSIX signal/shutdown semantics that Windows does not reproduce. | Platform/test assumption on Windows; **unresolved Windows-specific cleanup risk** (not verified on Linux CI) | `%LOCALAPPDATA%\Temp\opencode\cc-stream-targeted.out`; test lines ~1610–1652 |
| 11 | Local plugin install command quoting | 1 | `plugin-install-local` | The documented `npm run install:local -- <directory>` test fails on Windows with `ENOENT: … lstat '…\source project\^C:\Users\…\app profile\plugins\test-plugin'` — the spaced absolute path was mangled by npm/cmd quoting. The other two tests in this file are symlink-EPERM entries already counted in row 2. | Windows dev-tooling / npm quoting (test also requires `npm_execpath`) | `rr-plugin-install-local.out` |

### Representative exact errors

```text
session-identity: ENOENT: no such file or directory, mkdtemp 'undefined\temp\lh-plugin-oneshot-session-XXXXXX'

verify-release / data-dir-seam: ERR_UNSUPPORTED_ESM_URL_SCHEME: Only URLs with a scheme in: file, data, and node
are supported by the default ESM loader. On Windows, absolute paths must be valid file:// URLs. Received protocol 'c:'

plugin-document-types / plugin-grading-types / source-access: EPERM: operation not permitted, symlink '…'

plugin-authoring-bundle README: AssertionError: learnharness-plugins/plugins/coding-questions/README.md: 3

themes: AssertionError: missing :root,
  .dark

model-catalog: true !== false (claude-code reported present when fixture removed CLI)

claude-code-stream: actual 'SIGTERM' expected 'SIGKILL'; AssertionError: the authenticated request reached the
compatibility callback during shutdown
```

## 4. Classification against the user's categories

| Required category | Findings |
|---|---|
| Actual application defects | **None confirmed** in the web/standalone runtime by this suite. The production build, standalone server, core routes, plugin host and browser rendering were exercised directly and behaved as designed (see `PRODUCTION-VERIFICATION.md`, `REA-INVESTIGATION.md`). |
| Environment / platform | Antigravity POSIX CLI fixture (41), Windows symlink privilege (26), Windows file-mode assertions (6), Windows path-separator assertions (3), Windows raw-path ESM child spawn (7), Windows homedir/CLI fixture (2), Windows cleared-env `tmpdir` (10), Claude Code POSIX signal/shutdown assertions (2), npm/cmd path quoting (1), checkout CRLF (4), `safe-fetch` Node/Windows seam (2). |
| Configuration | `git core.autocrlf=true` causes the 4 CRLF failures; the npm test script itself is POSIX (`NODE_ENV=test tsx --test …`), so it must be invoked with `NODE_ENV` set on Windows. |
| Test-related | `session-identity` replaces the entire environment without preserving `TEMP`/`TMP`; `model-catalog` assumes POSIX `HOME`/`claude`; `safe-fetch` relies on an injected lookup callback whose socket peer is empty on this Node/Windows combination; `verify-release`/`data-dir-seam`/`smoke-server` pass raw Windows paths to ESM loaders. |

## 5. Unresolved test questions

1. **Claude Code child shutdown on Windows** — 2 failing tests in `claude-code-stream`. Could be purely POSIX test assumptions or a real Windows cleanup/timing issue in `src/agent/claude-code/stream.ts`; not verified on Linux CI. Treat Claude Code streaming/cleanup as partially verified.
2. **`safe-fetch` DNS-rebinding peer check** — production default connector reports `remoteAddress` correctly in a direct probe, but the automated tests for DNS rebinding could not run on this host. Do not claim that test coverage is green; the production guard itself is source-observed and probe-assisted only.
3. **Antigravity ACP integration** — entirely unverified at runtime on Windows (no `agy.exe`); source exists and endpoints report disabled by default.
4. **Full suite on Linux/WSL** — not run. The Windows host cannot demonstrate a green suite; CI should run on Linux (as the repository's bash-oriented scripts expect).
5. **Plugin document/grading SDK type tests** — blocked by symlink privilege after a >120 s build step; the generator itself built types within timeout under idle conditions only up to the symlink step.

## 6. Commands used for triage

```powershell
Set-Location C:\Users\dhira\learnharness
$env:NODE_ENV = 'test'
& 'C:\Program Files\nodejs\node.exe' --import tsx --test --test-reporter=spec tests\<name>.test.ts
```

Full-suite runners (bash chunked): `%LOCALAPPDATA%\Temp\opencode\run-tests.sh` and `run-tests-rest.sh`. The final run logs and per-file rerun outputs (`rr-*.out`) were kept as evidence; no test file was edited.
