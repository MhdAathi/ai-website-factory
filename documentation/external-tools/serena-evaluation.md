# Serena: evaluation and installation recommendation

Date: 2026-11-28. **Research only. Nothing is installed.** Sources: the official repo `oraios/serena` (docs, `LICENSE`, config templates, `cli.py`, `client_setup.py`, the `claude-code` context), PyPI metadata for `serena-agent`, the `astral-sh/uv` releases, and the Claude Code docs. Read-only API calls; no code executed.

## 1. What it is
An MCP server that gives an agent IDE-style, symbol-level code tools (find symbol, find references, symbol overview, replace symbol body, insert before or after a symbol) on top of language servers, plus a per-project memory system. Official repo: https://github.com/oraios/serena (owner: organisation Oraios AI). Latest release v2.1.0 (2026-10-19); PyPI `serena-agent` 2.1.0 has the same date and a GitHub homepage link.

## 2. Verified facts
| Topic | Finding |
|---|---|
| **Licence** | **GPL-3.0-or-later** for the Serena application (v2 onward). MIT only for the `SolidLSP` component and for releases up to v1.7.0. Contributions need a CLA. Using it as a local developer tool does not affect the licence of client code. **Do not copy or redistribute its code in the factory or client repos.** |
| **Install (official)** | `uv tool install -p 3.13 serena-agent`, then `serena init`. The README says: **"Do not install Serena via an MCP or plugin marketplace"** (outdated commands). |
| **Prerequisite** | `uv` (not installed here). Python 3.13.7 is present. PyPI requires Python `>=3.11,<3.15`. |
| **Dependencies** | 33 required Python packages, including `anthropic`, `flask`, `cryptography`, `mcp`, `requests`, `pythonnet`, `pywebview`, `tiktoken`. Wheel 1.1 MB. |
| **Claude Code setup** | `serena setup claude-code` runs `claude mcp add --scope user serena -- serena start-mcp-server --context=claude-code --project-from-cwd`. That is **user scope: every project and every agent**. The docs also give a per-project form. |
| **Language servers** | TypeScript uses `typescript-language-server` 5.1.3 and `typescript` 5.9.3. Both are **downloaded via your npm on first use** into Serena-managed directories (pinned versions; the docs describe hash checks for archive downloads, but say they do **not** use lockfile `npm ci` for npm-based servers). |
| **Telemetry** | Anonymous usage data on every start (Serena version, OS, interface, backend, dashboard status, context). **Opt out with `SERENA_USAGE_REPORTING=false`.** The docs say no project or personal data is sent. |
| **Network services** | Dashboard on `127.0.0.1` (localhost only by default). MCP over stdio unless configured otherwise. |
| **Files written** | `~/.serena/` (config, language servers, logs) and `<project>/.serena/` (memories, caches, `project.yml`). |

## 3. The important security finding
**Serena v2 defaults to the REPL interface** (`agent_interface: REPL`): the agent submits Python code and Serena executes it. Serena's own security page says tool restrictions and `read_only` **cannot constrain this**, and that sandboxing is "the only way to fully protect" against unintended effects. The tools interface can be selected instead (`--agent-interface tools`), where excluding a tool does remove the capability.

Other points from the same page:
- Serena can edit files, and in some contexts execute shell commands. The `claude-code` context **excludes** `execute_shell_command`, `create_text_file`, `read_file`, `find_file`, `list_dir` and `search_for_pattern`. The symbol editing tools remain.
- It assumes the repository, the LLM and your configuration are trusted. New configs trust no project by default (`trusted_project_path_patterns: []`), which disables `activation_command` and project-local language server settings.
- The optional `serena-hooks auto-approve` hook would pre-approve every Serena tool call. **We should not use it.**
- The `claude-code` context prompt tells the model that built-in Read and Edit are "FORBIDDEN" for code files. That could confuse agents that lack Serena tools. It needs testing.

## 4. Where it should be configured
| Option | Verdict |
|---|---|
| Factory level | **No.** The factory repo is Markdown and config, not TypeScript, so there's nothing to navigate. |
| User level (`serena setup claude-code`) | **No.** It affects every project, every agent, and all your non-factory work. |
| **Per client project, via a project `.mcp.json`** | **Yes.** Reviewable, reversible by deleting one file, no credentials. |
| Per agent (`mcpServers:` in agent frontmatter) | Possible but starts a Serena process for every subagent run. Slow. |

The factory would hold a **template** `.mcp.json` for `web-application` projects only. Corporate sites are small, and Claude Code's built-in tools plus an LSP may be enough.

Proposed template (not created):
```json
{ "mcpServers": { "serena": {
  "command": "serena",
  "args": ["start-mcp-server", "--context", "claude-code", "--project-from-cwd", "--agent-interface", "tools"],
  "env": { "SERENA_USAGE_REPORTING": "false" } } } }
```
The dashboard auto-open setting would be set to false in the project config after the first run.

## 5. Agent access
Our agents use `tools:` allowlists. Per the Claude Code docs, a subagent with an allowlist has **no MCP tools** unless you list them (for example `mcp__serena__find_symbol` or `mcp__serena__*`). So installing Serena changes nothing for our 7 agents until we edit their files, which needs your approval. That is useful: **least privilege per agent**:
- code-reviewer, qa-engineer: read-only tools only (`get_symbols_overview`, `find_symbol`, `find_referencing_symbols`).
- frontend-developer, backend-developer: the above plus symbol-editing tools, inside the project folder.
- Others: none.

## 6. Alternative that must be compared: Anthropic's own `typescript-lsp`
Claude Code ships a built-in `LSP` tool, and the official marketplace has a `typescript-lsp` plugin (Anthropic, v1.0.0) that provides a TypeScript language server for it. It needs `typescript-language-server` installed (npm) and no extra MCP server, no GPL component, no REPL. It gives navigation and diagnostics, but not Serena's symbol-level editing or memories. **For small sites it may be enough.**

## 7. Token and context impact
Not measurable without installing. Estimates:
- About 20–30 tools in the tools interface under the `claude-code` context (by counting tool classes; six are excluded and the JetBrains ones are unused). Claude Code can defer MCP tool schemas, which reduces the standing cost.
- The `claude-code` context adds a long system prompt (about 600 words) to the main session.
- Savings come from symbol-level reads instead of whole-file reads, on large files. The vendor's own evidence is agent self-reports, not benchmarks.
- **Measure it:** compare `/context` before and after, and token use on the same task with and without Serena.

## 8. Recommendation
**Proceed only as a time-boxed pilot, in a throwaway project outside the factory repo, then decide.** I do not recommend adding it to templates or agents yet. Reasons: GPL licence, a dangerous default interface, runtime npm installs, telemetry, and no evidence yet that it beats Claude's LSP on our small projects.

Pilot plan (needs your approval at each of steps 1–3):
1. **Install `uv`:** download the official release `uv-aarch64-apple-darwin.tar.gz` (v0.13.10) and its `.sha256` from `github.com/astral-sh/uv`, verify, and place `uv` and `uvx` in `~/.local/bin` (not currently on your PATH, so I'd add it for the pilot only). No `curl | sh`. Brew can't be used (Xcode CLT missing).
2. **Install Serena:** `uv tool install -p 3.13 serena-agent` (pinned to 2.1.0), then `serena init`. Set `SERENA_USAGE_REPORTING=false`.
3. **Create a scratch TypeScript project** (3–5 files, no framework dependencies) in the session scratchpad, add the `.mcp.json` above, and connect it.
4. **Compare on 4 tasks** (find all references, rename a symbol, summarise a file, locate a function) against built-in tools with and without `typescript-lsp`. Record tokens, tool calls, correctness.
5. Write the result, and **then** decide on templates and agent tool lists.

## 9. Removal
Delete the project `.mcp.json` and `<project>/.serena/`; run `uv tool uninstall serena-agent`; delete `~/.serena` and `~/.cache/uv`; delete `~/.local/bin/uv` and `uvx`; remove the `~/.local/bin` PATH line if added. Nothing outside those paths is touched.

## 10. Limits
Docs read: security, privacy, configuration (partly), clients (Claude Code section), TypeScript settings, config templates, the `claude-code` context, `client_setup.py`. Not read: the full tool list and descriptions, the memory docs, the dashboard doc, and the 213 source scripts. Tool count and token impact are estimates.
