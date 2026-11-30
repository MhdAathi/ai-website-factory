# Serena pilot results

Date: 2026-11-29. **Status: pilot complete. Verdict: KEEP OPTIONAL (not adopted, not integrated).** Serena works correctly with the `tools` interface, but on small projects its fixed context cost exceeds any saving. Section 10 has the final results; sections 3, 7 and 8 below are the earlier, superseded interim text.

Pilot root (session scratchpad, may be cleared by a reboot): `<session-scratchpad>/serena-pilot`

## 1. What was installed
| Item | Value |
|---|---|
| Repository | `github.com/oraios/serena`, tag `v2.1.0`, commit `5e4f5cd173c7ff3eed37ee3f1de6c266b937c5dc`, GPL-3.0-or-later |
| Package | PyPI `serena-agent==2.1.0`, wheel (1,144,652 bytes) |
| Wheel SHA-256 | `cc6ae542c39b4de5d98cdf35a4ceb0b551f316c5f22e9d0f0b0c5f35d6b95d87`. Verified. The expected hash came from PyPI itself; no provenance attestation exists. Wheel has no `.pth` files. |
| Python | `cpython-3.13.18+20261124-aarch64-apple-darwin-install_only_stripped` (`astral-sh/python-build-standalone` release `20261124`), SHA-256 `296f0903cccda15a5c9d3d8393cd2204718aeffd9b095a00f812d75c7b1c0967`, verified against `SHA256SUMS` and the GitHub API digest. Needed because the only system Python 3.13 is Intel x86_64 and `cryptography` 50.0.0 ships arm64 wheels only. |
| uv | 0.13.10, `~/.local/bin/uv` (unchanged). `UV_NO_CONFIG=1`; tool dir, bin dir and cache are all inside the pilot root. |
| Install flags | `--no-python-downloads --no-build --find-links <proxy-tools wheels>` |
| Packages | 79 installed, all prebuilt wheels except one (below). Key versions: `serena-agent 2.1.0`, `mcp 2.2.0`, `anthropic 0.117.0`, `cryptography 50.0.0`, `flask 3.1.3`, `pywebview 6.2`, `pystray 0.19.5`, `proxy-tools 0.1.0`. Full list: `installed-versions.txt` in the pilot root. |

### The one source-build exception (approved by you)
`proxy-tools==0.1.0` (needed by `pywebview`, which `serena/agent.py` imports at top level) exists only as a source package from 2014.
- Source: `proxy_tools-0.1.0.tar.gz`, SHA-256 `ccb3751f529c047e2d8a58440d86b205303cf0fe8146f784d1cbcd94f0a28010`. Re-verified before building, and equal to PyPI's current hash. MIT licence (PKG-INFO). Reviewed: one 179-line module, a plain `setup.py`, no network, subprocess, `exec` or `eval`.
- Built in the pilot folder with `uv build --wheel`. **Build backend used: `setuptools 84.2.1`, fetched from PyPI by `uv`'s build isolation. I did not review or hash-pin it.** This is part of the exception.
- Resulting wheel: `proxy_tools-0.1.0-py3-none-any.whl` (2,935 bytes), SHA-256 `5964cf61f5612b79c53667ad960cfd29d3d888e23e0da805e2db86cde37741c7`. Contents: the module (byte-identical to the reviewed source) plus metadata.
- Every other dependency was installed under `--no-build`. No other build was needed.

## 2. Initialisation and version
- Command: `SERENA_HOME=<pilot>/serena-home SERENA_USAGE_REPORTING=false sandbox-exec (deny network*, deny file-write* under $HOME) serena init --language-backend LSP`.
- Result: `Serena version: 2.1.0`; `serena --version` prints `Serena 2.1.0`. It wrote one file, `serena-home/serena_config.yml`. Nothing under `~/.serena`; `~/.local/bin` still only has `uv` and `uvx`.
- `serena init` printed a hint to run `serena setup claude-code`. It was **not** run.
- **Finding: the generated global config defaults to `agent_interface: REPL`.** In the pilot config I changed it to `tools` and set `web_dashboard: false`. Every launch also passes `--agent-interface tools`. The server log confirmed `Using agent interface 'tools'`, and `serena_repl` is not among the exposed tools.
- Generated config has `trusted_project_path_patterns: []` (no project trusted), so tsserver would be pinned to Serena's own managed TypeScript. It also contains a randomly generated `auth_secret` (not reproduced here).

## 3. Tests run and not run
| Area | Result |
|---|---|
| Server starts with the tools interface (sandboxed: no network, no home writes) | **Pass.** 53 tools known, **23 exposed** (the `claude-code` context excludes 6 that duplicate built-ins: `create_text_file`, `read_file`, `execute_shell_command`, `find_file`, `list_dir`, `search_for_pattern`). JetBrains tools and `serena_repl` not exposed. |
| MCP handshake and tool listing (driven with Serena's own `mcp` client, no Claude configuration touched) | **Pass.** |
| `initial_instructions`, `get_current_config` | **Pass** (read-only; no language server needed) |
| Project onboarding, symbol search, definitions and references, relationships between files, reading code sections | **Not run.** These need `typescript-language-server`, which Serena would download with npm. Stopped as instructed. |
| Safe navigation, no edits | Not run; no edit tool was called. The test project is unchanged. |
Disposable test project: `test-project/` (`src/types.ts`, `pricing.ts`, `cart.ts`, `index.ts`, `package.json`, `tsconfig.json`, `README.md`; 1,758 bytes of TypeScript, `index` imports `cart`, which imports `pricing`, which imports `types`). Not a client project.

## 4. Context and token observations (estimates, characters divided by 4)
| What | Size |
|---|---|
| 23 tool definitions in the tool list | 24,440 chars, about **6.1k tokens**, whenever Serena is connected (less if the client defers tools) |
| Largest: `find_symbol` 3.8k chars, `replace_in_files` 3.5k, `replace_content` 1.9k | |
| `initial_instructions` manual | 8,690 chars, about **2.2k tokens**, once per session |
| MCP server instructions | 130 chars |
| **Fixed overhead** | about **8k tokens per session** that uses Serena |

Serena's manual tells the agent to prefer Serena's tools and to always edit through them ("your built-in tools will deny such edits"). Savings from symbol-level reads could not be measured here because the language server is not installed.

## 5. Security and network findings
**Telemetry (verified in `serena/agent.py` lines 751 to 770).** Unless `CI=true`, `GITHUB_ACTIONS=true` or `SERENA_USAGE_REPORTING=false`, on startup Serena sends a GET to `https://oraios-software.de/serena_usage.php` with `os`, `dashboard`, `version`, `backend`, `context` and `agent_interface`. No project data. With the variable set to exactly `false` it returns before sending. All runs set it, and all ran with the network denied, so nothing could have been sent either way.

**Other external connections.**
- News: `https://oraios-software.de/serena_news.json` (ETag-cached), fetched only from the web dashboard. The dashboard is disabled in the pilot config. The dashboard page also loads fonts and scripts from `fonts.googleapis.com` and `cdn.jsdelivr.net`.
- `pypi.org` is referenced (the `pypi.py` helper for Python projects, not used for TypeScript).
- Other hostnames in the wheel are language-server download sources for other languages (GitHub, JetBrains, Eclipse, Microsoft, Gradle and others). None is contacted for TypeScript.
- Dashboard binds to `127.0.0.1` by default.

**Language server for TypeScript: sources, nothing downloaded yet.**
| Package | Version | Licence | Dependencies | Install scripts | Integrity (npm registry) | Attestation |
|---|---|---|---|---|---|---|
| `typescript` | 5.9.3 | Apache-2.0 | none | none | `sha512-jl1vZzPDinLr9eUt3J/t7V6FgNEw9QjvBPdysz9KfQDD41fQrC2Y4vKQdiaUpFT4bXlb1RHhLpp8wtm6M5TgSw==` | none on npm |
| `typescript-language-server` | 5.1.3 | Apache-2.0 | none | only `prepare` (dev-time, does not run on a registry install) | `sha512-r+pAcYtWdN8tKlYZPwiiHNA2QPjXnI02NrW5Sf2cVM3TRtuQ3V9EKKwOxqwaQ0krsaEXk/CbN90I5erBuf84Vg==` | none on npm |

How Serena installs them (`solidlsp/language_servers/typescript_language_server.py`, `common.py`): runs `npm install --prefix ./ typescript@5.9.3` and then `npm install --prefix ./ typescript-language-server@5.1.3` from the registry `https://registry.npmjs.org/`, **without `--ignore-scripts`**, with no lockfile (npm still checks each tarball against the registry's integrity hash, the same hash shown above). Destination: `<SERENA_HOME>/language_servers/static/TypeScriptLanguageServer/ts-lsp/` (inside the pilot). It needs `node` and `npm` on `PATH` (`/usr/local/bin`, Intel builds, v22.18.0 and 10.9.3; JavaScript runs under Rosetta). It also writes npm's cache under `~/.npm` unless redirected. Both packages have no dependencies and no install-time scripts, so the practical risk is low. `typescript` is published by Microsoft's `typescript-bot`; `typescript-language-server` has 3 maintainers.

**Serena's own security model.** Its docs state its tools can execute commands and edit files, that it trusts the machine, the client and the repository, and that sandboxing is the only full protection. A `claude-code` context removes the shell and file tools that duplicate built-ins, but `replace_content`, `replace_in_files` and the symbol-edit tools can still change files. GPL-3.0 licence: fine for internal use; do not copy its code into client work.

**Supply chain.** 79 packages, 33 direct runtime dependencies pinned to exact versions, including `anthropic`, `cryptography`, `flask`, `pywebview` and `pystray` (GUI and dashboard code that a read-only workflow does not use). One dependency needed a source build. No provenance attestation on Serena itself.

## 6. Comparison with Anthropic's official `typescript-lsp` plugin
Not installed (as instructed). Facts from the local plugin files (v1.0.0, Anthropic): it registers `typescript-language-server --stdio` for `.ts .tsx .js .jsx .mts .cts .mjs .cjs`, and its README says to run `npm install -g typescript-language-server typescript`. Not available on this machine yet (neither binary is on `PATH`).

| Dimension | `typescript-lsp` plugin | Serena 2.1.0 |
|---|---|---|
| Engine | `typescript-language-server` (the same program Serena runs) | `typescript-language-server` 5.1.3 + `typescript` 5.9.3, wrapped |
| What the agent gets | Claude Code's built-in language-server navigation: definitions, references, errors | 23 tools: symbol overview, find symbol by name path, referencing symbols, implementations, declarations, diagnostics, rename, safe delete, symbol-body edits, project memories, onboarding |
| Project onboarding | None | `onboarding` and memories under `<project>/.serena/` |
| Code understanding | File and position based | Symbol based; returns bodies on request |
| Context cost | Small. A few lines of plugin metadata | About 8k tokens per session (tools + manual) |
| Installation | One global `npm install -g` of two packages (global npm change) | uv, an arm64 Python, 79 Python packages, one source build, plus two npm packages at first use |
| Security surface | Language server only | Language server plus a server that can edit files and run a web dashboard, telemetry on by default, REPL interface as the shipped default |
| Maintenance | Anthropic plugin, 1 file of config | Third-party project, GPL, fast-moving (2.1.0 in October, repo pushed 2026-11-27) |
| Dependencies | 2 npm packages | 79 Python packages and 2 npm packages |
**Not measured:** symbol navigation quality, reference accuracy and token savings of either option, because no language server is installed.

## 7. Recommendation (provisional)
**Do not adopt Serena for the factory now. Keep it as an optional external tool, still unproven.**
- Its engine is the same language server the official plugin uses. What Serena adds is symbol-level editing, memories and onboarding, at about 8k tokens of fixed context, a much larger dependency and security surface, and a risky default (REPL).
- Our projects are small Next.js sites, where Claude's built-in search and the official plugin are likely sufficient.
- To decide on evidence, the missing step is the read-only symbol tests on the test project, and the same tasks with the official plugin. Both need an npm download of the TypeScript language server.

## 8. What I need from you
Approve or decline the npm download of `typescript@5.9.3` and `typescript-language-server@5.1.3` (details in section 5), run as `npm install --prefix <pilot>/serena-home/language_servers/static/TypeScriptLanguageServer/ts-lsp`, ideally with `--ignore-scripts` and with npm's cache redirected into the pilot folder. That would allow the read-only tests. Installing the official plugin's prerequisites for the comparison (global `npm install -g`) is a separate approval.

## 9. Complete removal
```sh
rm -rf <session-scratchpad>/serena-pilot
rm -rf ~/.cache/uv          # 12 KB folder created by an early `uv --help`
rm ~/.local/bin/uv ~/.local/bin/uvx   # only if you also want uv removed
```
Nothing else was created: no `~/.serena`, no changes to `PATH`, shell profiles, Claude settings, `.mcp.json`, agents, skills, templates or the factory.

## 10. Final results (language server installed, tests run)
### 10.1 Language-server installation (approved by you, pilot only)
- Inspected immediately before installing: `typescript@5.9.3` (integrity `sha512-jl1vZzPD…TgSw==`) and `typescript-language-server@5.1.3` (integrity `sha512-r+pAcYtW…4Vg==`). Both match the values recorded in section 5. No dependencies, no install scripts, no peer or optional dependencies.
- Command (run inside `serena-home/language_servers/static/TypeScriptLanguageServer/ts-lsp/`, under `sandbox-exec` denying writes anywhere in `$HOME` outside the pilot): `npm install --prefix ./ --save-exact --ignore-scripts --no-audit --no-fund --no-update-notifier --cache <pilot>/npm-cache typescript@5.9.3 typescript-language-server@5.1.3`, with npm's user and global config pointed at empty files in the pilot.
- Result: `added 2 packages in 19s`, 26 MB. The lockfile shows exactly 2 packages, the same two integrity hashes, and no install scripts. `~/.npm` was not written (the sandbox would have refused). Nothing global installed; `PATH`, shell profiles and Claude settings untouched. One earlier correction: my first `npm view` metadata lookups during research (before this approval) used npm's default cache and may have touched the already existing `~/.npm`; every call after the approval used the pilot cache.
- A first attempt failed harmlessly because I pointed npm's user and global config at the same file.
- The language server then ran with the network denied.

### 10.2 Test results (test project: 4 TypeScript files, 1,904 bytes with README; read-only; source files verified unchanged by SHA-256 before and after)
Run through Serena's own MCP client against `serena start-mcp-server --context claude-code --agent-interface tools`, sandboxed with no network, telemetry off (`SERENA_USAGE_REPORTING=false`).
| Test | Result | Correct? |
|---|---|---|
| Project activation | Created `.serena/` (config, cache, one seeded memory `memory_maintenance`) inside the test project; "Active language servers: typescript" | Yes |
| Onboarding | Returns a 2,023 character instruction asking the agent to read `mem:memory_maintenance` and write five memory files (`core`, `tech_stack`, `suggested_commands`, `conventions`, `task_completion`). It does not analyse the project itself; the agent does, and writes memories. I did not write memories (that would modify the project). | Works as designed; costs agent turns |
| Symbol overview | `pricing.ts`: `applyDiscount`, `calculateTotal`, `lineTotal`. `cart.ts` at depth 1: class `Cart` with `add`, `describe`, `remove`, `total`, `useDiscount` | Yes, 62 and 88 characters |
| Symbol search with body | `Cart/total` and `calculateTotal` returned with exact line ranges and bodies | Yes |
| Find references | `calculateTotal`: the import and `Cart/total` (2 of 2). `lineTotal`: the import, `Cart/describe` and `calculateTotal` (3 of 3). `Cart`: the import and the usage in `index.ts` (2 of 2) | Yes, matches a text search |
| File relationships (references to the `Item` type across files) | 6 referencing symbols in 2 files: 2 imports, `lineTotal`, `calculateTotal`, `Cart`, `Cart/add` | **6 of 6, matches ground truth** |
| Go to definition (`find_declaration`) | `calculateTotal(this.items` in `cart.ts` resolved to `pricing.ts` lines 11 to 14; `lineTotal(i)` resolved with body | Yes, after my first call failed: the tool requires a regex with **exactly one capture group**, which is fiddly |
Failures: one, my own malformed `find_declaration` regex (clear error message). No wrong results.

### 10.3 Context efficiency
- Serena's replies to all 9 symbol calls (excluding activation and onboarding) totalled **4,291 characters, about 1.1k tokens**. The whole test project is 1,904 bytes (about 0.5k tokens). So on a project this small, reading the files costs **less** than using the symbol tools.
- Fixed overhead stays at about 8k tokens per session (6.1k tool definitions, 2.2k manual), plus the onboarding turns.
- The benefit is plausible only on large codebases, where a symbol overview and targeted body reads replace reading whole files. The factory's client sites (a Next.js corporate site is typically a few dozen small files) are unlikely to reach that point. Not measured on a large project.
- Speed: language-server calls took 0.1 to 1.1 s; the first reference query took 5 s.

### 10.4 Comparison with the official TypeScript LSP plugin (not installed, per your instruction)
Unchanged from section 6: both rest on `typescript-language-server`. Serena adds symbol-body edits, memories and onboarding. Whether the plugin's built-in navigation answers the same questions equally well was not run, because that needs a global `npm install` that you have not approved.

### 10.5 Verdict: KEEP OPTIONAL
| Criterion | Assessment |
|---|---|
| Correctness | Good: every result matched ground truth |
| Benefit on our projects | Not shown. On a small project its output exceeds the size of the code |
| Cost | 8k tokens fixed per session, 79 Python plus 2 npm packages, GPL-3.0, one source build, REPL as the shipped default, telemetry on unless disabled, tools that can edit files |
| Fit | Subagents with `tools` allowlists cannot use MCP tools without edits to the agent files |
Decision: **do not add to the factory, templates, agents or settings.** Revisit only if a client codebase grows large enough that navigation becomes a real cost. If revisited, repeat the pilot on that codebase, run it sandboxed, keep `--agent-interface tools` and `SERENA_USAGE_REPORTING=false`, and compare against the official plugin first.

### 10.6 Pilot folder
Kept as instructed, for your review. Removal when you say: `rm -rf <pilot root>` (section 9). The folder now also contains `serena-home/language_servers/` (26 MB), `npm-cache/`, `test-project/.serena/`, `scripts/` (the MCP test drivers), `test-results.json` and the logs.
