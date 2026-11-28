# Deployment: research notes

Researched 2026-11-28. Repo profiles are in [repository-comparison.md](repository-comparison.md).

## Sources and what was read
- `vercel/vercel`: file tree, CLI command directory names, `skills/vercel-cli/SKILL.md` (head and a grep).
- `vercel-labs/agent-skills`: `deploy-to-vercel` (head 70 lines plus a grep) and `vercel-cli-with-tokens` (head and a grep).
- `vercel/next.js` `17-deploying.mdx` (headings). `vercel/examples`: names `ci-cd/`, `storage/`, `toolbar/`, `flags-sdk/` only.
- `supabase/supabase`: `going-into-prod.mdx`, `managing-environments.mdx` (see [backend-development-research.md](backend-development-research.md)).
- **Not covered:** Vercel's own documentation (vercel.com/docs) for domains, environment variables and rollbacks is not in these repositories and was **not read**.

## Findings
**Official Vercel CLI skill (`vercel/vercel`)**
- Help-first: use `vercel --help` for the installed version, reuse that, and **don't upgrade the CLI just to make a remembered command work**.
- States that non-interactive mode suppresses prompts but **does not imply consent**.
- CLI command directories include `deploy`, `build`, `env`, `pull`, `promote`, `rollback`, `redeploy`, `inspect`, `logs`, `domains`, `alias`, `link`, `certs`, `dns`, `firewall`, `git`. Their behaviour was not read.

**`deploy-to-vercel` (agent-skills)**
- Always deploy as **preview** unless production is explicitly requested. **Ask before pushing**. Detects state first (git remote, `.vercel/project.json`, `vercel whoami`, team list) and warns that `vercel link` or `ls` in an unlinked directory can silently link or prompt.
- Problems for us: it commits with `git add .`, which conflicts with our rule to add specific files. Its **no-auth fallback `vercel deploy --temporary` deploys to a public temporary URL** with a claim link, which would publish client code anonymously.

**`vercel-cli-with-tokens`**
- Says to keep the token in an environment variable rather than a `--token` flag, since flags leak into shell history and process lists. It also **searches `.env` files with `grep` and exports values**, which conflicts with our rule not to read `.env` contents.

**Next.js deploying doc**
- Options: Node.js server, Docker, static export, adapters with differing feature support.

**Supabase production checklist**
- RLS, SSL and network restrictions, auth rate limits, custom SMTP, backups and PITR, Security and Performance Advisors. Separate local, staging and production databases with migrations released through CI.

## Adopt (as ideas, rewritten)
- Preview first. Production only on explicit approval for that action. Ask before any push (matches our stages 10 and 11).
- Gather state read-only before choosing a method.
- Per-client Vercel project and Supabase project, so credentials never mix (matches CLAUDE.md client isolation).
- Environment variable inventory checked against `.env.example`. Values are entered by the user or the platform, never read from files by the agent.
- Build validation before deploy (lint, type-check, build, tests) and a smoke test after.
- Rollback plan written **before** deploying: Vercel redeploy, promote and rollback commands for the app, and forward migrations or backups and PITR for the database.
- Run in the main session only, and make it user-triggered.

## Avoid
- `vercel deploy --temporary` and any anonymous publish.
- `git add .`, `--prod` without approval, auto-push, and reading or exporting `.env` contents.
- Upgrading the CLI or running `vercel link` in unlinked directories without telling the user.
- Using Vercel or Supabase MCP servers (not installing any).

## Gaps
Domain and DNS steps, rollback limits by Vercel plan, preview protection, and Supabase restore procedure details were not verified. Read the official docs before the skill states them.

## Token notes
Short `SKILL.md`. The go-live checklist and rollback notes in on-demand references. The skill depends on live CLI help rather than a command reference.
