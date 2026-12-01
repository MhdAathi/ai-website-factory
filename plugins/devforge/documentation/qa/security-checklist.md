# Security checklist

Verifies the built project against `.claude/rules/security-rules.md` (non-negotiable) and, for backend work, `.claude/skills/backend-development/references/review-checklist.md`. This is **testing**: it checks the running app and the repository. Reading code for flaws is the code-reviewer's job, with `/security-review` in the main session; the two complement each other. Items marked ◆ have a starter spec or an exact command.

Result per item: **pass**, **fail (BUG-id, severity)**, **n/a (reason)**. Items that need a running database or Supabase project are **n/a until run on a disposable project**; say so, do not mark them pass.

Default severity if an item fails is given as `[c]`ritical, `[h]`igh, `[m]`edium, `[l]`ow. Raise it when the data is more sensitive; lower it only with a written reason.

## 1. Authentication and authorisation (SEC-A)
- SEC-A1 [c] Every protected page, Server Action and Route Handler rejects an unauthenticated request. ◆ `GET` each protected URL with no cookies: expect a redirect to sign-in or 401, never page content.
- SEC-A2 [c] **Two-user test:** user B cannot read, update or delete user A's records by id (IDOR), through the UI and by direct request.
- SEC-A3 [c] Role checks happen on the server: a non-admin gets 404 or 403 on admin pages and actions; roles are not read from user-editable metadata.
- SEC-A4 [h] Sign-in, reset and sign-up give the same response whether or not an account exists; login errors are generic.
- SEC-A5 [h] Repeated failed sign-ins are throttled; the limiter cannot be reset by flooding other keys and does not lock out all users at once.
- SEC-A6 [h] Session cookies are `HttpOnly`, `Secure` in production, `SameSite=Lax` or stricter. Signing out ends the session.
- SEC-A7 [m] Passwords: minimum length enforced on the server, never logged or returned.
- SEC-A8 [m] Admin routes and data are separate and default-deny; new routes are protected unless made public.

## 2. Input validation (SEC-V)
- SEC-V1 [h] Every Server Action and Route Handler validates its input with a schema on the server; unknown fields are rejected. Test by posting directly with extra, missing, over-long and wrong-type fields.
- SEC-V2 [m] Uploads (if any): type checked by content, size limited, stored outside the web root or in object storage, never executed.
- SEC-V3 [m] Query and path parameters are validated before use (ids are numbers or UUIDs, enums are allow-listed).
- SEC-V4 [m] Errors returned to the client are generic; details only in server logs, with no personal data or secrets in them.

## 3. Injection and XSS (SEC-X)
- SEC-X1 [c] No string-built SQL: queries use the ORM, the Supabase client or parameters. ◆ `grep -rnE "\.query\(|\.raw\(|sql\`|execute\(" src` and read each hit.
- SEC-X2 [h] Probe every text input and URL parameter with `<script>alert(1)</script>`, `"><img src=x onerror=alert(1)>` and `'; --`. Nothing executes; output is escaped; no database error leaks.
- SEC-X3 [h] ◆ `dangerouslySetInnerHTML` appears only for JSON-LD built with `JSON.stringify` and `<` escaped. `grep -rn dangerouslySetInnerHTML src`
- SEC-X4 [h] URLs used in `href` or `src` come from allow-listed schemes (`http`, `https`, `mailto`, `tel`); `javascript:` is rejected.
- SEC-X5 [m] Third-party scripts are listed in the CSP, load `async` or `defer`, and only after consent where required.

## 4. CSRF and redirects (SEC-C)
- SEC-C1 [h] Server Actions are used for mutations (origin-checked by Next.js). State-changing Route Handlers check the origin or a token and use `SameSite` cookies.
- SEC-C2 [h] ◆ **Open redirect:** any `next`, `redirect` or `returnTo` parameter rejects `//evil.example`, `https://evil.example`, `/\evil.example` and the control-character forms `/%09/evil.example`, `/%0a/evil.example`, and falls back to a safe page.
- SEC-C3 [m] GET requests never change state. Webhooks verify their signature before acting.
- SEC-C4 [m] CORS allows named origins only, never `*` with credentials.

## 5. Secrets and environment (SEC-E)
- SEC-E1 [c] ◆ No secret in the repository or its history: run a scanner if available (`gitleaks detect`), else `grep -rnEI "(secret|token|password|api[_-]?key|service[_-]?role)\s*[:=]\s*['\"][A-Za-z0-9_\-]{16,}" . --exclude-dir=node_modules --exclude-dir=.next` and read each hit.
- SEC-E2 [c] ◆ `.env*` files are ignored and not tracked: `git check-ignore .env.local` prints the path; `git ls-files | grep -E "^\.env" ` shows only `.env.example`.
- SEC-E3 [c] No secret in a `NEXT_PUBLIC_` variable. ◆ `grep -rn "NEXT_PUBLIC_" .env.example src` and confirm each is public by design.
- SEC-E4 [h] Server-only modules start with `import "server-only"`; no server secret appears in the client bundle. ◆ After `npm run build`: `grep -rlE "SERVICE_ROLE|SECRET_KEY" .next/static` finds nothing.
- SEC-E5 [h] `.env.example` lists every variable with dummy values; development, staging and production use different credentials.
- SEC-E6 [m] No secrets, tokens, full headers or personal data in logs or error output.

## 6. Security headers and transport (SEC-H)
- SEC-H1 [h] ◆ Responses carry `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `X-Frame-Options` or `frame-ancestors`, and `Permissions-Policy`. In production over HTTPS also `Strict-Transport-Security`.
- SEC-H2 [m] ◆ CSP has `frame-ancestors 'none'` (or a named list), `object-src 'none'`, `base-uri 'self'`. Any `unsafe-inline` for scripts is documented and justified in the architecture.
- SEC-H3 [m] ◆ No `X-Powered-By` header.
- SEC-H4 [h] ◆ Authenticated responses are not cacheable by a shared cache (`Cache-Control: no-store` or private; pages rendered dynamically).
- SEC-H5 [m] Preview and staging deployments are `noindex` and not publicly crawlable.

## 7. API and Server Action protection (SEC-P)
- SEC-P1 [h] ◆ Route Handlers answer only the methods they export (others get 405), return correct status codes (400, 401, 403, 404, 429, 500) and typed JSON.
- SEC-P2 [h] Each action and handler authenticates and authorises inside itself, not only in the proxy or middleware.
- SEC-P3 [h] Public and expensive endpoints (login, signup, reset, contact, search) are rate-limited; the limiter state is shared across instances in production.
- SEC-P4 [m] Responses never include password hashes, tokens or internal fields; queries select only needed columns.

## 8. Database (SEC-D) (only for projects with a database)
- SEC-D1 [c] Row Level Security is on for every table in `public`; every table has at least one policy. Run the two queries at the foot of the migration and attach the output.
- SEC-D2 [h] Default grants are revoked and only the needed grants exist; `anon` has no access to private data.
- SEC-D3 [h] The app connects with a least-privilege role; the secret or service key is used only in one server-only module and reviewed line by line.
- SEC-D4 [h] Migrations ran cleanly on a fresh disposable database; nothing destructive was run against a shared or production database.
- SEC-D5 [m] Backups configured and a restore tested before launch.

## 9. Dependencies and supply chain (SEC-S)
- SEC-S1 [h] ◆ `npm audit --audit-level=high` reports no high or critical issues (or each is a recorded, user-accepted exception).
- SEC-S2 [m] ◆ The lockfile is committed and the install is reproducible (`npm ci`).
- SEC-S3 [m] New dependencies are justified, maintained and have no suspicious install scripts (`npm view <pkg> scripts`); `npm ci --ignore-scripts` still builds.
- SEC-S4 [l] Deprecated or unsupported packages are listed with a plan.

## 10. Privacy (SEC-R)
- SEC-R1 [m] Only the personal data needed is collected, and the privacy policy says why; no personal data in logs.
- SEC-R2 [m] UK and EU sites: cookie consent before any non-essential analytics or marketing script.

## Reporting
List each item with its result in `docs/qa/report.md` under "Security". Every failure is a bug (see [bug-report-format.md](bug-report-format.md)) with label `security`. A critical security failure stops testing of the affected area until it is fixed, and is reported to the PM at once.
