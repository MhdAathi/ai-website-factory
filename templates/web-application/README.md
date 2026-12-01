# Web application template

A starting point for full-stack apps: dashboards, admin areas, booking and management systems. Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, and **optional** Supabase (Auth, Postgres with Row Level Security). It follows the DevForge rules in `.claude/rules/`. For brochure and corporate sites use `templates/corporate-website/` instead.

**Status:** lint, type-check and production build pass, `npm audit` reports 0 vulnerabilities, and the auth, data and SQL code had an independent read-only security review (one blocker found and fixed: an open redirect). **Not yet verified:** it has never run against a real Supabase project or in a browser, and the SQL migration has been syntax-checked but not executed. Treat the first project built from it as the real test (see "Before you trust it").

## What is included
| Area | Contents |
|---|---|
| Auth | Sign up, sign in, sign out, forgot and update password, email-link confirmation (`/auth/confirm`), generic error messages, throttling, 12 to 72 character passwords |
| Protected routes | `(app)` group checks the user on the server in its layout and again in every action. `src/proxy.ts` refreshes the session and does an early redirect only. Default deny: `src/lib/routes.ts` |
| Roles | `public.profiles.role` (`user` or `admin`), writable only outside the app. `requireRole("admin")` returns 404 for everyone else. Never read roles from user-editable metadata. |
| Database | Server-side access in `src/server/` (`import "server-only"`), one worked owner-scoped example (`notes`) with RLS, minimal grants and a migration |
| API and actions | Server Actions for forms; one example Route Handler (`/api/notes`) that authenticates itself and sets `Cache-Control: no-store` |
| Validation | Zod schemas in `src/lib/schemas.ts`, strict objects, validated on the server; field errors returned and input kept |
| States | Loading (`loading.tsx`, `Skeleton`), error (`error.tsx`), not found, empty (`EmptyState`), success and error alerts |
| UI | Same design tokens and primitives as the corporate template (Container, Button, Alert, FormField, EmptyState, Skeleton) |
| Security headers | CSP (adds the Supabase origin only when configured), `nosniff`, frame denial, referrer and permissions policy, HSTS in production |
| Stack (pinned) | Next.js 16.4.6, React 19.3.1, Tailwind 4.3.5, TypeScript 5.9.3, Zod 4.6.7, `@supabase/ssr` 0.12.7, `@supabase/supabase-js` 2.119.2, ESLint 9.39.5. Needs Node 22 or newer (a `supabase-js` requirement). |

## Create a new project from it
1. Copy this folder to `projects/<client>/`. Never edit the template for one client.
2. `git init`, then confirm `git check-ignore .env.local` prints the path before the first commit.
3. Complete stages 1 to 6 of the DevForge workflow in `docs/` (brief, requirements, architecture including the auth settings, design system, and your approval) **before changing code**.
4. `npm ci`, copy `.env.example` to `.env.local`, and fill it in (next section).
5. Replace the placeholders: `grep -rn "\[\[" src docs`. Rename the project in `package.json`. Mirror the approved design system into `src/app/globals.css`.
6. Delete what you do not need: the `notes` example (`src/server/notes.ts`, `src/app/(app)/notes/`, `src/app/api/notes/`, `src/components/notes/`, the `notes` table in the migration) and `src/app/setup/`.
7. `npm run lint && npm run typecheck && npm run build`, then QA with Playwright (see the responsive-testing skill). Deploy only through `/deployment`.

## Connect Supabase (optional)
Without these variables the app still builds and runs. Sign-in and database pages show a setup notice.
1. Create **separate** Supabase projects for development and production (never share credentials between environments).
2. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in `.env.local`. These two are public by design; **Row Level Security is what protects the data**. Set them **before building**: `NEXT_PUBLIC_` values are inlined at build time.
3. Run `supabase/migrations/20260101000000_initial_schema.sql` against a local or disposable project first, then run the two verification queries at the bottom of the file. Every table must show `rowsecurity = true` and at least one policy. Never run destructive commands against a non-local database.
4. In the Supabase dashboard: set the Site URL; add redirect URLs for each environment (`/dashboard`, `/update-password`); keep email confirmation on; configure custom SMTP for production.
5. Add `/auth/confirm` to the redirect URL allowlist, and edit the email templates so links reach it. **This is required**: sign-up confirmation and password reset do not work without it.
   - Confirm sign-up: `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=email&next=/dashboard`
   - Reset password: `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=recovery&next=/update-password`
   (Supabase's default template, which sends a `code`, also works: the route exchanges it. `next` must be a path on your own site; anything else is ignored.)
6. Grant the first admin by setting `role = 'admin'` for that user in `public.profiles` from the dashboard or a migration. The app never lets a user change a role.

## Remove Supabase (a project that does not need accounts or a database)
Delete `src/lib/supabase/`, `src/proxy.ts`, `src/server/` (auth, notes), `src/app/(app)/`, `src/app/(auth)/`, `src/app/auth/`, `src/app/api/`, `src/app/setup/`, `src/components/auth/`, `src/components/notes/`, `supabase/`, the two `@supabase/*` dependencies, and the Supabase variables in `.env.example`. For a site with no accounts, start from the corporate template instead.

## Storage (not built, planned)
If a project needs uploads: create a private bucket, scope `storage.objects` policies by `bucket_id` and the owner's folder (`(storage.foldername(name))[1] = (select auth.uid())::text`), check type by content and limit size on the server, and serve with signed URLs. See `.claude/skills/backend-development/references/schema-and-rls.md`. Nothing is included until a project needs it.

## Security notes
- **Identity on the server:** `getClaims()` (signature verified) for normal requests; `getUser()` (asks the Auth server) for sensitive actions such as changing a password. `getSession()` is never used on the server.
- **Every Server Action and Route Handler authenticates itself.** The proxy is not an authorisation layer.
- **Rate limiting** (`src/lib/rate-limit.ts`) is per server instance and in memory. Use a shared store before relying on it, and rely on Supabase's own Auth rate limits as well.
- **CSP allows inline scripts** (a static policy cannot avoid it with Next.js). Move to a nonce-based CSP in `src/proxy.ts` before handling payments or user-generated HTML.
- **Never** put a secret in a `NEXT_PUBLIC_` variable, expose a secret key to client code, disable RLS "to make it work", or log personal data or tokens.
- If a feature truly needs the secret key (it bypasses RLS), put it in one server-only module and review that code line by line.

## Launch gates (must be done before a public launch)
- [ ] Replace the in-memory rate limiter with a shared store (Upstash, Vercel KV or similar). Today it is per server instance, can be bypassed by spreading requests, and relies on `x-forwarded-for`, which is only trustworthy behind your host's proxy.
- [ ] Move to a nonce-based CSP in `src/proxy.ts` if the app handles payments or renders user-supplied HTML. The static CSP allows inline scripts.
- [ ] Custom SMTP, email confirmation on, correct Site URL and redirect URLs for production, and the edited email templates above.
- [ ] Decide on multi-factor authentication for admin users.
- [ ] Run the migration against a disposable project and check the verification queries; run the Playwright pass below.
- [ ] Note: email links are single-use GET requests, so corporate email scanners can consume a reset link before the user clicks it. If that happens to a client, switch the reset flow to a one-time code the user types.
- [ ] Changing a password does not ask for the current one (fine after a recovery link). Add a current-password check if the app allows changing it from account settings.

## Before you trust it
Run the first real project through: the Supabase steps above on a disposable project, a Playwright pass (sign up, confirm, sign in, sign out, reset, notes create and delete, **a second user cannot see or delete the first user's notes**, non-admin gets 404 on `/admin`), and the review checklist in `.claude/skills/backend-development/references/review-checklist.md`.

## Known limits
- ESLint 9.39.5 is reported as no longer supported by npm; ESLint 10 needs peer-dependency overrides today. Revisit when `eslint-config-next` supports it.
- No multi-factor authentication, social login, organisations or payments are included. Add them as separate, reviewed pieces.
- `@supabase/ssr` is labelled beta upstream. Pin the version and read its changelog when upgrading.
