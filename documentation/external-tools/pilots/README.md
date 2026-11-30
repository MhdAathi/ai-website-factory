# Pilot files

Index for [../pilot-results.md](../pilot-results.md). These are **our own** fixtures and the agents' outputs. Third-party skills, data files and binaries used in the pilots are not stored here.

| Folder | Contents | Used for |
|---|---|---|
| `impeccable-detect/fixtures/` | `slop.html` (deliberately generic), `good.html` (distinctive) | Pilot 1 |
| `impeccable-detect/out-*.json` | Detector JSON for both fixtures | Pilot 1 |
| `debug-fixture/base/` | The buggy project (`overlaps()` uses `<=`). Run with `npm test`. Needs no install; Node 22.18 or newer runs the TypeScript directly. | Pilot 3 |
| `debug-fixture/hidden/hidden.test.ts` | Tests the agents never saw; copy into `src/` to grade | Pilot 3 |
| `outputs/copywriting-*` | Copy written with and without the `copywriting` skill | Pilot 2 |
| `outputs/design-*` | Design system and HTML preview, with and without the UI/UX Pro Max data | Pilot 4 |
| `outputs/debug-reports/` | The two debug reports and the regression test the skill run added | Pilot 3 |

## Reproducing Pilot 1 (what was done)
1. `npm pack impeccable@4.11.1` and `npm pack @impeccable/cli-darwin-arm64@0.1.31` (the pinned engine) with `--ignore-scripts`. Extract both.
2. Compare `shasum -a 256 bin/impeccable` with the 0.1.31 line in `skill/scripts/engine-checksums.txt`.
3. Run under `sandbox-exec` with `(deny network*)`, `IMPECCABLE_NO_TELEMETRY=1`, `DO_NOT_TRACK=1`, and a throwaway `HOME`: `impeccable detect --json <file>`.

## Where the raw runs are
The full pilot workspaces (downloaded skill, CSV data, npm tarballs, extracted binary, sandbox home) are in the session scratchpad, which the system may clear. Nothing in them is needed to read the results.
