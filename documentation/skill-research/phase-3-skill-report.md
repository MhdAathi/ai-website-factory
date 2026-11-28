# Stage 2 Phase 3: skill creation report

Date: 2026-11-28. Eight project skills were created in `.claude/skills/`, following the structure of the enabled Anthropic `skill-creator` (`SKILL.md` plus `references/`, `assets/` and `evals/`).

## 1. Skills
| Skill | SKILL.md | Supporting files | Preloaded by | Evals |
|---|---|---|---|---|
| client-discovery | 61 lines | `references/questionnaire.md`, `assets/brief-template.md`, `assets/requirements-template.md` | project-manager | 2 cases |
| website-planning | 73 | `assets/sitemap-template.md`, `assets/architecture-template.md` | project-manager | — |
| ui-ux-design | 64 | `references/generic-tells.md`, `references/ui-checklist.md`, `assets/design-system-template.md` | ui-ux-designer, frontend-developer | qualitative |
| nextjs-development | 62 | `references/performance.md`, `references/review-checklist.md` | frontend-developer, code-reviewer | — |
| backend-development | 59 | `references/schema-and-rls.md`, `references/auth-nextjs.md`, `references/review-checklist.md` | backend-developer, code-reviewer | 2 cases |
| responsive-testing | 61 | `references/test-patterns.md`, `assets/playwright.config.template.ts` | qa-engineer | — |
| seo-optimization | 55 | `references/jsonld-types.md`, `references/lighthouse.md` | seo-specialist | 2 cases |
| deployment | 63 | `references/go-live-checklist.md` | none (`disable-model-invocation: true`, `/deployment` only) | — |

Total: 1,212 lines across all files (excluding evals). Only `SKILL.md` loads at start; references load on demand.

## 2. Validation (all 8 pass)
- **Official validator:** `skill-creator/scripts/quick_validate.py`, run in an isolated venv (`scratchpad/venv`, PyYAML 6.0.4, nothing installed globally). For `deployment` it ran on a copy with the Claude-only keys stripped. On the real file it rejects `argument-hint` and `disable-model-invocation`, as expected, because they aren't in the portable spec.
- **Claude Code frontmatter check:** keys against the documented field list, boolean types, `name` equals the folder name, `description` plus `when_to_use` at 1,536 characters or fewer.
- **Size and reference check:** `SKILL.md` at most 100 lines, references at most 150, assets at most 60. No orphan or missing referenced files, and no placeholder text.
- **Duplication scan:** no line over 40 characters is repeated between skills and the rules, agents or `CLAUDE.md`.
- **Mapping check:** every skill named in agent frontmatter exists, and `deployment` is preloaded nowhere.

## 3. Before/after comparisons (skill-creator method: with versus without the skill, scripted grading, official aggregator)
| Skill | Model | With skill | Without | Δ tokens / time | Reading |
|---|---|---|---|---|---|
| client-discovery | Sonnet | **100%** (11/11) | 37% | +7k / +16 s | Strong. The baseline had no requirement IDs, no P0–P2, no out-of-scope section, no numeric non-functional requirements and no Given/When/Then. |
| backend-development | Sonnet | 100% (13/13) | 100% | +8k / +14 s | **Not discriminating.** The baseline already gets `security-rules.md` (getClaims, proxy.ts) through CLAUDE.md. Differences were qualitative only. |
| seo-optimization | Haiku | **100%** (12/12) | 73% | +7k / +14 s | Real baseline defects: preview deployments indexable, and the Lighthouse Node incompatibility missed. |

**Grader corrections, all disclosed in each benchmark's notes:** FR ids inside question tables, lowercase "then", implicitly indexed primary-key and unique columns, section-level severity, titles kept in the audit table, and sitemap comments. Each was confirmed against the actual output before changing the grader.

**ui-ux-design (qualitative):**
- The direction was grounded in the client's subject.
- The first draft was rejected and its revisions recorded.
- All contrast ratios were recomputed independently and are correct.
- All states and breakpoints are present.
- Missing routes in the plan were caught.
- One tweak followed: a wireframe length guide (~80 lines).

Workspaces, benchmarks and static review pages are in the session scratchpad (`evals/*-workspace`, `evals/*-review.html`) and are not in the repo.

## 4. Trigger review (static, for all 8)
Descriptions were reviewed against near-miss requests. The automated trigger-eval loop wasn't run, because you decided to tune triggers only when a skill misfires.

| Request | Should trigger | Must not trigger | Disambiguated by |
|---|---|---|---|
| "New client wants a site, here are my notes" | client-discovery | website-planning | "new client", "call notes" |
| "What pages does this site need?" / "make a sitemap" | website-planning | seo-optimization | planning: "sitemaps and page structure"; SEO: "sitemap.xml" |
| "Generate sitemap.xml and robots.txt" | seo-optimization | website-planning | "Not for sitemap.xml" in planning |
| "Pick colours and fonts" / "this looks generic" | ui-ux-design | nextjs-development | "Not for visual design decisions" in nextjs |
| "Hook the form up to the action" | nextjs-development | backend-development | nextjs: "wiring forms to Server Actions" |
| "Write the Server Action that saves bookings" | backend-development | nextjs-development | "Not for … API implementation" in nextjs |
| "Is this page accessible?" | responsive-testing (verify) or ui-ux-design (spec) | — | **Overlap accepted**: designer and QA both own a11y, at different stages |
| "Run Lighthouse" | seo-optimization | responsive-testing | "Not for Lighthouse" in testing |
| "Deploy this" | none automatically | — | `disable-model-invocation`; the user types `/deployment` |

**Known gap:** "deploy this" typed in plain words won't load the deployment skill. `CLAUDE.md` already says never to deploy without approval, but it doesn't mention `/deployment`. A one-line addition there is recommended (not made, because `CLAUDE.md` is out of scope).

## 5. Findings to act on
1. ~~`coding-standards.md` is outdated for Next.js 16~~ **Fixed in the final cleanup.** The image rule is now version-aware (`loading="eager"` or `fetchPriority="high"` on 16+, `preload` only in the documented cases, `priority` on 15 and earlier).
2. ~~`CLAUDE.md` should mention `/deployment`~~ **Fixed in the final cleanup.** A "Deployment" section now documents it.
3. **backend-development needs discriminating test cases:** `contracts.md`, storage policies, Edge Function `verify_jwt`. Reconsider its preload cost if they still show no difference.
4. **The Playwright config template is not type-checked.** Playwright isn't installed in the factory. Check it in the first client project.

## 6. Node and Lighthouse
- **Current Node:** v22.18.0, from the official macOS installer (`org.nodejs.node.pkg`). No version manager is installed.
- **Homebrew attempt:** `node@22` (keg-only, side-by-side) failed because Xcode Command Line Tools are missing. Nothing changed.
- **Prepared upgrade:** the official Node **v22.23.5 LTS (Jod)** installer is downloaded to the scratchpad. Its SHA-256 matches `SHASUMS256.txt`, it is signed by the Node.js Foundation and notarised by Apple. Installing it upgrades the existing installation in place and **requires sudo**, so it is left for the user to run.

## 7. Final cleanup (Stage 2 closure)
**Changes:** `coding-standards.md` image rule is now version-aware; `CLAUDE.md` has a "Deployment" section for `/deployment`; `backend-development` had baseline restatements removed (SKILL.md 1,318 → 1,259 tokens, all files 3,657 → 3,538, about 3%, because it was already mostly Supabase-specific); the JSON-LD escape in `security-rules.md` and `seo-optimization-research.md` was restored (a single-backslash `<` had been decoded to a bare `<` when written).

**Does code-reviewer need `backend-development` preloaded?** Measured on a migration with 10 seeded defects (`backend-development/evals/migration-review`), Sonnet, one run per configuration:

| Configuration | Defects found | Explicitly states "static review, not executed" | Tokens | Words |
|---|---|---|---|---|
| No skill (rules and `CLAUDE.md` only) | 9/9 | no | 80.6k | 1,663 |
| Review checklist only | 9/9 | yes | 77.3k | 1,249 |
| Full skill (new) | 9/9 | yes | 79.3k | 1,430 |
| Full skill (before cleanup) | 9/9 | yes | 79.3k | 1,443 |

- Detection is identical. The only difference is the "not executed" statement, a convention the skill sets. Token and time differences are within noise at n=1.
- The cleanup lost nothing measurable (new versus old skill).
- code-reviewer's `tools` allowlist has no `Skill` tool, so by the documented behaviour it can only receive skill content through preloading.
- **Recommendation (not applied, since the agent mapping was approved):** replace the `backend-development` preload in `code-reviewer.md` with a one-line pointer to `.claude/skills/backend-development/references/review-checklist.md`. That saves about 1.26k tokens per start and kept 100% of the measured value. Leave the `nextjs-development` preload until it is measured the same way. It was not tested.
- Keep `backend-development` preloaded for backend-developer for now, but its value is **unproven**: baseline also passed its two earlier cases. It needs a case where models tend to be wrong, such as Next.js 16 `proxy.ts` session refresh code.

**Caveats:** n=1 per configuration, and the seeded defects are well-known patterns. A grader bug (a "do not run on staging" phrase matched a "not run" check) was caught and fixed before these numbers were final.
