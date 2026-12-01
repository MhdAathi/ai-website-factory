# Go-live checklist and rollback

## Secret scan (file names only, never values)
```bash
git diff --cached --name-only            # what will be committed
git ls-files | grep -E '(^|/)\.env($|\.)' | grep -v '\.env\.example$'   # tracked env files: must be empty
git diff --cached -G'(sk_live_|-----BEGIN [A-Z ]*PRIVATE KEY|SERVICE_ROLE|SECRET_KEY=)' --name-only
```
Any output except the first command's is a stop. Tell the user which file it is; don't open or print its contents.

## Vercel project
- [ ] The linked project and team are this client's (from `.vercel/project.json`, confirmed with the user).
- [ ] The production branch is known (usually `main`). Pushing to it deploys production.
- [ ] Every `.env.example` name is set for production and preview, with separate values per environment.
- [ ] Preview deployments are `noindex`, and protected where the client wants that (Vercel deployment protection).
- [ ] The build command and Node version in the project settings match local, with Node 22 LTS or newer.

## Supabase production (from the official going-into-prod guide)
- [ ] There is a separate production project, never shared with preview or local, and never shared between clients.
- [ ] RLS is enabled on every exposed table, and the Security Advisor and Performance Advisor have been reviewed.
- [ ] Migrations: every file in `supabase/migrations/` is applied in order. The Supabase CLI isn't installed yet, so applying them is a **user-run step**; record which files were applied.
- [ ] Auth: the site URL and redirect URLs use the production domain, custom SMTP is configured, and rate limits have been reviewed.
- [ ] Backups: confirm the plan's backup options. Enable PITR if the client needs a low recovery point or the database will exceed about 4 GB.
- [ ] Network restrictions and SSL enforcement are set where the plan allows.
- [ ] Secret and service-role keys exist only in server-side Vercel variables.

## Before release: handover and operations
Follow `documentation/deployment/handover-and-maintenance.md`: monitoring, email deliverability (SPF, DKIM, DMARC), a tested backup restore, published legal pages, and the handover pack.

## Post-release verification
- [ ] Home, the key journeys, forms (with a real submission routed to the client), and login and logout all work.
- [ ] `robots.txt` on production allows crawling, `sitemap.xml` lists the production URLs, and canonical URLs use the custom domain.
- [ ] HTTPS works on both the apex and `www`, and one redirects to the other.
- [ ] Error monitoring or logs are checked for the first few minutes after release.

## Rollback
1. **Decide what failed:** the app (code or config) or the data (a migration).
2. **App:** list recent deployments, and identify the last known-good production deployment (recorded in `tasks.md`). After the user confirms, return production to it with `vercel rollback` or `vercel promote <url>`. Check `--help` for the installed CLI and for plan limits.
3. **Data:** never roll a migration back by hand on production. Prefer a reviewed forward-fix migration. If data was damaged, restore from a backup or PITR, which is the user's decision because it discards later writes.
4. **Record** the incident, the action taken and the follow-up fix in `tasks.md`. The fix goes through the normal workflow (stages 7–10) before the next release.
