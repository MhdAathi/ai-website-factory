# Stage 3 tool register (master)

Updated 2026-11-29. Rule: one tool at a time, project-scoped where possible, nothing installed without approval, everything reversible and documented. **Installed so far: the two approved skill-pilot adoptions below. No MCP server, global package, or Claude setting has been added.**

| # | Tool | Status | Notes |
|---|---|---|---|
| 1 | **Serena** | **Pilot complete (2026-11-29). Verdict: keep optional, do not integrate.** v2.1.0 installed only in the scratchpad pilot (wheel `cc6ae542…5d87`, arm64 Python 3.13.18, one approved source-build exception `proxy-tools` wheel `5964cf61…41c7`, language server `typescript@5.9.3` + `typescript-language-server@5.1.3` from npm with integrity verified, `--ignore-scripts`, cache in the pilot). `tools` interface and telemetry-off verified. Tests on the disposable project: all symbol, reference, definition and file-relationship results correct (6 of 6 cross-file references), source files unchanged. | On a 1.9 KB project its replies (about 1.1k tokens) exceeded the code itself; fixed overhead about 8k tokens per session. See [serena-pilot-results.md](serena-pilot-results.md). Official TypeScript LSP comparison not run (needs a global npm install you have not approved). Pilot folder kept until you review it; removal is `rm -rf` of that folder. |
| 2 | Graphify | Not researched | Repo `Graphify-Labs/graphify` (Apache-2.0); PyPI `graphifyy` unverified. Overlaps Serena and Claude's LSP. |
| 3 | Ponytail | **Already active at account level** (synced plugin, SessionStart hook) | Not factory-scoped. Needs a decision, since it changes output style in every session. |
| 4 | Unslop | Not researched | Repo unverified |
| 5 | Headroom | Not researched | Repo unverified |
| 6 | Elephant-Goldfish | Not researched | Repo unverified |
| 7 | Agent Reach | Not researched | Repo unverified |
| 8 | Claude Code Setup | Not researched | A `claude-code-setup` plugin exists in the local official marketplace. Not inspected. |
| 9 | OmniRoute | Not researched | Repo unverified. A routing tool may involve API keys and third-party traffic. |
| 10 | Claude-Mem | Not researched | Repo unverified. Memory tools persist data, so it needs a privacy review. |
| 11 | Task Observer | Not researched | Repo unverified |
| 12 | Floorplan | Not researched | Repo unverified |
| 13 | Replica Skill | Not researched | Repo unverified |

## Adopted from the skill pilots (approved 2026-11-29)
| Tool | Official repository | Version / pin | Status | Config location | Agents benefiting | Verification | Security review | Token impact | Removal |
|---|---|---|---|---|---|---|---|---|---|
| **Copywriting** (Corey Haines) | `coreyhaines31/marketingskills`, `skills/copywriting`, MIT | skill v2.3.6, commit `7944be5ee2fa008f17c0aa9e7ee948491238f206` | Installed as an unmodified repo skill | `.claude/skills/copywriting/` (SKILL.md, 3 references, LICENSE) | None. Main session on demand; not preloaded; subagents have no Skill tool | All 4 files byte-identical to the pilot copy (SHA-256 compared); factory validator passes | No scripts, installer or network calls. Mentions an optional third-party design library and one MIT attribution; no sponsor steering | About 150 tokens in the skill listing; about 3.8k only when invoked | `rm -rf .claude/skills/copywriting` and delete the `/copywriting` mention in `CLAUDE.md` |
| **Impeccable `detect`** | `pbakaus/impeccable`, npm `impeccable`, Apache-2.0 | `impeccable@4.11.1`, engine `@impeccable/cli-darwin-arm64@0.1.31`, binary SHA-256 `0d96cf80…6ae6`. **Not 4.12.0** | Installed on demand into a cache outside the repo | Wrapper: `documentation/external-tools/impeccable-detect/run-detect.sh`; binary: `~/.cache/ai-website-factory/impeccable-4.11.1/` | None. Main session, stage 8 extra check | Wrapper reproduces the pilot exactly: 15 findings (8 rules) on the generic fixture, 1 (`side-tab`) on the distinctive one | Hash-verified, network denied, writes denied, secrets folders unreadable, telemetry off, `detect` only. Binary has telemetry and account code that is never used. Ad-hoc signed, no npm provenance | Zero in sessions (only the one `CLAUDE.md` line, about 80 tokens) | `rm -rf ~/.cache/ai-website-factory/impeccable-4.11.1`; to drop it fully, also delete `documentation/external-tools/impeccable-detect/` and its `CLAUDE.md` mention |

Rejected after piloting: UI/UX Pro Max data. Skipped for now: Engineering `debug` (not available on this account). See [pilot-results.md](pilot-results.md).

## Related prerequisites found
| Item | State |
|---|---|
| Node / npm | v22.18.0 / 10.9.3. The verified Node 22.23.5 installer needs your `sudo`. Not needed for Serena. |
| `uv` | **Not installed.** Needed for Serena and Graphify. |
| Supabase CLI, Docker | Not installed (deferred). |
| `claude` CLI | Global v2.1.3 is old. The VS Code extension has a newer binary (2.1.325). Prefer a hand-written `.mcp.json` over `claude mcp add`. |
| Official TypeScript LSP plugin | Available in the local official marketplace; not enabled. |

## Per-tool report template (to complete after each installation)
Tool · official repository · version · installation status · configuration location · agents benefiting · verification · security review · token impact · removal instructions.
