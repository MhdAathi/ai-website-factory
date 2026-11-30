# Impeccable `detect` (optional, on demand)

A deterministic check for generic AI-looking design (62 rules, no LLM, no API key). It is an **extra** QA and review input, never a substitute: in the pilot it missed `outline: none`, `transition: all`, emoji icons, glass blur and fade-up on every section. See [../pilot-results.md](../pilot-results.md).

## Pins
| Item | Value |
|---|---|
| Package | `impeccable@4.11.1` (Apache-2.0, npm), repo `pbakaus/impeccable` |
| Engine | `@impeccable/cli-darwin-arm64@0.1.31` (the version 4.11.1 pins) |
| Engine binary SHA-256 | `0d96cf802af6c52f3ed0925a409c7f4a1eda6a4c4b8274ff545b1d23e8dd6ae6` |
| Not adopted | 4.12.0 (npm `latest` on 2026-11-29). Needs its own review before the pin moves. |

## Use
```sh
documentation/external-tools/impeccable-detect/run-detect.sh <file-or-dir>...
```
Run from the main session during stage 8 (QA) or stage 9 (review). Output is JSON on stdout (`antipattern`, `category`, `severity`, `file`, `line`, `snippet`). **Exit code 2 means findings**, 0 means none, anything else is a failure. Paste relevant findings into `qa/report.md`. Never gate a release on it.

## What the wrapper enforces
- Fetches only the exact pinned versions with `npm pack --ignore-scripts` into `~/.cache/ai-website-factory/impeccable-4.11.1/`. Nothing goes into the repo, a client project, global npm, or any Claude setting.
- Refuses to run unless the binary's SHA-256 equals the value above **and** the package's own manifest agrees. On a mismatch it deletes the cache and stops.
- Runs under macOS `sandbox-exec` with network denied, all writes denied except a throwaway temp folder, and `~/.ssh`, `~/.aws`, `~/.gnupg`, `~/.claude` unreadable.
- Environment cleared to `PATH`, a throwaway `HOME`, `TMPDIR`, `IMPECCABLE_NO_TELEMETRY=1`, `DO_NOT_TRACK=1`.
- Only ever runs `detect --json <paths>`. Arguments starting with `-` are rejected, and so is any path that does not exist (so `login` is not accepted as a command). Never run `login`, `telemetry`, `health`, `update`, `install`, `taste` or `world` by hand.

## Known limits
macOS Apple Silicon only. Provenance is limited: the binary is ad-hoc signed, the npm package has no provenance attestation, and it has two maintainers. The hash proves the file is the one reviewed, not that the upstream is trustworthy. It has not been built from source.

## Removal
```sh
rm -rf ~/.cache/ai-website-factory/impeccable-4.11.1
```
To remove it from the factory entirely, also delete this folder and the Impeccable line in `CLAUDE.md`. No other file depends on it.
