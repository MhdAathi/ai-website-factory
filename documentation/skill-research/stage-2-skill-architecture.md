# Stage 2: final skill architecture

Status: **final draft for approval** (2026-11-28). No skills have been created. Verification and decisions are in [phase-2-decisions.md](phase-2-decisions.md). Sources are in the other files in this folder.

## 1. Shared conventions
**Layout** (follows skill-creator):
```
.claude/skills/<name>/
├── SKILL.md       ≤ ~100 lines: purpose, triggers, inputs, outputs, workflow, quality checks
├── references/    detail loaded on demand, ≤ ~150 lines each, one level deep
├── assets/        output templates, ≤ ~60 lines each
└── evals/         test cases (only for skills tested with evals)
```
**Frontmatter:**
- `name` is kebab-case, at most 64 characters.
- `description` is at most 1024 characters with no angle brackets. It covers what the skill does, when to use it, and a short "not for" list to stop near-miss triggers.
- Only `deployment` adds `disable-model-invocation: true` and an `argument-hint`.
- No `allowed-tools`, so no pre-approved permissions.

**Content rules:**
- Rules in `.claude/rules/` and `CLAUDE.md` already load into every agent. Skills cite them by filename and never restate them.
- The workflow stages and approval gates live in `CLAUDE.md`. Each skill states only its own stage.
- Agent file ownership lives in the agent files, and skills never change it.
- Original wording only. Credits stay in `documentation/skill-research/`.
- No scripts, MCP servers, or new dependencies in v1. Any package a skill needs is proposed to the user, never installed silently.
- **Every skill starts with "check the project".** Read `package.json` for versions (Next.js, React, Tailwind, `@supabase/ssr`, Playwright) and the existing `docs/`, then advise for *that* project.

**Every skill ends with** a report of 10 lines or fewer: done, files changed, checks run, open issues.

## 2. Mapping
| Skill | Stage | Preloaded into | Also used by | Owns (in `projects/<client>/`) |
|---|---|---|---|---|
| client-discovery | 1–2 | project-manager | main session (web research) | `docs/plan/brief.md`, `requirements.md`, `research.md` |
| website-planning | 3–4 | project-manager | main session (architecture) | `docs/plan/sitemap.md`, `tasks.md`, `architecture.md` |
| ui-ux-design | 5 | ui-ux-designer, frontend-developer | | `docs/design/` |
| nextjs-development | 7 | frontend-developer, code-reviewer | | UI code in frontend-owned paths |
| backend-development | 7 | backend-developer, code-reviewer | | `supabase/`, server code, `docs/api/contracts.md` |
| responsive-testing | 8 | qa-engineer | | `tests/`, `docs/qa/` |
| seo-optimization | 9 | seo-specialist | | `src/lib/seo/`, `sitemap.ts`, `robots.ts`, `docs/seo/` |
| deployment | 11 | **none** (not preloadable) | main session via `/deployment` | deployment log in `docs/plan/tasks.md` |

## 3. Skill specifications

### 3.1 client-discovery
- **Purpose:** turn a client's request into a testable brief and requirements.
- **Triggers:** new client or project, call notes, client emails, questionnaire, requirements, PRD, user stories, acceptance criteria, competitor research. **Not for** design, code, or SEO audits.
- **Inputs:** client material (notes, emails, transcript, existing URL).
- **Outputs:** `brief.md`, `requirements.md`, `research.md`.
- **Workflow:**
  1. Extract facts.
  2. Check gaps against the questionnaire. Ask at most 3 questions that change the output, and label assumptions for the rest.
  3. Classify the project type: corporate, business, landing page, portfolio, web app, dashboard, or booking. This decides which sections apply.
  4. Write the brief.
  5. Write requirements. Use IDs (`FR-01`) and P0/P1/P2 with 5 or fewer P0s. Non-functional targets are numeric (performance, WCAG 2.2 AA, browsers, SEO). Web apps get user stories with Given/When/Then acceptance criteria; sites get acceptance criteria per page.
  6. Write Out of Scope and Open Questions.
  7. For stage 2 research: a competitor table with source URLs, and no invented data.
- **References:** `questionnaire.md`, `requirements-guide.md`, `research-guide.md`. **Assets:** brief and requirements templates.
- **Quality checks:** every requirement is testable and has an ID; assumptions are labelled; Out of Scope exists; every research claim has a source.

### 3.2 website-planning
- **Purpose:** turn requirements into structure, scope, tasks, and technical decisions.
- **Triggers:** sitemap or page structure, information architecture, navigation, user journeys, MVP or scope, task breakdown, architecture or stack decisions. **Not for** `sitemap.xml` or robots (SEO) or wireframes (design).
- **Inputs:** `brief.md`, `requirements.md`.
- **Outputs:** `sitemap.md` (route table, navigation, journeys), `tasks.md`, `architecture.md`.
- **Workflow:**
  1. Pick the template (`corporate-website` or `web-application`).
  2. Build the route table: path, purpose, requirement IDs, rendering (static, ISR, or dynamic), auth, data, SEO type. Use route groups such as `(marketing)`, `(app)` and `(auth)`.
  3. Plan navigation (primary, footer, utility).
  4. Map journeys per key goal, from entry to conversion, as routes.
  5. Split MVP from later work.
  6. Record architecture decisions with reasons: Next.js version, rendering, data, auth, hosting, integrations, risks. Record deviations from the default stack only.
  7. Write tasks: one owner each, with dependencies. Mark the stage 6 gate.
- **References:** `route-table.md`, `architecture-checklist.md`. **Assets:** sitemap, architecture and tasks templates.
- **Quality checks:** every P0 maps to a route and a task; every route has rendering and auth decided; no orphan pages; every task has one owner.

### 3.3 ui-ux-design
- **Purpose:** a distinctive, accessible design direction and buildable specs.
- **Triggers:** design system, tokens, palette, typography, wireframes, layout, responsive behaviour, accessibility spec, UX review, "looks generic". **Not for** writing component code.
- **Inputs:** brief, requirements, sitemap, brand assets.
- **Outputs:** `design-system.md` (direction statement and tokens), `wireframes/<page>.md`, `accessibility.md`.
- **Workflow:**
  1. Ground the work in the subject: industry, audience, primary job.
  2. Draft a direction plan: named palette plus semantic colours, type roles and scale, layout concept, one signature element, motion stance.
  3. Review the plan against the brief. Run the generic-tells check and the swap test, then revise and note why.
  4. Wireframe each route with sections, hierarchy, states (empty, loading, error, success) and breakpoints (375/768/1280/1536).
  5. Write the accessibility spec: computed contrast ratios, focus order, keyboard behaviour, target sizes.
  6. Write handoff notes.
- **For frontend-developer (preloaded):** apply the tokens, and run the UI checklist before handoff.
- **References:** `generic-tells.md`, `ui-checklist.md`, `tokens-guide.md` (maps to the project's Tailwind version). **Assets:** design-system and wireframe templates.
- **Quality checks:** passes the swap test; every colour pair meets AA with its ratio stated; every page has all states and breakpoints; tokens cover every value used.

### 3.4 nextjs-development
- **Purpose:** correct, fast App Router UI for the installed Next.js version.
- **Triggers:** build or refactor pages, layouts and components; Server versus Client Components; data fetching; caching; forms UI; images and fonts; performance; reviewing Next.js or React code. **Not for** database, auth or API internals, or metadata.
- **Inputs:** wireframes and design system, `docs/api/contracts.md`, `package.json`, `next.config.*`.
- **Outputs:** code in frontend-owned paths and a handoff note.
- **Workflow:**
  0. Check versions (Next.js, React, Tailwind, the caching flags in use).
  1. Reuse existing components.
  2. Follow the route file conventions.
  3. Default to Server Components.
  4. Fetch on the server, in parallel, with Suspense. Mutations go through backend-owned Server Actions according to the contract.
  5. Build all UI states.
  6. Apply the performance priorities: waterfalls, then bundle, then server, then client, then re-renders.
  7. Verify: lint, `tsc`, build, viewport check.
- **References:** `server-client.md`, `data-and-caching.md` (version notes; Cache Components only if the project enables them), `performance.md` (about 15 distilled rules), `review-checklist.md`.
- **For code-reviewer (preloaded):** use the review checklist.
- **Quality checks:** gates pass; no page-level `"use client"` without a reason; no server module imported on the client; no secrets in client code; images sized; output matches the spec.

### 3.5 backend-development
- **Purpose:** a secure data layer, auth and APIs, with Supabase and Postgres as the default.
- **Triggers:** schema, tables, relationships, constraints, indexes, migrations, RLS, Supabase Auth, roles and permissions, Route Handlers, Server Actions, storage buckets, Edge Functions, webhooks, integrations, reviewing such code. **Not for** static sites with no data, or UI.
- **Inputs:** requirements, `architecture.md`, route-level auth and roles from `sitemap.md`.
- **Outputs:** `supabase/migrations/*.sql`, `seed.sql`, server code, `docs/api/contracts.md`, `.env.example` entries (names only).
- **Workflow:**
  0. Check that a backend is needed. Check versions: Next.js (`proxy.ts` or `middleware.ts`), `@supabase/ssr`, and the key type (publishable or legacy anon).
  1. Model the data: primary keys (identity or uuid), foreign keys with an explicit ON DELETE, NOT NULL, UNIQUE and CHECK constraints, `timestamptz`, indexes on foreign keys and policy columns.
  2. Write a migration with `supabase migration new`. Dashboard edits happen on local only, captured with `db diff`.
  3. Enable RLS on every exposed table, revoke default grants, and write policies per role and operation with `(select auth.uid())`. Run the verification query.
  4. Auth: `@supabase/ssr` clients and session refresh in the version-correct interceptor. Authorisation follows the `security-rules.md` getClaims/getUser/getSession rule.
  5. APIs: validate with Zod, authorise inside every handler, return typed errors.
  6. Write storage policies on `storage.objects`.
  7. Use Edge Functions only for webhooks, jobs or third-party secrets. Keep `verify_jwt` on and use the admin client sparingly.
  8. Write the contracts doc.
- **References:** `schema-design.md`, `rls-patterns.md`, `auth-nextjs.md`, `migrations.md`, `edge-functions.md`, `review-checklist.md`.
- **For code-reviewer (preloaded):** use the review checklist.
- **Quality checks:** every exposed table has RLS and at least one policy; no secret or service-role key in client-reachable code; every endpoint validates and authorises; migrations apply cleanly. That last check needs the Supabase CLI and Docker (decision B); until then, review only.

### 3.6 responsive-testing
- **Purpose:** prove features work across viewports and browsers and are accessible.
- **Triggers:** QA, testing, Playwright, end-to-end, responsive, mobile, tablet or desktop checks, accessibility audits, axe, form testing, regression, bug reports. **Not for** Lighthouse or SEO audits, or implementing fixes.
- **Inputs:** acceptance criteria, the route table, wireframe states and breakpoints, a local or preview URL.
- **Outputs:** `tests/e2e/*.spec.ts`, `playwright.config.ts`, `docs/qa/report.md`, `docs/qa/bugs.md`.
- **Workflow:**
  0. Check that Playwright is in the project. If not, propose adding it as a dev dependency; never install globally.
  1. Map acceptance criteria to tests.
  2. Set up projects: Chromium, Firefox and WebKit, plus mobile and tablet devices, at the breakpoint widths.
  3. Use role and label locators and web-first assertions, with isolated data.
  4. Run responsive checks per route: no horizontal scroll, working navigation, target sizes.
  5. Run axe per route (serious or critical issues fail) plus the manual checklist.
  6. Test forms: empty, invalid, valid, server error, double submit.
  7. Run, report, log bugs with an owner, retest.
- **References:** `playwright-setup.md`, `test-patterns.md`, `manual-a11y-checklist.md`. **Assets:** config and accessibility-spec templates.
- **Quality checks:** every acceptance criterion has a test or a manual check; all projects pass; no fixed waits; axe shows no serious or critical issues.

### 3.7 seo-optimization
- **Purpose:** technical SEO and discoverability.
- **Triggers:** SEO, titles and descriptions, Open Graph and social previews, JSON-LD and schema.org, `sitemap.xml`, `robots.txt`, canonical URLs, Lighthouse, Core Web Vitals, semantic HTML audit, content optimisation. **Not for** layout changes or the planning sitemap.
- **Inputs:** the route table's SEO types, built pages, business details, the production domain.
- **Outputs:** `src/lib/seo/` helpers, `sitemap.ts`, `robots.ts`, `docs/seo/audit.md` (with an Open Graph image spec for frontend; decision E).
- **Workflow:**
  1. Plan metadata per route: title of 60 characters or fewer, description of 155 or fewer, canonical, Open Graph and Twitter tags, index or noindex.
  2. Build helpers that pages call from `generateMetadata`.
  3. Add JSON-LD by page type, with `<` escaped.
  4. Write `sitemap.ts` (indexable routes only) and an environment-aware `robots.ts` (non-production blocked).
  5. Run the semantic audit.
  6. Run Lighthouse. Check Node against Lighthouse's engines first (decision A). Use mobile and desktop, at least 3 runs, and report the median and range. No lab-INP claims.
  7. Write content recommendations.
  8. Report, with an owner for each fix.
- **References:** `metadata-checklist.md`, `jsonld-types.md`, `lighthouse-guide.md`, `semantic-audit.md`.
- **Quality checks:** unique titles and descriptions; valid JSON-LD; sitemap is complete; previews are noindex; Lighthouse is reported with versions, runs and median.

### 3.8 deployment
- **Purpose:** a safe, approved release to Vercel, plus Supabase.
- **Frontmatter:** `disable-model-invocation: true` and `argument-hint: [preview|production|rollback]`. It runs only when the user types `/deployment`, in the main session.
- **Inputs:** final approval recorded in `tasks.md`; QA, review and SEO reports; `.env.example`; a linked per-client Vercel project.
- **Outputs:** a deployment log entry: URL, commit, checks, rollback target.
- **Workflow:**
  0. Gate: stop unless the stage 10 approval is recorded.
  1. Read-only state check: git status and remote, `.vercel/project.json`, `vercel whoami`, `vercel --help` for the installed version.
  2. Pre-flight: lint, `tsc`, build, tests, a secrets check on staged files, and environment variable *names* against `.env.example`. You enter the values.
  3. Supabase production checklist: RLS, migrations applied with approval, SMTP, backups/PITR, advisors, auth redirect URLs.
  4. Preview deploy, with approval before any push.
  5. Smoke test the preview.
  6. Ask for explicit production approval.
  7. Promote or deploy to production.
  8. Verify: key routes, forms, auth, robots indexing on production only.
  9. Domain and DNS, checked against Vercel's current docs at the time.
  10. Record the rollback target. The app rolls back with Vercel rollback or promote; the database with a forward fix or PITR.
- **References:** `go-live-checklist.md`, `vercel-workflow.md`, `supabase-production.md`, `rollback.md`.
- **Quality checks:** every gate is recorded; `.env` is never read; no `git add .`, no `--temporary`, no `--prod` without approval; rollback path recorded before production.

## 4. How the skills avoid duplication
| Concern | Single source | Everyone else |
|---|---|---|
| Security baseline (incl. Supabase auth methods) | `.claude/rules/security-rules.md` | cites it |
| Design baseline (tokens, a11y, motion) | `.claude/rules/design-standards.md` | ui-ux-design adds process and checklist |
| Coding baseline | `.claude/rules/coding-standards.md` | nextjs and backend add decisions |
| Stages and approvals | `CLAUDE.md` | skills name their stage only |
| Requirements | client-discovery | downstream reads `requirements.md` |
| Routes and rendering | website-planning | design, dev, SEO and QA read `sitemap.md` |
| Accessibility rules | ui-ux-design `ui-checklist.md` | QA's manual checklist links to it |
| Metadata | seo-optimization | nextjs-development leaves `generateMetadata` slots |
| Server actions and contracts | backend-development | nextjs-development consumes the contract |

## 5. Token budget
| Item | Budget |
|---|---|
| Description | ≤ 1024 characters (aim ~300). Always in context, except `deployment` |
| `SKILL.md` | ≤ ~100 lines. Injected at agent start where preloaded |
| Reference / asset | ≤ ~150 / ~60 lines. On demand only |
| Preload cost | Frontend and code-reviewer each carry 2 skills, about 200 lines. Accepted for review quality |

## 6. Build order (after approval)
1. client-discovery
2. website-planning
3. ui-ux-design
4. nextjs-development
5. backend-development
6. responsive-testing
7. seo-optimization
8. deployment

For each skill: draft, structural and size check, trigger review, evals per decision D, report.
