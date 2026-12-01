# GitHub and deployment workflow (Stage 7)

Documentation only. **Nothing here has been run on a real client project, and nothing was deployed.** The executable deployment procedure is the `/deployment` skill (`.claude/skills/deployment/`), which only you can start. These documents are the setup and rules around it.

| Document | Covers |
|---|---|
| [github-workflow.md](github-workflow.md) | Repository setup, branch names, commits, feature branches, pull requests, review before merge, protecting `main`, secrets |
| [vercel-workflow.md](vercel-workflow.md) | Connecting a project, preview deployments, environment variables, build checks, production release, custom domains, verification |
| [rollback-and-recovery.md](rollback-and-recovery.md) | Rolling back, data recovery, leaked secrets, DNS mistakes, incident record |
| [handover-and-maintenance.md](handover-and-maintenance.md) | Client handover pack, pre-launch operations (monitoring, email deliverability, restore test, legal pages) and the maintenance plan |
| [gates-and-safety.md](gates-and-safety.md) | G1 to G5 mapped to Git and Vercel actions, who may do what, the nine safety layers, automation rules |
| [templates/](templates/) | `ci.yml` (checks only, never deploys) and `pull_request_template.md`, to copy into client repositories |
| [../workflow/permissions-and-enforcement.md](../workflow/permissions-and-enforcement.md) | The applied permission rules (`.claude/settings.json`) and hook: ask before pushes and Vercel commands, deny force pushes and `vercel env pull`. Guardrails, not a boundary. |
| [check_deployment_docs.py](check_deployment_docs.py) | Offline checks of the restrictions and these documents |

## Two decisions that carry the design
1. **Staged production.** Vercel promotes a merge to the production branch automatically by default, which would bypass `/deployment`. Turn off "Auto-assign Custom Production Domains" (a dashboard setting you control) so a merge only builds. The live site then changes only through `vercel promote`, after G5.
2. **Branch protection is not available on private repositories on a free GitHub plan** (GitHub told us so for the DevForge repository on 2026-11-30, before it became public on 2026-12-01; client repositories stay private). So the Vercel setting, the PR habit and the permission guardrails carry the weight where protection is missing.

## Verified facts and where they came from (2026-11-30)
- Vercel behaviour (auto-promotion, `git.deploymentEnabled`, staged production, Instant Rollback and its plan limits, environment variable scopes and build-time inlining, domains): Vercel documentation pages fetched that day.
- CLI commands and flags (`deploy --prod --skip-domain`, `promote`, `rollback`, `env`, `domains`, `inspect`, `logs`): the installed Vercel CLI 59.11.7 `--help`.
- GitHub Action versions in the CI template: latest releases and their commit SHAs from the GitHub API.
- Permission rule syntax and precedence: Claude Code permissions documentation.
- Not verified: how any of this behaves on a real Vercel project, the client's GitHub or Vercel plan, and whether the CI template passes on a real repository (it has not been run on GitHub).
