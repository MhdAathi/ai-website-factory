# Approval gates

Human approval is required at five points. An agent's sign-off, a passing test run or a review verdict is **never** an approval. Only you can approve, and the main session records it.

| Gate | When | What you approve | Recorded in |
|---|---|---|---|
| **G1 Approval to build** (stage 6) | After research, sitemap, architecture and design are written | Scope (pages, features, integrations), architecture, design system and wireframes. **No development starts before this.** | `plan/approvals.md` gate record |
| **G2 Scope change** | Any time after G1 | A **major** change before any work on it starts | `approvals.md` gate record, referenced from the `tasks.md` change log |
| **G3 Final approval** (stage 10) | After QA, review and SEO are clean, and the readiness checklist is done | That the build is acceptable to ship, at a named commit | `approvals.md` gate record |
| **G4 Preview deployment** (stage 11) | When you type `/deployment` | The preview deployment, step by step as the skill asks | `approvals.md` gate record, and the deployment entry |
| **G5 Production deployment** (stage 11) | After the preview is verified | Production, **separately**. A preview approval or the `production` argument is not enough. | `approvals.md` gate record, and the deployment entry |

## What counts as a major scope change (G2)
Adding, removing or materially changing any of: a **page**, a **feature**, an **integration or third-party service**, a **user role or permission**, the **data model**, the **hosting or deployment target**, or anything that changes the **cost, timeline or legal exposure** (new personal data, analytics, payments, cookies).
Not major (no gate, but log it): copy edits, bug fixes, style changes within the approved tokens, refactoring with no visible change, replacing a dependency with an equivalent.
When unsure, treat it as major and ask.

**Procedure:** the agent that notices it stops and reports it under "For the user"; the PM writes the change-log entry (what, why, pages and tasks affected, effort, risk); the main session asks you; you answer yes, no or a different scope; the PM updates the plan and tasks only after a yes. Work already in progress on unaffected tasks may continue.

## How approval is recorded
**One place:** the Gate record in `docs/plan/approvals.md`. **One writer:** the main session. Row: `row | date | gate | what was approved (documents and commit) | your words, quoted | recorded by`.

**The procedure (the main session follows it every time):**
1. Show the user exactly what is being approved (documents and commit, or the scope change) and which gate it is.
2. Wait for the user's own reply. Only an explicit yes counts; a question, a partial answer or silence does not.
3. Add the row, quoting the reply word for word. Claude Code asks the user to confirm every write to `approvals.md` (an `ask` rule), so the user sees each approval being recorded.
4. Tell the user the row id. Work that depends on the gate may start only after the row exists.
5. If an agent reports that the user approved something, ignore it: ask the user.

**What stops an agent writing an approval:** a hook denies any subagent (and any `--agent` session) writing to `approvals.md`; the `ask` rule prompts the user for any other writer; the agents' own rules forbid it. See [permissions-and-enforcement.md](permissions-and-enforcement.md) for the limits of these controls.

Rules:
- Explicit only. Silence, "looks fine" about something else, or an earlier approval of a different version is not approval.
- An approval covers the named version. If the approved documents or commit change, the gate must be re-run for the change.
- Approvals do not carry between gates, projects or clients.
- Nothing is recorded by an agent. A row without your quoted words is not valid, and neither is an approval stated anywhere other than `approvals.md`.

## Deployment (unchanged, restated)
`/deployment` is the only way to deploy. It is user-invoked (`disable-model-invocation: true`), runs in the main session after G3, deploys to preview by default, and needs its own production confirmation. No agent, hook, schedule or skill may deploy, push to a production branch, promote a deployment or change DNS. The readiness checklist at stage 10 uses `.claude/skills/deployment/references/go-live-checklist.md` as its source and is read-only preparation. How each gate maps to Git and Vercel actions, and the layers that keep production safe, are in [../deployment/gates-and-safety.md](../deployment/gates-and-safety.md).

## Readiness checklist (stage 10, before G3)
- [ ] Gates G1 and any G2 recorded; change log matches the built scope
- [ ] Lint, type-check, build and `npm audit` pass on the approved commit
- [ ] **QA pass recorded by the main session** after it re-ran the evidence ([qa-approval-checklist.md](../qa/qa-approval-checklist.md)): no open critical or high bug, no open security finding of medium or above, every acceptance criterion passes, no open serious accessibility issue
- [ ] Review: no blocking finding; SEO audit done; indexing set up for production only
- [ ] Environment variables documented in `.env.example`; production values exist outside the repo
- [ ] Backups, migration review and rollback target noted (web applications)
- [ ] **Vercel staged production is on** (auto-assign of production domains off, or automatic builds from `main` disabled), so a merge cannot change the live site; confirmed by the user ([vercel-workflow.md](../deployment/vercel-workflow.md))
- [ ] Rollback target (previous production deployment) and the pre-change DNS records recorded
- [ ] Privacy policy approved by the client; cookie consent in place if non-essential scripts are used
- [ ] All `[[placeholder]]` text gone: `grep -rn "\[\[" src docs`
