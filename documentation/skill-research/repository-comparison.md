# Repository comparison

Researched 2026-11-28. Read-only via the GitHub API (metadata, file trees, selected raw files). **Nothing was cloned, installed or executed.** Stars were not used. "Read" says what was actually opened. Anything not listed there was not read.

## 1. Verification: 14 of 14 accessible

| Repo | Owner | Purpose | Licence as found | Created to last push | Read |
|---|---|---|---|---|---|
| quitecommlt/product-manager-skill | individual (LICENSE: Daniil Meladze) | One PM skill with templates and playbooks | MIT | 2026-06-23 to 2026-06-23 | SKILL.md, README head, LICENSE, tree |
| assimovt/productskills | individual (Tair Asim) | 16 PM skills | MIT | 2026-02-18 to 2026-02-18 | README, package.json, marketplace.json, 2 skills, tree |
| vercel/examples | Vercel | Example apps and reference architectures | MIT (`license.md`) | 2021 to 2026-11-27 | README, directory listings |
| vercel/next.js | Vercel | Framework, docs, skills | MIT | 2016 to 2026-11-28 | doc lists, 4 docs, skill frontmatter |
| anthropics/skills | Anthropic | Skill examples | Apache-2.0 per skill (README); no root LICENSE | 2025 to 2026-11-16 | frontend-design (full), skill-creator head, README licence lines |
| nextlevelbuilder/ui-ux-pro-max-skill | small org account | Design-data skill, CLI, scripts | MIT; `ui-styling` has its own LICENSE.txt (unread) | 2025-11-30 to 2026-11-27 | SKILL.md head, plugin.json, tree, script greps |
| vercel-labs/agent-skills | Vercel Labs | React/Next, deploy, review skills | README says MIT; **no LICENSE file** | 2025-12-08 to 2026-11-20 | README, 3 SKILL.md files |
| tyfarrago-hub/taste | individual (Ty Farrago) | 34 design skills | MIT root; vendored skills carry other terms | 2026-05-16 to 2026-07-05 | README, LICENSE, CREDITS only |
| supabase/supabase | Supabase | Platform and docs | Apache-2.0 | 2019 to 2026-11-28 | 6 docs (grepped) |
| microsoft/playwright | Microsoft | Test framework | Apache-2.0 (API metadata) | 2019 to 2026-11-27 | 3 docs (partial) |
| microsoft/playwright-mcp | Microsoft | Browser MCP server | Apache-2.0 | 2025 to 2026-11-27 | README sections, SECURITY.md |
| vercel-labs/web-interface-guidelines | Vercel Labs | UI rules and installer | MIT | 2025-09-10 to 2026-10-05 | README sample, install.sh text |
| GoogleChrome/lighthouse | Google Chrome | Audit tool | Apache-2.0 (API metadata) | 2016 to 2026-11-25 | README, docs list, variability, INP source |
| vercel/vercel | Vercel | CLI | Apache-2.0 | 2016 to 2026-11-25 | tree, vercel-cli SKILL.md head |

Recent pushes show activity, not quality. The two product-management repos have a single day of history each.

## 2. Licence and provenance flags
1. **agent-skills:** no LICENSE file. MIT is claimed in the README and in one skill's frontmatter. Copyright holder unclear. **Adapt, don't copy.**
2. **taste:** its CREDITS says six skills are vendored **unmodified from an upstream with no licence** ("no formal license terms apply"). A repo with no licence grants no reuse rights, so **exclude those six**. It also removed one skill whose licence forbade redistribution. Its `ui-ux-pro-max` is an older vendored copy, so use the upstream repo instead.
3. **anthropics/skills:** GitHub shows no licence because there is no root file. Each skill folder holds an Apache-2.0 LICENSE.txt and the README says many skills are Apache 2.0. `frontend-design` is already installed here.
4. **ui-ux-pro-max:** root MIT. The data folder includes font-licence and provenance JSON. These were **not audited**.
5. **Stance:** write original skills informed by these sources. No verbatim blocks. Record credits here in `documentation/`, not inside skills, so credits cost no context.

## 3. Overlap map
| Topic | Overlapping sources | Resolution |
|---|---|---|
| Requirements and PRDs | quitecommlt and assimovt | Workflow and artifacts from the first, discipline (word cap, P0 limit, counter-metrics, out of scope) from the second. One skill. |
| Design process | frontend-design, taste (derived from it), ui-ux-pro-max | frontend-design process. ui-ux-pro-max for priority order only. |
| UI review rules | Web Interface Guidelines, agent-skills `web-design-guidelines` (a pinned copy), ui-ux-pro-max accessibility | WIG is the single rule source. |
| Next.js practice | next.js docs and skills, react-best-practices, examples | Docs are authoritative. react-best-practices for performance priority. |
| Deployment | agent-skills `deploy-to-vercel` and `vercel-cli-with-tokens`, `vercel/vercel` skill, Next deploying doc | Official `vercel-cli` skill for command knowledge. Our own approval gates. |
| Supabase | supabase docs, examples `platforms-slate-supabase` | Docs only. |
| Browser testing | Playwright, Playwright MCP, `next-dev-loop` | Playwright test runner. |
| Performance and SEO | Lighthouse, Next production checklist, react-best-practices | Lighthouse measures, Next docs fix. |

## 4. Recommendation per repo
- **quitecommlt / assimovt:** adapt ideas. Both are SaaS-oriented.
- **vercel/examples:** reference only, for architecture. Low fit for planning.
- **vercel/next.js:** primary source for Next.js, planning structure, metadata and security guides. Verify against the project's version.
- **anthropics/skills:** adopt the frontend-design method (already installed). `skill-creator` is also available here for Phase 2 authoring.
- **ui-ux-pro-max:** ideas only. Never run its scripts.
- **agent-skills:** adapt performance priorities and deploy gates. Fix the two risky deploy behaviours.
- **taste:** idea taxonomy only. Copy nothing.
- **supabase:** primary source for backend and database security.
- **playwright / playwright-mcp:** adopt Playwright practice. Skip MCP.
- **web-interface-guidelines:** adapt the rules as a checklist. Do not run `install.sh`.
- **lighthouse:** adopt as the measurement step, with variability handling.
- **vercel/vercel:** adopt the help-first and consent principles.

## 5. Install and execution risk register
| Repo | Risk | Our handling |
|---|---|---|
| ui-ux-pro-max | Python scripts that load `.env` files, call external APIs, fetch remote images, run `npx shadcn@…`. An npm CLI. About 2 MB of data. | Do not install or run. |
| web-interface-guidelines | `install.sh` downloads with curl into `~/.claude`, `~/.cursor`, `~/.config/*` and appends to a rules file. | Do not run. Use a pinned snapshot idea instead. |
| agent-skills deploy | `--temporary` anonymous deploy, `git add .`, `.env` grep and export. | Don't adopt those behaviours. |
| playwright-mcp | Not a security boundary. Persistent browser profile on disk. | Skip MCP. |
| supabase | `.mcp.json` points to a hosted MCP endpoint. | Do not connect it. |
| assimovt | Recommends `npx skills add`. | Do not use. |
| lighthouse | Needs Node 22.19 or newer and launches Chrome. | Check Node before a later phase. Per-project, with approval. |
| next.js `next-dev-loop` | Needs `/_next/mcp` and `agent-browser`. | Don't adopt. |

## 6. Outdated or risky approaches found
1. **Middleware is `proxy.ts` in Next.js 16.** **Resolved in Phase 2:** both files are now version-aware (16+ uses `proxy.ts`/`proxy`; 15 and earlier use `middleware.ts`/`middleware`). See [phase-2-decisions.md](phase-2-decisions.md).
2. Supabase: use `getClaims()`, never `getSession()`, on the server. `@supabase/ssr` is labelled beta. `anon` and `service_role` are the older key names. Legacy `auth-helpers` are superseded.
3. Lighthouse default runs do not give lab INP (the audit is timespan-only). Lighthouse 13.6 has no PWA category.
4. Playwright's maintainers advise the CLI over MCP for coding agents.
5. Docs were read from Next.js `canary`. Stable behaviour may differ.

## 7. Phase 2 additions (2026-11-28)
| Source | Owner | Licence | Read | Use |
|---|---|---|---|---|
| supabase/supabase docs (more pages) | Supabase | Apache-2.0 | tables, cascade-deletes, indexes, RLS performance, database-migrations, functions (overview, auth, secrets), SSR client and advanced guide | Primary backend source |
| supabase/supabase-js `GoTrueClient.ts` | Supabase | MIT | TSDoc for `getSession`, `getUser`, `getClaims` | Auth-method rule |
| Claude Code docs: sub-agents and skills pages | Anthropic | docs | via fetch | Frontmatter and preloading verification |
| `anthropic-skills:skill-creator` (local, enabled) | Anthropic | Apache-2.0 | `SKILL.md` in full, `quick_validate.py` | Authoring and testing method |
| Release metadata: next.js v16.4.6, playwright v1.65.1, lighthouse v13.6.0 and v12.8.2, vercel CLI | vendors | | `package.json` engines | Node compatibility |

New findings:
- Lighthouse 13.x needs Node `>=22.19`, and the local Node is 22.18.0.
- `Agent(...)` allowlists are ignored for subagents, which can spawn subagents up to three levels deep.
- skill-creator's validator rejects Claude Code-only frontmatter fields.

## 8. Limits of this research
Not read: most individual skills in assimovt (14) and taste (33), all templates and playbooks in quitecommlt, the 108 KB react-best-practices compilation, vercel/examples code, Playwright visual-testing docs, Vercel's own docs, and WCAG and MDN. Findings marked "named only" or "headings only" must not be treated as verified content.
