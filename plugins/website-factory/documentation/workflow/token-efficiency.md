# Token efficiency: what exists, what is measured, what is not

Audited 2026-12-01. Figures are file sizes in bytes; "tokens" divides by 4, a rough rule for English text, not a measurement.

## What the Factory contains
The Factory has **no token-saving skill of its own**. Its token controls are:
- Five bullets in `CLAUDE.md` ("Token efficiency").
- Structure: skills load on demand, long guidance lives in `references/`, agents preload at most two skills, reports are capped at 10 lines.
- Budgets checked by `check_workflow.py` (block T below). They stop growth. They do not prove savings.

Three token tools exist at **user level**, outside the Factory and not shipped in the plugin:
| Tool | How it acts | Evidence it works |
|---|---|---|
| RTK (`~/.claude/RTK.md`, `rtk hook claude`) | A PreToolUse hook rewrites Bash commands to condensed `rtk` forms | Observed in this session: commands were rewritten to `rtk read` and `rtk grep`. `rtk gain` (its own accounting, all projects): 107 commands, 21.7K input tokens, 5.7K saved (26.1%) on command output only |
| caveman | A UserPromptSubmit hook injects a terse-reply instruction each turn | Observed: it was injected every turn and replies were short. Savings on reply tokens were not measured |
| ponytail | A SessionStart hook sets a "write less code" mode | Observed as injected. Effect on code size was not measured |

Not verified: whether these hooks run inside **subagents** (hooks differ per event), and no skill or agent mentions them, so nothing in the Factory depends on them. Users without them lose nothing in function.

## Context loaded (measured sizes)
| Always on, every session | Bytes |
|---|---|
| `CLAUDE.md` | 7,987 |
| `.claude/rules/*.md` (3 files, unconditional) | 20,735 |
| Total (about 7,200 tokens) | 28,722 |

Per agent, add the agent file (2.6 to 4.3 KB) and its preloaded skills (4.7 to 6.1 KB each; frontend-developer loads two). `copywriting` is 15 KB but runs only in the main session on demand. References load only when a step names them.

## Findings
1. **Skills are loaded only when needed.** Agents preload only their own one or two skills; the others do not load. Verified from the `skills:` front matter.
2. **Duplication is small.** Across the seven agents, three long lines repeat (the git and deploy prohibition, the HANDOVER rule, the path note): about 3.1 KB in total, roughly 450 bytes per agent. The prohibition is a safety rule, so it stays in each agent.
3. **The rules are the largest fixed cost** (about 5,200 tokens, loaded in every session and subagent whether or not the task needs design or coding rules). The 19 motion principles added about 3 KB.
4. **Not measurable here:** real token use per agent run, cache hit rates, and what RTK saves inside subagents. The proper tools are `/context` and `/cost` in a session, and `rtk gain`.

## Recommended next steps (not applied)
- Scope `design-standards.md` and `coding-standards.md` with `paths:` front matter so they load only when matching files are read. This could cut about 3,000 tokens per session, but it must be tested in a fresh session first, because the rules would no longer be present before the first matching file is touched. Keep `security-rules.md` unconditional.
- Measure one real run: run `/context` at the start of a designer and a frontend task, record the numbers here, and compare after any change.
