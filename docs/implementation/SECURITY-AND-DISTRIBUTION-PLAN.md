# OpenHarness — Security and Distribution Plan

**Status:** Phase 3 planning deliverable — **awaiting user approval**. Planning only; no source, dependencies, configuration or deployment has been changed.
**Date:** 2026-12-20
**Evidence basis:** Phase 2 audit (`docs/rea/PRODUCTION-VERIFICATION.md`, `REA-INVESTIGATION.md`, `TEST-VERIFICATION.md`, `KNOWN-LIMITATIONS.md`), LearnHarness architecture docs, inspected source paths. This is an engineering action plan, **not legal advice**.

> The audit's unresolved issues remain unresolved: no application authentication, trusted unsandboxed plugins, pattern-based file guard, plain local credential files, incomplete safe-fetch test coverage, AGPL-3.0-only obligations and Windows smoke/tooling gaps. Nothing in this plan should be reported as fixed until implemented and verified.

## 1. Current security posture (verified/observed)

| Area | What exists today | What does **not** exist / remains open |
|---|---|---|
| Access control | Same-origin/capability guard (`proxy.ts`, `src/server/desktop-access.ts`), optional desktop secret header; verified 403 without headers and 200 with same-origin capability header on subscriptions | **No user login, accounts, roles, tenancy or per-user isolation.** The origin guard is not authentication |
| Data isolation | Local `LH_DATA_DIR` plain JSON/JSONL stores; separate auth file `LH_AUTH_FILE`; standalone payload verified to exclude `data/` and auth/secrets (170 files, 9 payload roots) | Single server owner per profile; multiple users/processes share no enforced boundary; no encryption at rest |
| Credential storage | BYOK keys in local auth file; env overrides; subscriptions bridge in web mode; Electron main stores desktop subscription credentials; ChatGPT dialog warns credentials are stored locally unencrypted | No OS keychain/vault/KMS integration verified for web; no multi-user secret isolation; tokens/keys protection depends on host filesystem permissions (NTFS file-mode assertions fail on Windows) |
| Plugins | Plugin API v1; 5 core plugins disabled by default; community plugins restricted by default; manifest/asset allowlist; backend assets refused over HTTP; smoke-verified activation/disable | **Trusted, unsandboxed code**; plugins run with host privileges; no capability permissions or sandbox; community catalog restricted is not a sandbox |
| Code execution | `coding-questions` plugin can auto-run local tests when enabled | **No sandbox**; runs local code with the user's permissions; not exercised end-to-end in audit |
| File access | Agent read/ls/find/grep/fs tools with pattern-based sensitive-path guard; local-path attachments/paste; notes import upload caps (25 MiB, 3 in flight, listed text/PDF formats, no OCR) | Pattern guard is not a kernel/container boundary; symlink/canonical path bypass analysis not evidenced; browser upload parity absent; no per-user file jail verified |
| Outbound fetch | `safe-fetch` private/local-address guard; dedicated production connector probe reported `127.0.0.1` correctly | 2 DNS-rebinding security tests fail on the injected Node 25/Windows test seam; no independent penetration test |
| Deployment | Next standalone Node server on `127.0.0.1` verified cleanly; production build excludes non-runtime data | No TLS/reverse-proxy/header hardening, rate limiting, account isolation, monitoring/incident response or public hosting configuration exists in this plan's evidence |
| License/distribution | LearnHarness `v0.9.2` at commit `36068401`, **AGPL-3.0-only**; package `license` field inspected | No legal review decision; no public distribution/source-offer approach approved |

## 2. Risk register and deployment blockers

| Risk | Severity | Local dev MVP (loopback, seeded data, no real keys) | Public deployment blocker? |
|---|---|---|---|
| No app authentication / multi-user isolation | Critical for public; high for any shared host | **Not a blocker** if strictly loopback, single operator, no real/private data | **Yes — hard blocker** |
| Unsandboxed plugins / local code execution | Critical if untrusted content enabled; medium if defaults kept | **Not a blocker** if all plugins stay disabled/restricted and no untrusted plugins are installed (document limitation; do not demo coding execution) | **Yes** before offering community/untrusted plugins or code execution; otherwise remove capability from hosted exposure |
| File-tool access not confined to workspace | High | **Not a blocker** if demo uses fixtures and agents are not run against host files; guard must remain | **Yes** for hosted/multi-user use; user-controlled paths and server files need confinement |
| Plain local credential storage / no encryption at rest | High for real keys; critical for multi-user hosted | **Not a blocker** if no real keys/tokens are used in demo/CI and auth file is isolated | **Yes** before storing real user credentials on a shared/public server |
| AGPL-3.0-only compliance | High / legal | Distribution and network-use obligations still apply; preserve licence/provenance from Phase 4; obtain legal advice before public release/network deployment | **Yes — legal sign-off before public distribution/deployment** |
| Missing production hardening (TLS, headers, limits, monitoring) | High if exposed | **Not a blocker** on loopback; do not claim production-ready | **Yes** |
| Subscription/provider terms and OAuth redirect handling | Medium/high for claims; verification gap | **Not a blocker** if not advertised as working and no login attempted | **Yes** before advertising subscription access; verify terms/contracts and real flows |
| Known test/tooling failures (safe-fetch seam, Claude Code Windows shutdown, smoke script) | Medium/high uncertainty | Must remain documented; do not call security tests green | **Yes** — resolve or prove non-applicable on Linux CI before public security sign-off |
| Demo/seed data leaking into real profile or repo | Medium | **Preventable** via isolated `LH_DATA_DIR`, no secrets, reset script | **Yes if unresolved** — hosted demo must not ship fixtures/secrets |

**Local MVP verdict:** the current single-user loopback architecture can support a local development milestone demo **only if** the demo profile uses seeded data, real keys/accounts are absent, plugins stay at safe defaults (disabled/restricted), the server binds loopback, and limitations are stated plainly. **Public deployment is blocked** until authentication/tenancy, sandboxing/execution isolation, file confinement, credential protection, licence sign-off and deployment hardening are delivered and independently verified.

## 3. Action plans

### 3.1 Authentication and multi-user isolation

**Local MVP / Phase 4–6**
- Bind to `127.0.0.1` only; document no port-forwarding/public tunnelling for the milestone; keep same-origin/capability guard intact and regression-tested.
- Use one operator and an isolated seeded `LH_DATA_DIR`; never use personal data, real keys or real subscription tokens in the demo.
- Language rule: never label the origin/capability guard "login", "authentication", "user accounts" or "multi-user secure".
- Keep all state-changing routes method/origin checked; no new unguarded endpoints.

**Before public deployment (new architecture extension, separately approved)**
1. Choose identity/session mechanism (e.g., OIDC/passwordless or vetted auth provider) and add server-side session issuance, rotation, revocation, secure HttpOnly cookies and CSRF protection. Subscription OAuth remains a provider connection, separate from app login.
2. Introduce per-user ownership on every data class: chats, side chats, jobs/activity, graph ledgers, settings, prompts, API keys, plugins/data, uploads, STT, exports. Enforce server-side authorization on every `/api/*` route, SSE/event stream, asset and plugin call — not UI hiding.
3. Partition `LH_DATA_DIR`/`LH_AUTH_FILE` per user (or equivalent tenancy boundary); prevent path traversal between profiles; ensure background workers/jobs carry owner identity and cannot be read/aborted by another user.
4. Add account lifecycle: profile, sign-out everywhere, data export/deletion, retention policy, admin support with audit trail, abuse/rate controls.
5. Threat-model and test cross-user access (IDOR/BOLA), session fixation, CSRF/cross-site, SSE leakage, replay/reattach, plugin routes and file paths. Security review/pen-test before public launch.
6. Make the hosted deployment model explicit: a single-tenant process per customer/organisation is simpler and preserves local-first files; a shared multi-user server requires stronger isolation. Do not mix local plaintext files with untrusted tenants.

**Acceptance:** unauthenticated requests are rejected on all user-data routes; user A cannot read, stream, abort or mutate user B's data or credentials; auth secrets never reach client bundles/logs; security tests green on Linux CI.

### 3.2 Plugin execution and code sandboxing

**Local MVP**
- Keep all five core plugins **disabled by default**; keep `communityEnabled:false`/restricted mode on; do not install untrusted plugins for the demo.
- Do not enable or demonstrate `coding-questions` local execution in the milestone demo; label plugins as trusted extensions, not sandboxed.
- Preserve manifest validation, asset allowlist/private-file refusal, bridge input validation and cooperative disable behaviour verified in Phase 2.
- Keep `ui-showcase` unstaged as a development reference.

**Before exposing untrusted/community plugins or code execution**
1. Define a plugin permission/capability model in the manifest (filesystem roots, network domains, subprocess, secrets, UI surfaces, background workers) and consent UI; default deny.
2. Move untrusted plugin backend/bridge execution out of the main server process into a sandboxed worker/process/container with no ambient auth tokens/data-dir access, an explicit IPC API, resource limits (CPU/memory/wall-time/disk), network egress restrictions and per-plugin storage.
3. Run code execution (`coding-questions` and any future tool) in a disposable, network-isolated sandbox/container/VM with read-only runtime, no host/secrets mounts, strict resource/time limits and output quotas. Do not use the host user's Node process.
4. Add plugin provenance: reviewed/signed catalog entries or explicit user-side "developer mode" trust warning; verify update signatures/checksums and prevent silent self-update privilege escalation.
5. Security-test escape attempts: path traversal, symlink escape, env/secret access, process spawn, network egress, bridge origin, resource exhaustion; independent review before opening community hosting.

**Acceptance:** disabling the sandbox fails closed; a malicious test plugin cannot read auth/data files, other plugins' data, environment secrets or the network except declared permissions; code submissions cannot affect the host.

### 3.3 File and sensitive-path access

**Local MVP**
- Keep the sensitive-path guard and safe-fetch validation in place; do not weaken or bypass for demo convenience.
- Demonstrate with seeded fixtures; do not run file-reading agent tools over the user's home directory or secrets.
- State accurately in UX/docs that browser attachments are path/paste based rather than general uploads; keep notes-import size/type/in-flight caps if surfaced.
- Isolate the demo data/auth directory and exclude it, `.env`, keys and profiles from git/build payloads.

**Before public deployment**
1. Replace/augment the pattern-based guard with root confinement: each session/user gets an explicit allowed root (sandbox workspace or user-approved paths), with `realpath`/junction/symlink resolution and case-insensitive checks for the host platform. Reject traversal and reparse-point escapes.
2. Deny credential/config locations, plugin data/auth, other users' directories, repo `.git`, server internals and environment files by structured policy — not only filename patterns.
3. Require explicit, scoped consent for reading user-selected local paths in desktop/local mode; server-side hosted mode must not expose arbitrary host paths.
4. Harden uploads/imports: extension+content validation, size limits, archive/zip-bomb protection, temp-file ownership and cleanup, malware scanning if untrusted files are accepted, isolated parsing where feasible, and no OCR claim (not present).
5. Add audit logs of file tools/imports with redacted paths where appropriate; test traversal, symlink, case tricks and large-input cases. Resolve safe-fetch test seam on Linux CI and verify DNS-rebinding protection.

**Acceptance:** an agent/plugin cannot read outside its granted roots or access auth/credential/other-user paths; uploads cannot exhaust/escape the host; safe-fetch private-address tests pass on Linux CI.

### 3.4 Provider credential handling

**Local MVP**
- No real provider API keys, OAuth tokens, cookies or CLI credentials in the demo profile, repo, screenshots, logs or CI. Use empty/throwaway auth files and `LH_IGNORE_ENV_KEYS=1` for verification profiles.
- Preserve separate auth-file handling, key-presence redaction (only status goes to UI), env-override rules and the existing "stored locally unencrypted" warning.
- Keep subscription sign-in out of the demo/unless explicitly approved with real test accounts; never simulate successful connection.
- Check exported Markdown, activity/error messages, server logs and built payloads for secret leakage; add secret scanning in CI.

**Before hosted/public use**
- Do not store user API keys in plaintext shared-server files. Design a per-user encrypted secret vault (KMS/master key outside repo; envelope encryption; rotation/revocation; minimal decrypt scope) or avoid server-side key storage in v1 by limiting to local/desktop BYOK and clearly unavailable hosted routes.
- For desktop, integrate OS keychain/credential vault for subscription tokens and BYOK; for web subscriptions, use server-owned encrypted storage with strict ownership and redirect/state/PKCE validation.
- Redact Authorization headers/tokens from logs, crash reports and error responses; segregate test/prod credentials; document retention and user-initiated deletion. Review provider terms before presenting any subscription-linked access as supported.

**Acceptance:** no plaintext user secrets in repo/builds/logs/exports; user A cannot decrypt/use user B's credentials; revocation takes effect; OAuth state/PKCE validated.

### 3.5 AGPL-3.0-only licensing review

**Facts:** LearnHarness is licensed AGPL-3.0-only. OpenHarness is a modified/derived work if it reuses that code. This section is an engineering compliance checklist, not a legal opinion.

**Immediate hygiene (before/with Phase 4 import — required regardless of public hosting)**
1. Preserve LearnHarness's `LICENSE`, copyright and attribution notices untouched; keep the upstream commit hash/provenance in `docs/`; clearly mark OpenHarness modifications.
2. Do not relicense the combined work or add restrictions contradicting AGPL. Confirm compatibility of any new dependencies/assets/fonts/plugins and preserve their notices.
3. Keep the OpenHarness source repository (including the corresponding source for the distributed app version) available to recipients; if any network deployment is reachable by others, plan the AGPL §13 source-offer link/notice for users.
4. Add a licence/third-party notices file and a machine-readable dependency inventory if tooling permits; do not remove LearnHarness notices from copied files.
5. Ask a qualified adviser/student institution before public deployment, hosted demo, competition distribution or app-store/Electron release. If the institution/competition requires permissive licensing, resolve that before copying, not after.

**Before public distribution/network deployment**
- Written legal/licence review confirming obligations for source offer, modifications, network users, installer/desktop distribution, plugin compatibility and third-party assets/fonts.
- Add visible Source/Licence link on the public landing/footer and repository README; provide exact version source access.
- Do not claim "MIT", "open source" without qualification (AGPL is open source, but state copyleft obligations accurately), or misrepresent OpenHarness as unaffiliated if using LearnHarness marks.

**Acceptance:** legal sign-off recorded; LICENSE/NOTICE/source location verified in the release artifact and public UI; no unresolved third-party asset/font licence.

### 3.6 Production deployment security

**Local dev MVP**
- Keep server bound to loopback, use isolated demo profile, disable telemetry, keep `LH_IGNORE_ENV_KEYS` only for verification profiles, and never expose Electron/desktop secret in web mode.
- Confirm standalone payload still excludes `data/`, auth files, `.env`, source maps/secrets; retain same-origin checks.
- Do not describe the milestone as production-ready or internet-safe.

**Phase 2 host-independent tooling fixes (if approved as implementation tasks)**
- Make `scripts/smoke-server.mjs` and verification scripts use `pathToFileURL` for ESM `--import` on Windows; add cross-platform test invocation where approved. Re-run full official smoke on Linux/WSL and Windows.
- Resolve/document `safe-fetch` DNS test seam and Claude Code Windows shutdown tests on Linux CI; no claims until green.

**Before any public deployment — required hardening checklist**
1. **Topology:** single-tenant Node standalone process behind a TLS-terminating reverse proxy on a hardened host/container; no direct port exposure; persistent encrypted disk volume; documented backup/restore; isolate jobs/plugin host; do not deploy to static-only/serverless hosting that breaks filesystem/worker assumptions.
2. **Transport/headers:** HTTPS only, HSTS, strong CSP (careful with inline styles/fonts/plugins), `X-Content-Type-Options`, frame restrictions, Referrer-Policy, Permissions-Policy, correct CORS/origin allowlist. SameSite/secure cookies if auth added.
3. **Request controls:** authentication rate limits, global and per-user/body/stream duration limits, upload quotas, request size limits, timeout/cancel handling, concurrency caps for jobs/child workers/browser helpers, SSRF protection (validate safe-fetch on Linux CI).
4. **Runtime isolation:** unprivileged container/process, read-only code/image, writable only data/temp volumes, no Docker socket/desktop helper secrets, dropped capabilities, seccomp/AppArmor where available, egress allowlist, separate OS user for execution jobs/code plugin.
5. **Secrets/ops:** secrets from a vault/env of deployment system, not files in repo; least privilege; log redaction; structured audit/error logging without chains of thought/secrets; monitoring/alerts; incident rollback plan; dependency/vulnerability scanning and SBOM/licence scan; pin lockfile; patch cadence.
6. **Feature exposure:** disable/unexpose community plugins and code execution until sandboxed; consider disabling CLI/Antigravity/custom providers unless explicitly supported on the host; remove demo seed banner/data or label clearly; disable debug/test endpoints.
7. **Privacy/data:** publish privacy notice, retention/delete/export process, user data ownership, no telemetry without disclosure/consent; handle model-provider data flows/subprocessors accurately.
8. **Pre-launch verification:** Linux full test suite (or documented risk acceptance), official smoke/browser checks, dependency scan, independent penetration test/security review, load test, backup restore test, licence sign-off.

**Acceptance:** all public blockers in §2 closed with evidence; security sign-off recorded in `DECISION-LOG.md`; no unresolved critical/high finding.

## 4. Staged distribution gates

| Stage | Required security/distribution work | Current status |
|---|---|---|
| **Phase 4 import** | Preserve AGPL LICENSE/NOTICE/provenance; record upstream commit; import manifest; no secrets/demo data in repo; CI secret scan | **Done (2026-12-20)** — see `docs/implementation/LEARNHARNESS-IMPORT-PROVENANCE.md` and `docs/implementation/PHASE-4-EVIDENCE.md`; legal review still open |
| **Local milestone MVP (loopback)** | Seeded isolated demo; no real keys/accounts; loopback bind; plugins disabled/restricted; guard regression checks; known limitations visible; licence notices present | Planned |
| **Private/class demo** | Same as local; if deployed on LAN/shared machine, add at minimum access control or keep single-operator VPN/tunnel-free; still not public | Decision needed |
| **Public hosted demo** | Close **all** §2 blockers: auth/tenancy, sandboxing, file confinement, credential vault, AGPL sign-off, production hardening, Linux green security tests, pen-test | Blocked |
| **Public product release** | Above + privacy/terms, support/incident process, provider terms/real-account verification, accessibility/performance QA, release SBOM | Blocked |

## 5. Decisions and owners needed

1. **Is the milestone demo local-only or publicly hosted?** Public hosting changes P0 scope immediately; recommend local-only for the milestone.
2. **Licence posture/distribution:** confirm public repo and AGPL compliance early; identify who obtains legal review before public deployment.
3. **Plugin policy:** confirm core plugins remain disabled by default and code execution is not demonstrated in the MVP; approve sandbox work only as a separate post-MVP security project (or earlier if public hosting is required).
4. **Credential policy:** confirm no real keys/accounts are used in the milestone demo; choose desktop keychain vs hosted vault when that work begins.
5. **Security owner:** name the student/team owner for secret hygiene, CI verification and deployment hardening; agents can implement and verify but cannot provide legal sign-off.

**Gate:** no security feature, licence change, dependency install or deployment is authorised by this plan. It is an action plan for approval as part of Phase 3.
