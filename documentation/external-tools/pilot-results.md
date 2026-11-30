# Skill pilot results

Date: 2026-11-28. Four pilots, all in the session scratchpad. **Nothing was integrated.** No agent, skill, rule, setting or account configuration was changed, and nothing was committed. Method: the same fixed task, with and without the capability, one run per configuration on Sonnet, scripted checks plus a manual read, in the style used for the factory skills in Phase 3. One run per configuration cannot show small differences, so treat every number below as indicative.

Own fixtures and agent outputs are in [pilots/](pilots/). No third-party skill, data file or binary was copied into the repo.

## Summary
| Pilot | Result | Recommendation |
|---|---|---|
| 1. Impeccable `detect` | Works offline and is deterministic. Found 8 distinct tells on a generic page and 1 on a distinctive one. **Recall is incomplete**, and the binary carries telemetry and service code. | **Adopt as an optional, sandboxed, read-only check**, with conditions. |
| 2. Corey Haines `copywriting` | No unsupported claims in either run. A modest, real quality edge from the skill (more concrete headline, a table of declined claims with the evidence needed). +16% tokens, +67% time. | **Adopt on demand**, main session only. |
| 3. Engineering `debug` | Identical root-cause fix in both runs, and both pass all hidden tests. The skill run also added a regression test. +11% tokens. | **Use on demand.** Already installed. No action. |
| 4. UI/UX Pro Max data | Its own bakery recommendations were the generic tells. The agent rejected nearly all of the data. +36% tokens, +59% time, no better output. | **Do not adopt.** |

## Pilot 1: Impeccable `detect`
**Provenance checks before running anything**
- `impeccable@4.11.1`: Apache-2.0, 7 files (52 KB), no install scripts. A 7 KB JavaScript shim that finds and launches a native binary.
- The binary comes from `@impeccable/cli-darwin-arm64`, pinned to **0.1.31** by the main package. It is 21.5 MB, Apache-2.0, and only **ad-hoc signed** (not Developer ID or notarised). The npm registry shows **no provenance attestation**, and **two maintainers** (`paulbakaus` and `abdulwahabone`).
- **Integrity:** the SHA-256 of the pinned binary equals the digest in the manifest shipped inside the main package (`0d96cf80…6ae6`).
- **My mistake, caught:** I first downloaded the *latest* platform package (0.1.32, published that same day) instead of the pinned one. It did not match the manifest and I discarded it. Always install through the main package so the pin applies.

**What the binary contains (static scan in Python; `strings` is a non-working stub on this Mac)**
- Telemetry and error-reporting code, opted out with `IMPECCABLE_NO_TELEMETRY=1`, `DO_NOT_TRACK`, or `impeccable telemetry off`.
- Endpoints for `api.impeccable.style` and an OpenAI API reference.
- Commands for account `login`, "Pro rules", `health` (saves scan counts to your account), `update`, `install` and a design-world catalogue.
- `detect` itself is the local part. The README says it needs no LLM and no API key.

**How it was run:** macOS `sandbox-exec` with network **denied** (verified: a DNS lookup failed inside it), telemetry disabled, writes allowed only inside the scratchpad, and a throwaway `HOME`. Nothing was written to your real home, and `~/.impeccable` was not created.

**Results**
| Page | Findings | Notes |
|---|---|---|
| Generic page (purple gradient, Inter, gradient text, glass cards, emoji, buzzwords) | 15 items: 13 counted plus 2 advisory, **8 distinct rules** | low contrast with computed ratios (5), gray-on-color (3), gradient text (2), eyebrow chip, overused font, skipped heading, AI colour palette, buzzwords |
| Distinctive page (rhubarb palette, system fonts) | **1** (`side-tab`: a 6 px left border with small radius) | A fair call: it is a recognised style tell in my own fixture. |

- **Missed planted tells:** `outline: none` on the button (an accessibility failure), `transition: all`, emoji used as icons, the glassmorphism blur, fade-up on every section, and an arrow appended to a button. So **recall is incomplete**, and it should not be our only check.
- **Exit code is 2 whenever anything is found**, even one warning, so gating CI on it needs the `ignores` mechanism.
- **JSON output** is a flat list (`antipattern`, `category`, `severity`, `file`, `line`, `snippet`), easy to feed into a QA or review report.
- The same detector found 0 findings on the control design preview in Pilot 4 and 2 minor `cramped-padding` notes on the data-assisted one.

**Recommendation:** adopt only the `detect` command, as an optional read-only check for QA and code review.
Conditions: pin `impeccable@4.11.1` through the lockfile; run with telemetry off; never use `login`, `telemetry`, `health`, `update`, `install`, `taste` or `world`; prefer network-denied execution. Needs your approval and an installation step. The Impeccable *skill* (24 commands, about 3.2k tokens) was not piloted, because its value is subjective and it overlaps `frontend-design`, which is already installed.

## Pilot 2: Corey Haines `copywriting`
Task: write the home page and cake-order page copy for the Rosa's Bakery brief. The skill folder (SKILL.md 15 KB plus 3 references and its own `evals.json`) was checked first: no installer, and no sponsor steering. Its only external reference is an optional hand-off to a third-party design library.

| Measure | With skill | Without |
|---|---|---|
| Tokens / time | 84.9k / 94 s | 72.9k / 56 s |
| AI-tell vocabulary in the actual copy | none | none |
| Unsupported claims in the actual copy | **none** | **none** |
| Facts from the brief used | all 9 | all 9 |
| Placeholders for missing facts | 27 | 39 |
| Table of declined claims with the evidence that would unlock each | **yes (8 claims)** | no (one short assumptions row) |
| Hero headline | "Order your celebration cake online. Pick it up in Headingley or the city centre." (says what, where, what to do) | "Cakes for the days worth celebrating." (a slogan), with a tracked **eyebrow** and a middle-dot meta line |

My first scripted scan reported "invented claims" in both files. Reading the hits showed they were all inside the lists of claims each writer **declined** to make, so those were false positives, not defects.

**Reading:** the skill gives a modest, real improvement in specificity and in traceability of claims. The baseline's eyebrow and middle-dot line are on our own generic-tells list. One run each, so this is a judgement, not a measurement.

**Recommendation:** adopt on demand in the main session (about 3.8k tokens when invoked), for page copy. It fills a real gap, since none of our seven agents writes copy. Do not preload it. The other 52 marketing skills stay out.

## Pilot 3: Engineering `debug`
A seeded bug: `overlaps()` used `<=` on half-open slots. Two callers share it, but the visible failing test covers only one, so a symptom-level fix passes that test and fails 2 hidden ones. Verified in advance: the root-cause fix passes all 8 tests, and a symptom-only fix fails 2.

| Measure | With `engineering:debug` | Without |
|---|---|---|
| Fix | `<=` changed to `<` in `overlaps()` | identical |
| Hidden tests | 9/9 pass (8 plus its own) | 8/8 pass |
| Original tests untouched | yes | yes |
| Regression test for the second caller | **added** | not added |
| Tokens / time | 74.4k / 31.8 s | 66.9k / 29.0 s |

Both found the shared helper and fixed it once, so the trap did not discriminate. The only measurable difference is the regression test. The skill is small (4 KB, about 1k tokens). **Recommendation:** use on demand from the main session. Already installed; no action.

## Pilot 4: UI/UX Pro Max design data (data files only, no scripts)
Both runs followed our `ui-ux-design` skill. Only one could search the data (CSV files, through Grep and Read). Each produced `design-system.md` and a self-contained `preview.html`.

| Measure | With data | Control |
|---|---|---|
| Tokens / time | 116.9k / 171 s | 85.9k / 108 s |
| Detector on the preview | 2 minor (`cramped-padding`) | 0 |
| Fonts | Nunito Sans | Bricolage Grotesque and Figtree |
| Palette | berry #8C1D4A, pistachio, curd | rhubarb #A8203F, blush, custard |
| Contrast claims | verified: all 8 within 0.03 | verified |

What the data actually recommended for a bakery, in the run's own words: a warm brown on cream palette (#92400E on #FEF3C7), Playfair Display SC and Amatic SC fonts, and hover and parallax effects. Those are the exact tells our `generic-tells.md` lists. The agent rejected all three. It kept a hero-first conversion layout, a content checklist, one font, and a corrected error colour (the data's #DC2626 fails on the pistachio panel at 3.97:1). The control run reached an equally distinctive direction without any data, and independently chose the same fonts as our earlier Phase 3 review run.

**Recommendation:** do not adopt. The data pulls toward the defaults we want to avoid, and it cost 36% more tokens without a better result.

## What this means for the agents
Nothing here changes any agent's skill list. Every adopted capability is on demand in the main session, because our subagents' `tools` allowlists exclude the Skill tool and preloading would cost tokens at every start.

## Limits
One run per configuration. Subjective quality (copy, design) judged by one reader. Pilot 3's trap did not discriminate. The Impeccable skill commands, the CLI's non-`detect` features and its Windows and Linux binaries were not tested. The Impeccable binary was verified against the package manifest but not built from source.

## Update 2026-11-28: Claude account changed
The session moved to a different claude.ai account. Findings above that depend on **synced plugins describe the previous account**. Under the current account, `claude plugin list` shows only `swift-lsp`:
- Not loaded: `engineering` (so `engineering:debug` and `documentation` are **not** available), `humanizer`, `design`, `frontend-design`, `ponytail`, `social-media-skills`.
- `skill-creator` is no longer synced. A copy remains in the official marketplace folder, not enabled.
- The proposal to disable `social-media-skills` for this project has nothing to disable here. It applies only if the previous account is used again.
- The factory's own agents, skills and rules are in the repo and are unaffected.

**Lesson:** the factory must not depend on account-synced plugins. Anything it needs has to be in the repo or declared in project settings.
