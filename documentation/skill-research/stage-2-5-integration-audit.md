# Stage 2.5: integration audit of candidate skills

Date: 2026-11-28. **Read-only audit.** Method: GitHub API (metadata, file trees, selected raw files), npm and PyPI registry metadata, and local config files (names and structure only, never values). Nothing was cloned, installed or executed, and no agent, skill or settings file was changed. Stars were not used as a quality signal. Token figures are bytes ÷ 4 estimates.

## 1. What the factory contains today
| Layer | Contents |
|---|---|
| Factory repo (`<owner>/ai-website-factory`, private) | 7 agents, 8 skills, 3 rules, `CLAUDE.md`. **No** project MCP config, **no** project settings, no hooks. |
| Your account (synced into every project on this Mac) | 6 synced plugins loaded, 137 skills: Ponytail (12), Engineering (10), Design (7), Humanizer (1), frontend-design (1), and a 106-skill social-media plugin (IDs: `ponytail@synced`, `engineering@synced`, `design@synced`, `humanizer@synced`, `frontend-design@synced`, `social-media-skills@synced`). Also `swift-lsp` and two LottieFiles MCP servers. |

Consequences:
- **Several candidates are already available** at account level: Humanizer, Ponytail, Engineering (Anthropic's `knowledge-work-plugins`) and Design (Anthropic). They are **not part of the factory**, so they are neither versioned nor reproducible on another machine.
- **The account carries a context cost on every session**, factory sessions included. The synced skill descriptions total about 107k characters (about 27k tokens). The 106-skill social-media plugin accounts for about 24.5k of that. Claude Code trims the listing to a budget, but it is still noise for web development. This is outside the factory, so I have not touched it. Disabling it for this project via project settings is an option.
- The synced Humanizer (32,347 bytes) differs in size from upstream v4.0.0 (33,628 bytes), so it is probably an older version.

## 2. Candidates: exact repositories
Stars ignored. "Owner check" means the repo owner matches the author named in package or plugin metadata. That is the strongest provenance proof available without contacting the authors.

| Candidate | Exact repository | Licence | Last push | Owner check |
|---|---|---|---|---|
| Engineering Skills (a) | `anthropics/knowledge-work-plugins` (the synced `engineering` plugin) | Apache-2.0 | 2026-11-26 | Anthropic org |
| Engineering Skills (b) | `addyosmani/agent-skills` | MIT | 2026-11-24 | Addy Osmani (LICENSE) |
| Apple Design | **no single official repo** (see §4) | MIT, over Apple content | — | — |
| UI/UX Pro Max | `nextlevelbuilder/ui-ux-pro-max-skill` | MIT | 2026-11-27 | plugin.json author |
| Impeccable | `pbakaus/impeccable` (npm `impeccable` 4.11.1) | Apache-2.0 | 2026-11-28 | npm maintainer `paulbakaus` and plugin author Paul Bakaus |
| Corey Haines Marketing | `coreyhaines31/marketingskills` | MIT | 2026-11-26 | Corey Haines (LICENSE) |
| Humanizer | `blader/humanizer` (v4.0.0) | MIT | 2026-11-19 | Siqi Chen (LICENSE) |
| Diagram Design | `cathrynlavery/diagram-design` | MIT | 2026-11-26 | Cathryn Lavery (LICENSE) |
| Lemo-Opuscar | `lemomo-ai/lemo-opuscar` | per file: docs CC BY-NC 4.0, code MIT | 2026-11-26 | SecondFirst Pty Ltd (LICENSE) |
| Taste | `tyfarrago-hub/taste` | MIT root; vendored parts unlicensed | 2026-07-05 | see Phase 1 |
| Understand Anything | `Egonex-AI/Understand-Anything` (moved from `Lum1104/…`) | MIT | 2026-11-25 | repo moved owners; forks name the old one |
| Graphify | `Graphify-Labs/graphify` (PyPI package `graphifyy`, double y) | Apache-2.0 | 2026-11-28 | **PyPI not yet verified** |
| Frontend Slides | `zarazhangrui/frontend-slides` | MIT | 2026-06-23 | Zara Zhang (LICENSE) |

## 3. Findings and verdicts
| Candidate | What I found | Overlap with our factory | Verdict |
|---|---|---|---|
| **Engineering** (a) | 10 small skills, about 0.3–1k tokens each (descriptions total about 660 tokens). Already installed. Fills two real gaps: `debug` and `documentation`. | `architecture`, `system-design`, `code-review`, `deploy-checklist`, `testing-strategy` overlap our skills. | **Use `debug` and `documentation` on demand. Nothing to install.** Skip the rest. |
| **Engineering** (b) | 26 skills, 2–5.5k tokens each. Ships shell hooks (`sdd-cache-*`). Heavy overlap with our rules, review checklist and requirements skill. `accessibility-engineering` shells out to `npx axe-cli` and `pa11y`. | High | **Do not import.** At most one skill later, only if an A/B test shows a gap. |
| **Apple Design** | `dickwu/apple-design-skill` ships a script that re-pulls Apple's HIG text from an Apple endpoint ("text as Apple wrote it"). `CarlosZiegler/apple-hig-skills` reorganises HIG articles into 21 skills. Both target native iOS/macOS, not the web. | Low | **Reject.** An MIT label can't relicense Apple's content, and the web relevance is low. |
| **UI/UX Pro Max** | Local data search (`search.py`, `core.py` and `design_system.py` use no network or subprocess). Its sibling skills (logo, CIP, slides, `shadcn_add`) do network, `.env` and `npx`. About 2.5 MB of data, of which fonts and icons are irrelevant. SKILL.md is about 4.5k tokens. | Medium with `ui-ux-design`; its menu-driven styles risk the "generic" output we want to avoid. | **Hold, as a data-only pilot.** The CSVs can be read with Grep and Read, so no Bash grant is needed. Take only the data, never the sibling skills. |
| **Impeccable** | One skill with 24 commands (`polish`, `audit`, `critique`…), about 3.2k tokens when invoked, and a one-line description. A CLI with a deterministic detector (62 rules, no LLM). Native prebuilt binaries via npm `optionalDependencies`. The npm package has no install scripts. Hooks exist only for other agents, not in the Claude plugin manifest. | Medium: it derives from Anthropic's `frontend-design` (already installed), and our `generic-tells.md` covers part of it. | **Adopt on demand in the main session. Pilot `detect` as a deterministic check.** Inspect the CLI and platform binary package before any install. |
| **Corey Haines Marketing** | 53 skills, most irrelevant to us (ads, cold email, SMS, paywalls, churn). **Partner promotion inside skill text** (for example a table in `ai-seo`). Relevant: `copywriting` (about 3.8k tokens), `schema`, `seo-audit`, `cro`, `site-architecture`. | `schema` and `seo-audit` overlap `seo-optimization`. **`copywriting` fills a real gap: nobody writes page copy.** | **Candidate: `copywriting` only, on demand.** `seo-audit` and `schema` only if an A/B test beats ours. **Never `ai-seo`** (9.4k tokens plus partner steering). |
| **Humanizer** | One 32 KB skill (about 8k tokens when invoked). Loaded as `humanizer@synced` v3.1.0; an older copy sits unused on disk. | None | **Already integrated at account level. No action needed**; upstream is v4.0.0 if you want to update the uploaded copy. |
| **Diagram Design** | One 33 KB skill (about 8.3k tokens), 791 files, 65 scripts. Output is HTML/SVG. | Mermaid in Markdown already covers basic diagrams for free. | **Hold** until a concrete need appears, then on demand only. |
| **Lemo-Opuscar** | 216 MB, 3,950 files, 1,336 scripts. Needs ffmpeg, Node and Python. **Docs and the skill's Markdown are CC BY-NC 4.0** (non-commercial), with a narrow exception for people making a film. | None. It is video production. | **Keep out of the factory.** Revisit as a separate creative workspace. |
| **Taste** | See Phase 1: six skills vendored from an unlicensed upstream. Its content overlaps Impeccable and UI/UX Pro Max. | High | **Hold. Do not install.** |
| **Understand Anything** | `/understand` is a 69.6 KB skill (about 17k tokens), analyses the whole codebase with an LLM ("significant tokens"), has a post-tool-use hook, and a curl-to-bash installer. | High with Serena and Graphify | **Reject for now.** Compare only if Graphify fails. |
| **Graphify** | Local tree-sitter AST graph, no LLM for code, installed with `uv tool install graphifyy`. Docs, PDFs and images use your model. | Overlaps Serena and Claude's LSP. | **Defer to Stage 3, item 2.** Verify the PyPI package first. |
| **Frontend Slides** | MIT. 28 KB skill (about 7k tokens). Ships `deploy.sh` and `export-pdf.sh`. | None | **Keep optional and separate.** Never use `deploy.sh`, which conflicts with our deployment rules. |

## 4. Ambiguities for you to decide
1. **"Apple Design"** has four unrelated repos and none is official. I recommend rejecting them (§3). Tell me if you meant a specific one.
2. **"Engineering Skills"** could be (a) Anthropic's engineering plugin (already installed) or (b) `addyosmani/agent-skills`. I assumed (a) plus an optional look at (b).
3. **Correction:** I earlier reported Humanizer as synced twice. `claude plugin list` (v2.1.325) shows it loaded once; the second directory is an unused older copy. No account fix is needed.

## 5. Gaps in our factory that candidates could fill
| Gap | Best candidate | Why it is a gap |
|---|---|---|
| Systematic debugging | `engineering:debug` (installed) | Nothing in our 8 skills covers a reproduce, isolate, fix workflow. |
| README and runbook for client handoff | `engineering:documentation` (installed) | Our skills produce plans and reports, not client documentation. |
| Writing page copy | marketing `copywriting` (candidate) | `ui-ux-design` says "write real copy" but gives no method. |
| Deterministic generic-design detection | Impeccable `detect` (pilot) | Our checks are instructions only, so nothing measures. |
| Code navigation | official `typescript-lsp`, or Serena | See the Serena evaluation. |

## 6. Evaluation required before any adoption
The same method as Phase 3: with versus without the skill, one fixed task, scripted grading, one run per configuration, checked by hand.

| Pilot | Test | Success means |
|---|---|---|
| Impeccable `detect` | Run on a deliberately generic page and on a distinctive one | Flags the first, passes the second, without false alarms |
| Marketing `copywriting` | Write a page for the bakery brief, with and without it | Fewer unsupported claims and less template phrasing |
| `engineering:debug` | A seeded bug in a small Next.js file | Finds the root cause faster or more reliably than baseline |
| UI/UX Pro Max data | Palette and font choices for the bakery brief | Passes the swap test no worse than our current skill |

## 7. Limits
Skill contents were read only for the shortlisted skills (frontmatter and headings, plus Impeccable's manifest, hooks and npm metadata). The other 80 or so skills across these repos were not read. No third-party code was executed. "Official" repository status was verified only by owner and author consistency. The Graphify PyPI package and Impeccable's `@impeccable/cli-darwin-arm64` binary package were not inspected.
