# Isolated Seeded Demo Profile

The demo harness copies the approved golden fixtures in `tests/fixtures/golden-data/` into a caller-supplied data directory. It never seeds the repository default `data/` profile implicitly.

## Seed

```powershell
npm run demo:seed -- --data-dir C:\path\to\throwaway-demo-profile
```

Then launch the app against that profile:

```powershell
$env:LH_DATA_DIR = "C:\path\to\throwaway-demo-profile"
$env:LH_AUTH_FILE = "C:\path\to\throwaway-demo-profile\auth.json"
npm run dev
```

The seed writes:

- `chats/`, `graph/`, `jobs/` and `settings.json` from the approved fixtures;
- an empty `auth.json` (`{}`) so no real credential is used;
- a `.openharness-demo-profile` marker used to recognise a seeded profile.

The seeded profile exercises the normal stores and APIs. It does not simulate a live model response.

## Reset

```powershell
npm run demo:seed -- --data-dir C:\path\to\throwaway-demo-profile --replace
```

`--replace` is refused unless the target is empty or already contains the demo marker. The harness also refuses the repository root, its parents, a filesystem root, the home directory, the repository default `data/` directory and the currently active `LH_DATA_DIR`.

## Safety notes

- Use a throwaway directory outside the repository.
- Do not point the harness at a real profile or a profile holding API keys.
- The demo profile is local-only. Public deployment remains blocked by the security and licence gates in `docs/implementation/SECURITY-AND-DISTRIBUTION-PLAN.md`.
- The self-check is `tests/demo-seed-profile.test.ts`.
