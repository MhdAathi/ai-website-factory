# Stage 8: final audit and readiness assessment

Date: 2026-11-30. Read-only audit of the whole factory. **No finding below has been fixed.** Each has a proposed fix for your decision. Nothing was committed, pushed, deployed, installed or modified apart from this report and the roadmap. Fresh template copies and logs are in the session scratchpad.

## Verdict: READY FOR CONTROLLED PILOT PROJECTS
Not ready for regular client projects. A pilot means one real project (the waiting corporate site), run end to end with you watching every gate, with the "before the pilot" items below done first.

**Evidence for the pilot status**
- Every validator passes when run fresh, and the checkers were proven able to fail (mutation tests in Stages 6 and 7).
- Both templates install from their own lockfiles, lint, type-check and build with zero warnings, and `npm audit` reports 0 vulnerabilities.
- The 24 request-only security specs pass against the fresh builds, and 19 fail against a deliberately insecure server.
- A code-level review of every Server Action, Route Handler and the migration found no authentication gap, XSS sink, secret exposure or logging of personal data.
- Git history is untouched (one commit, local equals remote), and no deployment artefact, workflow file, hook or secret exists.

**Evidence against "regular client projects"**
- The workflow has **never been run end to end** on a project, so its handovers, gates and hand-offs are untested in use.
- **No browser or device test has ever run** (Playwright browsers are not installed).
- `/deployment`, Vercel staging, promote and rollback, and the CI template have **never been executed**.
- The Supabase auth flow, RLS and migration **have never run** against a database.
- Every control on agent behaviour is an **instruction**; there is no settings file, hook or permission rule enforcing any of it (H-1, H-2).

## 1. What was run (exact results, 2026-11-30)
| Check | Result |
|---|---|
| Skill validator (`validate_skill.py`, scratchpad) | 9 of 9 pass (copywriting under its pinned exemption). See H-6: not reproducible from the repo |
| Workflow checker | PASS 83, FAIL 0 |
| QA documentation checker | PASS 106, FAIL 0 |
| Deployment documentation checker (CLI help only, network denied) | PASS 101, FAIL 0, SKIPPED 0 |
| Agent parsing (frontmatter, name, model, skills exist) | 7 of 7 OK |
| All Markdown links in the repository | 106 checked, 0 broken |
| Corporate template, fresh `npm ci` from its lockfile | install OK (364 packages); ESLint exit 0; `tsc` exit 0; build exit 0 (8 static routes); `npm audit` 0 vulnerabilities; `--audit-level=high` exit 0; 0 warnings in lint, tsc and build |
| Web application template, fresh `npm ci` | install OK (374 packages); ESLint exit 0; `tsc` exit 0; build exit 0 (12 routes, protected pages dynamic); `npm audit` 0 vulnerabilities; 0 warnings |
| Request-only security specs on the fresh builds | corporate 5 of 5, web application 19 of 19 |
| Not executed | browser tests, device tests, axe scans, the console, link and image spec, any database or Supabase run, `/deployment`, CI on GitHub |
Only known notice: npm reports ESLint 9.39.5 as no longer supported (M-1).

## 2. Cross-system consistency
| Area | Result |
|---|---|
| Agent responsibilities and ownership | Consistent. The ownership map resolves all 97 template files to exactly one owner; each stage output is writable by its agent. Enforced by instruction only (H-1). |
| Skill mappings | Consistent: agent preloads match the workflow cards; deployment and copywriting are not preloaded by anyone. |
| Agent handovers | **Gap:** the handover format exists but no agent file mentions it (H-4). |
| Project workflow and stages | Consistent with `CLAUDE.md` (11 stages). **Conflict:** the `website-planning` skill's `tasks.md` format differs from the tracker (H-3). |
| Gates G1 to G5 | Consistent across the workflow, QA and deployment documents and the template tracker. `CLAUDE.md` names G1 (stage 6) and G2 and points to G1 to G5; G3, G4 and G5 are defined in `documentation/workflow/approval-gates.md` and mirrored by the deployment skill's steps, not named in `CLAUDE.md` itself. |
| Deployment restrictions | Intact and tested: skill hash unchanged, user-invoked only, no agent preloads it or has the Skill tool, the four Bash agents carry a no-push, no-deploy rule. |
| Template compatibility | Compatible with the rules (Next.js 16, `proxy.ts`, security headers, `getClaims`), the QA starter specs and the ownership map. |
| QA requirements | Consistent: four widths everywhere, one severity vocabulary, the QA agent recommends and never approves. |
| GitHub and Vercel procedures | Consistent with the deployment skill and checklist; staged production setting documented as a user action. |

## 3. Security audit
| Area | Finding |
|---|---|
| Agents running destructive commands | **Not constrained.** Only database commands are covered. Nothing mentions `rm -rf`, `git reset --hard`, `git clean`, `npm publish`, global installs or `sudo`. Four agents have Bash. Only Claude Code's default permission prompts stand in the way (H-1). |
| Unapproved Git operations | None occurred (reflog: one commit; `origin/main` equals `main`). Prevented only by instructions and prompts (H-1). |
| Unapproved deployment | None occurred; no `.vercel`, `vercel.json`, workflow or hook exists. Layers 1 to 5 of the safety stack are verified; layers 6, 8 and 9 depend on you (Vercel setting, GitHub plan, permission proposal). |
| Secrets and environment variables | Clean. No secret-like strings (3 pattern hits are detection rules and a commented placeholder); no `.env` file; only `.env.example` files; no `NEXT_PUBLIC_` secret; no service key referenced in source. |
| Authentication and authorisation | Clean in code (`getClaims`, `getUser` for sensitive actions, 404 for non-admins, owner-scoped queries). **Never exercised against a real Supabase project.** |
| Supabase RLS | Migration reviewed and syntax-checked; **never executed**. No automated two-user test exists yet (H-5). |
| API and Server Action protection | Every action and handler authenticates or validates first. Rate limiting is in memory per instance (M-2). |
| Approval recording | The project manager can technically write the gate record (H-2). |
| CI permissions | The CI template is `contents: read`, no secrets, SHA-pinned actions, no deploy step. It has not run on GitHub. |

## 4. Findings
**Blockers for "regular client projects"** (not for a controlled pilot; the pilot is how they are cleared)
- **B-1** The agent workflow has never run end to end on a project. *Fix:* the pilot.
- **B-2** No browser, device or axe test has ever run. *Fix:* with your approval install `@playwright/test` and browsers in the pilot project and run the QA framework.
- **B-3** `/deployment`, Vercel staging, promote and rollback, and GitHub CI have never run. *Fix:* a first preview deployment in the pilot, then a rollback drill on a preview.

**High priority (do before the pilot starts; each needs your decision)**
- **H-1 No enforcement of agent limits.** No settings, hooks or permission rules exist; destructive local commands are unmentioned. *Proposed:* create a project `.claude/settings.json` applying `documentation/deployment/proposed-permissions.json` plus `ask` rules for `rm -rf`, `git reset --hard`, `git clean`, `npm publish`, `npm install -g` and `sudo`; add the same commands to the "never run" line of the four Bash agents. Note these rules are guardrails: variants such as `git -C . push` are not matched. *Files:* new `.claude/settings.json`, four agent files, `proposed-permissions.json`.
- **H-2 Approval integrity.** `project-manager` owns `docs/plan/**` and has Write, so it could write the gate record. *Proposed:* move the gate record to a separate file `docs/plan/approvals.md`, owned by the main session only, and add an `ask` permission rule on Write and Edit for that path, so any write, including by an agent, shows you a prompt. Verify the exact rule syntax against the permissions documentation first. *Files:* both templates' `tasks.md`, the ownership map, `task-tracking.md`, `approval-gates.md`, `qa-approval-checklist.md`, the checkers, plus `settings.json`.
- **H-3 `website-planning` skill conflicts with the tracker.** It defines IDs like `T-01`, a `Covers` column, `GATE-6` rows and different statuses, and the project manager preloads it, so stage 3 will produce a conflicting `tasks.md`. *Proposed:* update the skill's format section to the tracker columns, keep a `Covers` column (requirement ids) in the tracker and templates, and drop the `GATE-` rows. *Files:* `.claude/skills/website-planning/SKILL.md`, `task-tracking.md`, both `tasks.md`, the workflow checker.
- **H-4 Agents do not know the handover format.** Zero mentions in all seven files; it works only if each task brief carries it. *Proposed:* one rule line per agent: return a `HANDOVER` block per `documentation/workflow/handover-format.md` (the project manager returns the delegation plan). *Files:* seven agent files.
- **H-5 Web application template unverified end to end.** No two-user authorisation spec exists, and the migration and auth flow have never run. *Proposed:* before the first web app, run it on a disposable Supabase project, write the two-user spec into `documentation/qa/starter-tests/`. Not needed for a corporate pilot.
- **H-6 Skill validator is not reproducible from the repo.** It lives in the session scratchpad, needs a scratchpad PyYAML environment, and imports a script from the previous account's synced `skill-creator` folder, contradicting the factory's own "no account-synced dependencies" rule. *Proposed:* add a self-contained validator to the repo (standard library only, checking frontmatter, sizes, references and the vendored exemption) and keep it next to the other checkers.
- **H-7 The Stage 2.5 to 7 work is uncommitted.** GitHub holds only Stages 1 and 2; the rest exists on one Mac. *Proposed:* commit and push with your approval (a list of files will be shown first). Scratchpad-only assets (Serena pilot, validators) would be lost on cleanup.
- **H-8 Contact delivery is not implemented** (by design; production returns an error). Every client site with a form needs a provider chosen and wired in, and a shared rate-limit store before launch. *Proposed:* decide per project at stage 4.

**Medium**
- **M-1** ESLint 9.39.5 is unsupported per npm; ESLint 10 needs peer overrides today. Revisit when `eslint-config-next` supports it.
- **M-2** Rate limiter is per instance and trusts `x-forwarded-for`. Documented as a launch gate.
- **M-3** The built-in Explore and Plan agents start **without** `CLAUDE.md` (Claude Code documentation), so they bypass our rules. The workflow uses neither for project work. *Proposed:* one line in `agent-workflow.md`: never use built-in or general-purpose agents for project code changes.
- **M-4** Email-link tokens are consumed on GET and can be burned by link scanners; password change needs no current password after recovery. Both documented as launch decisions.
- **M-5** Per-agent start cost is about 7.3k to 9.1k tokens (project manager highest). Acceptable; no change proposed.
- **M-6** Roadmap numbering: the roadmap's "Stage 8: first real project" collides with this audit stage; it is renamed Stage 9 in the roadmap update.

**Optional future improvements** (do not add now)
- A hook in the agents' frontmatter that blocks writes outside an agent's owned paths (Claude Code supports `hooks`, `disallowedTools` and `permissionMode` there). Worth it only if the pilot shows ownership violations.
- Copy `ci.yml`, the PR template and the QA starter specs into the templates once the first project has used them.
- Vitest for unit tests, only when a project has logic worth it.
- Supabase CLI and Docker for local database testing (separate approval).

## 5. Outstanding tests
Browser and device runs on both templates; axe scans; the console, link and image spec; two-user authorisation and RLS checks; the migration run; the whole workflow (stages 1 to 11) on a pilot; `/deployment preview`, staged production, promote and a rollback drill; CI on GitHub; the starter specs against a staged production URL.

## 6. Before the pilot starts (proposed order; each item is your decision)
1. Approve or reject H-1 and H-2 (enforcement), H-3 and H-4 (consistency), H-6 (validator), then I make the changes and re-run every checker.
2. Approve committing and pushing the factory work (H-7).
3. Give the pilot project's brief; decide the contact provider (H-8) at stage 4.
4. Approve installing Playwright and browsers in the pilot project.
5. On the pilot's Vercel project, turn off "Auto-assign Custom Production Domains" before the first merge; check the client repository's GitHub plan.

## 7. Criteria to move to "ready for regular client projects"
One completed pilot where: all 11 stages ran with gates recorded; browser QA executed and passed; one preview deployment, one staged production and one rollback drill done; CI green on GitHub; the enforcement items in place; the validators runnable from the repo; and every friction point from the pilot fixed in the documents.
