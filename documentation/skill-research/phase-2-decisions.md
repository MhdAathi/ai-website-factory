# Stage 2 Phase 2: decisions and verification

Date: 2026-11-28. Everything below was verified read-only. Nothing was installed, upgraded, or executed from external repositories.

## 1. Next.js 16 conventions (approved, applied)
- **Verified.** The Next.js docs say: "Starting with Next.js 16, Middleware is now called Proxy." The latest stable release is **v16.4.6**, with engines `node >=20.9.0`. Supabase's SSR guide adds: "On Next.js 15 and earlier, a `proxy.ts` file is never called… Before that, it's `middleware.ts`."
- **Applied to `.claude/agents/backend-developer.md`:**
  - It now owns "the request interceptor file".
  - A new rule says to check the `next` version first. Next.js 16+ uses `proxy.ts` exporting `proxy`. Next.js 15 and earlier use `middleware.ts` exporting `middleware`.
  - The interceptor is used only for redirects, headers and session refresh, never as the only authorisation check.
  - Ownership now also includes `supabase/**`, since Supabase migrations and functions live there.
- **Applied to `.claude/rules/security-rules.md`:** the security-headers and endpoint-authorisation lines are now version-aware.

## 2. Skill loading (approved, verified, applied)
Verified against the Claude Code docs (`code.claude.com/docs/en/sub-agents` and `/skills`):
- Subagent frontmatter supports `skills` as a YAML list. "The full skill content is injected, not only the description," for up to 32 skills.
- A listed skill that doesn't exist is "skipped" with a debug-log warning, not an error. Adding the mapping now is safe before the skills exist.
- Without `skills`, a subagent can still invoke project skills through the Skill tool. Preloading guarantees the content at the cost of context on every start.
- Skills with `disable-model-invocation: true` **cannot be preloaded** and their description is **not** placed in context. That fits `deployment`.
- CLAUDE.md and project rules load into normal subagents. Skills must reference rules by filename, never repeat them.

The `skills:` lists were added to all seven agent files exactly as you mapped them:

| Agent | Preloaded skills |
|---|---|
| project-manager | client-discovery, website-planning |
| ui-ux-designer | ui-ux-design |
| frontend-developer | ui-ux-design, nextjs-development |
| backend-developer | backend-development |
| qa-engineer | responsive-testing |
| code-reviewer | nextjs-development, backend-development |
| seo-specialist | seo-optimization |
| main session only | deployment (user-triggered, not preloadable) |

## 3. Correction made: project-manager delegation
The docs say the `Agent(type, …)` allowlist "applies only to an agent running as the main thread with `claude --agent`". In a subagent definition, "any type list in parentheses is ignored". Subagents **can** spawn subagents, up to three layers deep.

My Stage 1 text ("if you … cannot spawn agents") was wrong. The fix in `project-manager.md`:
- It may delegate only to the six specialists.
- As a subagent, it returns a delegation plan unless told to run it.

**Not changed, because CLAUDE.md is restricted:** CLAUDE.md says "Otherwise the main session dispatches from the project manager's plan." That is still true under the new rule, so no edit is strictly required.

## 4. Supabase authentication guidance (verified, applied to rules)
| Method | What the official source says | Our use |
|---|---|---|
| `getClaims()` | "verifies the token's signature and expiry, which is what authorizes a request" (SSR advanced guide) | Default identity check per request |
| `getUser()` | "performs a network request to the Supabase Auth server, so the returned value is authentic" (auth-js TSDoc). It is the only way to detect a session revoked server-side (advanced guide). | Revocation-sensitive actions: account, payment, admin |
| `getSession()` | "considered low-level". With cookie storage, "the user object returned … must not be trusted" (auth-js TSDoc) | Raw session data only, never for authorisation |

The rule was added to `security-rules.md`, so the backend skill references it rather than repeating it.

## 5. Additional Supabase research (Phase 2)
Read (key-line extraction) from `supabase/supabase` docs and `supabase/supabase-js` (MIT) `GoTrueClient.ts`:
- **Tables and design:** `bigint generated … as identity primary key`, `timestamptz default now()`, `uuid not null references auth.users`. Tables in `public` are reachable through the Data API until RLS is enabled. The doc includes a verification query (RLS on for every table, at least one policy each).
- **Relationships:** the ON DELETE options are CASCADE, RESTRICT, SET NULL, SET DEFAULT and NO ACTION, with the RESTRICT-versus-NO ACTION nuance (deferrable).
- **Indexes:** use `explain` to verify, `create index concurrently` to avoid blocking writes, partial and ordered indexes. RLS performance: index the policy filter columns, and treat "Rows Removed by Filter" as the signal to watch.
- **Migrations:** `supabase migration new`, `supabase/seed.sql`, `supabase db reset`, and `supabase db diff -f` (diff engine dependent; a declarative option exists). Make dashboard schema changes **only on local** and capture them with `db diff`.
- **Edge Functions:** TypeScript on Deno, for webhooks and integrations. `verify_jwt = true` is the default; leave it on for user-facing functions. Use `ctx.supabase` (RLS-scoped) and `ctx.supabaseAdmin` (bypasses RLS) only where needed. Local secrets live in `supabase/functions/.env`, which must be git-ignored.
- **Next.js integration:** Server Components can't write cookies, so session refresh needs Proxy (Next.js 16) or Middleware (15 and earlier).

## 6. Local environment (read-only check)
| Tool | Found | Requirement | Status |
|---|---|---|---|
| Node | **v22.18.0** | Next 16.4.6 `>=20.9.0`; Playwright 1.65.1 `>=20`; Vercel CLI `>=20` | OK |
| Node vs Lighthouse | v22.18.0 | Lighthouse **13.0.0 to 13.6.0 require `>=22.19`**; 12.8.2 requires `>=18.16` | **Not met for 13.x** |
| npm | 10.9.3 | | OK |
| Vercel CLI | 59.11.7 | upstream main is 65.4.0 | Works; don't upgrade just to match remembered commands |
| Supabase CLI | not installed | needed for local migrations and `db reset` | Gap |
| Docker | not installed | needed for the local Supabase stack | Gap |
| Python | 3.13.7 | skill-creator scripts | OK |
| PyYAML | not installed | needed by `quick_validate.py` | Gap |

Nothing was installed or upgraded.

## 7. skill-creator (available, read in full)
- **Two Anthropic copies exist:** the enabled `anthropic-skills:skill-creator` (synced, newer, `SKILL.md` 507 lines) and the official plugin marketplace copy (485 lines). Both are Apache-2.0. I'm using the enabled synced copy. Nothing was installed from GitHub.
- **Structure it recommends:** `SKILL.md` with `name` and `description`, plus `scripts/`, `references/` and `assets/`. Progressive disclosure: metadata always loaded, body when triggered (under 500 lines), resources on demand. Large references get a table of contents. Explain the *why* rather than writing rigid MUSTs. Descriptions should carry all trigger information and be slightly "pushy" to avoid under-triggering.
- **Testing it recommends:**
  - 2–3 realistic prompts per skill stored in `evals/<case>/`.
  - Run each with and without the skill in subagents, grade the assertions, and aggregate a benchmark (Python scripts).
  - Review the results in a viewer.
  - Optionally run a 20-query trigger-optimisation loop (`run_loop.py`, which uses `claude -p`).
- **Conflict 1:** its `quick_validate.py` allows only `name, description, license, allowed-tools, metadata, compatibility` (the portable spec: name kebab-case, at most 64 characters; description at most 1024 characters with no angle brackets). Claude Code itself documents more fields, including `disable-model-invocation`. Resolution: follow the Claude Code docs for frontmatter, since these skills are for Claude Code only, and keep the portable limits for name and description.
- **Conflict 2:** `quick_validate.py` needs PyYAML, which isn't installed. Resolution: replicate its checks in a stdlib-only check at creation time, or approve installing PyYAML.
- **Cost:** the full loop is expensive. Each skill needs roughly 6 subagent runs for evals, and trigger optimisation is about 300 `claude -p` calls per skill. See decision D below.

## 8. Decisions still needed before skill creation
- **A. Lighthouse and Node.** Options:
  - upgrade Node to 22.19 or newer yourself (recommended)
  - pin Lighthouse 12.8.2 per project
  - use the Lighthouse panel in Chrome DevTools, which needs no install
- **B. Supabase CLI and Docker.** Install them later for local migration testing (needed for the backend skill's "migrations reset cleanly" check)? Or have the skill verify migrations by review only until they're installed?
- **C. PyYAML.** Install it, or use a stdlib-only validator?
- **D. Testing depth.** Recommended tiering:
  - all 8 skills get structural validation, a size check, and a 10-query trigger review that you check by eye
  - with- and without-skill evals for backend-development, seo-optimization and client-discovery, whose outputs can be checked objectively
  - qualitative review for ui-ux-design
  - the automated trigger-optimisation loop only if a skill misfires
- **E. Open Graph image files** (`app/**/opengraph-image.*`). These fall in frontend-developer's paths, but the seo-specialist specifies them. Recommendation: SEO specifies, frontend builds, with no ownership change.
- **F. Eval workspace location.** Recommendation: the session scratchpad, so it never enters the repo. Keep only `evals/` cases inside each skill.
