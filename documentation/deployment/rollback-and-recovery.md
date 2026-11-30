# Rollback and recovery

Rollback is run through `/deployment rollback`, and **you confirm the target deployment** before anything runs. Recovery decisions that discard data are yours alone. Record the plan **before** each release, not during an incident.

## Before every release, record in `docs/plan/tasks.md`
- Rollback target: the current production deployment's URL and id (the one that will be replaced)
- For a web application: the database backup state and the list of migrations applied
- Environment variable **names** in use (never values)
- On first launch: the DNS records as they were before the change

## Choose the case
| What failed | Do this |
|---|---|
| **The new app version is broken** (code, config, build output) | **Instant Rollback** (below), then fix forward through a PR |
| **A migration or data is wrong** | Forward-fix migration, or restore. Never hand-roll back a migration on production. |
| **An environment variable is wrong** | Correct it in the dashboard, then **redeploy** (changes apply to new deployments only). Rolling back to an older deployment may also restore the values it was built with; check before relying on that. |
| **A secret leaked** | Rotate at the provider first ([github-workflow.md](github-workflow.md) section 8), then redeploy |
| **A bad merge or push to `main` reached the repository** | With staged production nothing went live; open a revert PR (`git revert`, never force-push) |
| **A DNS or domain change broke the site or email** | Restore the saved records; wait for TTL |

## Instant Rollback (app)
1. Identify the last known-good production deployment (from `tasks.md`).
2. `/deployment rollback <client-folder>`; the skill lists recent deployments and asks you to confirm the target.
3. It runs `vercel rollback <deployment-url>` or you use Dashboard, project, Production Deployment, **Instant Rollback**. Check `vercel rollback --help`.
4. **Plan limit** (Vercel docs, checked 2026-11-30): Pro and Enterprise can roll back to any deployment previously aliased to production; the Hobby plan only to the immediately previous one. Check the client's plan **before** you need it.
5. **After a rollback Vercel turns off auto-assignment of production domains**, so later pushes to `main` will not go live until you undo the rollback (promote a different deployment). This is the same as the staged production setting, so it is safe, but tell the team.
6. Verify production again ([vercel-workflow.md](vercel-workflow.md) section 7).

## Data (web applications with Supabase)
- Prefer a **reviewed forward-fix migration** applied through the normal flow.
- If data was damaged: restore from backup or point-in-time recovery. **That is your decision**: it discards writes made after the restore point. Say what will be lost before anyone does it.
- Never run `drop`, `truncate`, `reset` or forced migrations against a non-local database without your explicit approval.
- Applying migrations to production is a user-run step until the Supabase CLI is installed; record which files were applied.

## After any incident
1. Write the entry in `docs/plan/tasks.md`: date, what happened, impact, action, who decided, and follow-up task ids.
2. Add a bug (`docs/qa/bugs.md`) and a regression test for the cause where it was a defect; update the checklist if the check was missing.
3. The fix goes through stages 7 to 10 again before the next release; a hotfix still needs a PR, a review and the gates.

## Provider problems
If Vercel, GitHub or Supabase has an outage, do not improvise workarounds (no deploys from unreviewed machines, no secrets pasted into new tools). Check the provider's status page, tell the client, and wait; record it.
