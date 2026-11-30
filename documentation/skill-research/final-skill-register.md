# Final skill register and agent mapping

Date: 2026-11-28. **Nothing in this file is applied.** It records what exists, what is proposed, and what was rejected. Agent and skill files stay unchanged until you approve.

## 1. Factory skills (in the repo, installed, validated)
| Skill | SKILL.md | ≈ tokens on load (measured bytes ÷ 4) | Preloaded by | Evidence of value |
|---|---|---|---|---|
| client-discovery | 61 lines | 1.2k | project-manager | A/B: 100% vs 37% |
| website-planning | 73 | 1.2k | project-manager | none yet |
| ui-ux-design | 64 | 1.1k | ui-ux-designer, frontend-developer | qualitative review |
| nextjs-development | 62 | 1.2k | frontend-developer, code-reviewer | none yet |
| backend-development | 54 | 1.3k | backend-developer | A/B: no difference on 3 cases |
| responsive-testing | 61 | 1.1k | qa-engineer | none yet |
| seo-optimization | 55 | 1.1k | seo-specialist | A/B: 100% vs 73% |
| deployment | 63 | 1.1k | **none** (`disable-model-invocation: true`, `/deployment`) | none yet |

## 2. Current agent-to-skill mapping (applied)
| Agent | Model | Preloaded skills |
|---|---|---|
| project-manager | sonnet | client-discovery, website-planning |
| ui-ux-designer | sonnet | ui-ux-design |
| frontend-developer | sonnet | ui-ux-design, nextjs-development |
| backend-developer | sonnet | backend-development |
| qa-engineer | haiku | responsive-testing |
| code-reviewer | sonnet | nextjs-development (backend checklist by file pointer) |
| seo-specialist | haiku | seo-optimization |
| Main session | — | `/deployment` (user-triggered); account-level skills on demand |

## 3. Proposed additions (not applied)
Nothing is proposed for preloading. Preloaded skills are injected into an agent's context at every start, and none of the candidates has shown measurable value yet.

| Capability | Source | Where | How it is loaded | Cost | Status |
|---|---|---|---|---|---|
| Debugging | `engineering:debug` (installed) | Main session | on demand | about 1k tokens when invoked | **Pilot done: same fix, plus a regression test.** Use on demand; no action. |
| Client documentation | `engineering:documentation` (installed) | Main session | on demand | about 0.4k | Available now |
| Page copywriting | `coreyhaines31/marketingskills` `copywriting` only | Main session | on demand | about 3.8k when invoked | **Adopted 2026-11-29** as `.claude/skills/copywriting/` (pinned, unmodified, on demand). See the update below. |
| UI slop detection (`detect` only) | `pbakaus/impeccable` | QA and review, read-only | CLI, not preloaded | no context cost | **Pilot done: works, recall incomplete, telemetry present.** Recommend optional sandboxed check (needs approval). Skill commands not piloted. |
| Humanizing text | `blader/humanizer` | Main session | on demand | about 8k when invoked | Already loaded at account level (`humanizer@synced`, v3.1.0; upstream is v4.0.0) |
| Design data lookup | `ui-ux-pro-max-skill` data subset only | — | — | +36% tokens in pilot | **Pilot done: no benefit; its bakery defaults are the generic tells. Rejected.** |
| Diagrams | `cathrynlavery/diagram-design` | Main session | on demand | about 8.3k when invoked | Hold |

Why not preload: an agent allowlist (`tools:`) that omits `Skill` can't invoke skills, so subagents get skills only by preload. The main session can invoke any skill, so on-demand capabilities belong there. Preloading adds the full SKILL.md to every start of that agent.

## 4. Rejected or held
| Candidate | Decision | Reason |
|---|---|---|
| Apple Design (both repos) | **Rejected** | Apple's content under an MIT label; native-platform focus; one scrapes Apple's site |
| Taste | **Held** | Unlicensed vendored skills; overlaps Impeccable |
| Understand Anything | **Rejected for now** | About 17k-token skill, post-tool hook, curl-to-bash install, whole-codebase LLM analysis |
| Lemo-Opuscar | **Out of scope** | 216 MB video toolkit; docs are non-commercial licence |
| Frontend Slides | **Optional, separate** | Presentation tool; its `deploy.sh` would violate our deployment rules |
| Addy Osmani `agent-skills` | **Not imported** | 26 heavy skills, shell hooks, overlap |
| Marketing `ai-seo` and the other 50 marketing skills | **Rejected** | Off-topic for our project types; partner promotion in text |

## 5. Account-level observations (outside the factory)
- Six synced plugins are loaded (137 skills), adding about 26.7k tokens of skill descriptions before Claude Code's listing budget trims them. About 24.5k of that is a 106-skill social-media plugin. This costs context in every project.
- **Correction (2026-11-28):** Humanizer is *not* loaded twice. `claude plugin list` shows one `humanizer@synced`; an older copy sits unused on disk. An earlier version of this file said otherwise.
- Ponytail is active as a session mode through a SessionStart hook. It is Stage 3 item 3, and it affects all output style.
- None of these are reproducible from the repo. To make them project-scoped, project settings support `enabledPlugins` and `extraKnownMarketplaces` (per the Claude Code docs). That is a separate decision.

## 6. Decisions requested
1. Approve running the four small pilots in `stage-2-5-integration-audit.md` §6, in the scratchpad only.
2. Confirm the readings of "Apple Design" (rejected) and "Engineering Skills" (installed engineering plugin).
3. Say whether to leave the account-level plugin set as it is, or have me propose a project-level `enabledPlugins` configuration.

## Update 2026-11-28: Claude account changed
The session moved to a different claude.ai account. Findings above that depend on **synced plugins describe the previous account**. Under the current account, `claude plugin list` shows only `swift-lsp`:
- Not loaded: `engineering` (so `engineering:debug` and `documentation` are **not** available), `humanizer`, `design`, `frontend-design`, `ponytail`, `social-media-skills`.
- `skill-creator` is no longer synced. A copy remains in the official marketplace folder, not enabled.
- The proposal to disable `social-media-skills` for this project has nothing to disable here. It applies only if the previous account is used again.
- The factory's own agents, skills and rules are in the repo and are unaffected.

**Lesson:** the factory must not depend on account-synced plugins. Anything it needs has to be in the repo or declared in project settings.

## Update 2026-11-29: pilot decisions applied
| Capability | Decision | Where it lives | Pin | Removal |
|---|---|---|---|---|
| Corey Haines `copywriting` | **Adopted**, on demand, main session, not preloaded | `.claude/skills/copywriting/` (unmodified, with upstream MIT LICENSE) | `coreyhaines31/marketingskills` commit `7944be5ee2fa008f17c0aa9e7ee948491238f206`, skill v2.3.6 | Delete the folder and the `CLAUDE.md` mention |
| Impeccable `detect` | **Adopted** as an optional sandboxed, hash-verified stage 8 check | `documentation/external-tools/impeccable-detect/` (wrapper and README); binary cached in `~/.cache/ai-website-factory/` | `impeccable@4.11.1`, engine `0.1.31` | `rm -rf ~/.cache/ai-website-factory/impeccable-4.11.1`, delete the folder and the `CLAUDE.md` mention |
| Engineering `debug` | Skipped for now | none | n/a | n/a |
| UI/UX Pro Max | Rejected | none | n/a | n/a |
| Everything else in section 3 | Unchanged | none | n/a | n/a |

Skill count in the repo: 9 (eight factory skills plus the vendored `copywriting`). The seven agent files and their skill lists are unchanged, and `/deployment` is unchanged.

## Validator exemption for vendored skills (2026-11-29)
Our skill validator enforces house size limits (`SKILL.md` 100 lines, references 150, assets 60). A **vendored** third-party skill may exceed them without being edited. The exemption is deliberately narrow:
- It covers **line-count limits only**. Frontmatter, name, description, orphan-file, missing-reference and placeholder checks still run.
- A skill is exempt only while its `SKILL.md` SHA-256 equals the pinned value below. Any edit voids the exemption and the size failures return.
- A skill joins this list only with explicit user approval, a pinned upstream commit, and its upstream licence file in the skill folder.

| Skill | Pinned source | `SKILL.md` SHA-256 | Lines (SKILL.md / references) |
|---|---|---|---|
| `copywriting` | `coreyhaines31/marketingskills` commit `7944be5ee2fa008f17c0aa9e7ee948491238f206` | `86dc0466493e8ac59ab17a8f28fd1403e2a322921ed2a8f96b2d0c442ad99d01` | 343 / 309, 432, 256 |

The validator is now in the repo: `documentation/workflow/check_skills.py` (standard library only; how to run it is in [../workflow/README.md](../workflow/README.md)). It replaced the earlier scratchpad script, which needed PyYAML and a synced plugin, and gave identical results on all 9 skills. Its `VENDORED` table holds the pinned hash above. Result with the exemption: all 9 skills pass; a modified copy of `copywriting` fails again (tested on a temporary copy, not the real skill).
