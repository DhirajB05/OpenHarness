# LearnHarness Import Provenance and Manifest

**Recorded:** 2026-12-20
**Phase:** 4 — foundation integration and baseline verification
**Status:** Import complete; Phase 4 checkpoint pending user review

## Upstream source

| Item | Value |
|---|---|
| Project | LearnHarness |
| Repository | `https://github.com/amosblomqvist/learnharness.git` |
| Version | `v0.9.2` |
| Imported commit | `36068401b2eea463b955e7783ef20a6bb19dea66` |
| Commit subject | Keep page scrollbars away when the right panel is hidden at fractional zoom (#1619) |
| Licence | `AGPL-3.0-only` (`LICENSE` preserved verbatim) |
| History | Full upstream history fetched (1,497 commits) and merged into OpenHarness |

## Integration method

1. Created branch `phase-4-integration` from the existing OpenHarness `main` baseline (`ded14a32`).
2. Committed the approved Phase 2/3 planning documents and corrected UI-approval records (`e75f6f58`).
3. Added the LearnHarness GitHub remote and fetched full history.
4. Merged the unrelated histories with `-X ours`, keeping OpenHarness content for exact path collisions.
5. Recorded the result as merge commit `e4186f23` with parents `e75f6f58` and `36068401`.
6. Relocated only the colliding upstream root files and upstream-only GitHub issue templates; runtime, tests, scripts, plugins, examples, Electron source, `public/`, config and licence files were imported in place.

The original read-only clone at `C:\Users\dhira\learnharness` was not modified.

## Preserved OpenHarness files

OpenHarness root `README.md`, `AGENTS.md`, `DESIGN-SYSTEM.md`, `PRODUCT-ASSUMPTIONS.md`, `PACK-MANIFEST.md`, `assets/`, `design/`, `docs/design/`, `docs/implementation/`, `docs/milestone/`, `docs/product/`, `docs/quality/`, `docs/rea/`, `docs/tooling/`, `docs/workflow/` and `docs/00-START-HERE.md` were preserved.

The only exact file-path collisions between the two histories were root `README.md` and root `AGENTS.md`; both kept the OpenHarness versions. The upstream originals are preserved as:

- `docs/learnharness/UPSTREAM-README.md`
- `docs/learnharness/AGENTS.md`

## Documentation layout

- Upstream documentation remains at its original `docs/` paths (65 files) because imported scripts and tests read paths such as `docs/plugin-authoring.md` and `docs/plugin-api/`.
- Upstream GitHub issue templates are archived under `docs/learnharness/upstream-github/ISSUE_TEMPLATE/` so they are not presented as OpenHarness support channels.
- `.github/workflows/ci.yml` remains active because it is the applicable quality gate. A tracked-credential check was added; no other CI behaviour was changed.
- Upstream `release.yml`, `notify-website.yml` and `discord-progress.yml` were kept at their original `.github/workflows/` paths because imported tests validate their wiring. `notify-website.yml` and `discord-progress.yml` are guarded to the upstream `amosblomqvist/learnharness` repository and require upstream secrets; `release.yml` runs only on tag pushes or manual dispatch. None is configured or was run for OpenHarness.

## Imported file summary

The merge tracks 1,798 files. Top-level imported areas include:

| Area | Contents |
|---|---|
| `app/`, `components/`, `lib/`, `src/` | Next.js App Router routes, UI, stores, agent, provider and server code |
| `plugins/`, `examples/`, `core-plugins.json` | Five staged core plugin sources and plugin examples |
| `tests/` | Regression suite and golden fixtures |
| `scripts/` | Build, packaging, smoke and verification tooling |
| `electron/`, `build/`, `electron-builder.yml` | Desktop shell source, preserved but not packaged for the web-first MVP |
| `public/`, `skills/` | Static assets and plugin-authoring skill material |
| Config and licence files | `package.json`, lockfile, TypeScript/ESLint/PostCSS/Next config, `LICENSE`, `SECURITY.md`, `CONTRIBUTING.md` |

Generated or installed directories (`node_modules/`, `core-plugins/`, `dist/`, `.next/`, plugin build output) are ignored and are not part of the imported source record.

## OpenHarness modifications after import

| Change | Purpose |
|---|---|
| `package.json`: added `demo:seed` script | Runs the isolated demo-profile harness |
| `scripts/seed-demo-profile.mjs` | Copies approved golden fixtures into a caller-supplied isolated `LH_DATA_DIR`; refuses unsafe or accidental overwrites |
| `tests/demo-seed-profile.test.ts` | Safety and reset tests for the seed harness |
| `SECURITY.md`, `CONTRIBUTING.md` | Provenance notes clarifying that upstream contacts/links are not OpenHarness channels |
| `.github/workflows/ci.yml` | Added tracked-credential-file guard |
| Upstream GitHub issue templates archived under `docs/learnharness/upstream-github/ISSUE_TEMPLATE/` | Keep upstream repository configuration out of OpenHarness support channels |

No imported runtime source file was behaviourally rewritten in Phase 4. No dependency was added or upgraded.

## Licence and attribution

- `LICENSE` is the upstream GNU AGPL v3 text, preserved unchanged.
- `package.json` retains `"license": "AGPL-3.0-only"` and the upstream homepage; package name/version remain upstream identity for now and rebranding is deferred to a later approved phase.
- Plugin and third-party notices imported with the source are retained, including `plugins/*/LICENSE`, `plugins/*/THIRD-PARTY.md`, `plugins/flashcards/FSRS-LICENSE.txt`, `plugins/rich-code-blocks/licenses/`, `docs/licenses/onnxruntime*.txt`, `docs/licenses/sherpa-onnx.txt`, `src/agent/image-processing/LICENSE` and `skills/learnharness/LICENSE`.
- OpenHarness is a modified/derived work. No relicense decision has been made. Legal review remains required before public distribution or network deployment; see `docs/implementation/SECURITY-AND-DISTRIBUTION-PLAN.md`.
