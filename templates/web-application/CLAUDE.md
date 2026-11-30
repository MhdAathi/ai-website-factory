# <Client name>: project instructions

Loads when working in this folder. It overrides defaults in the factory `CLAUDE.md`, but never the security rules.

## Project
- Client: [[name]]. Type: web application. Production URL: [[url]].
- Brief and requirements: `docs/plan/brief.md`, `docs/plan/requirements.md`. Architecture and auth settings: `docs/plan/architecture.md`. Design system: `docs/design/design-system.md`. Progress: `docs/plan/tasks.md`. Approvals: `docs/plan/approvals.md` (main session only).

## Decisions
- Supabase: [[used / not used]]. Projects: [[dev ref]] (development), [[prod ref]] (production). Never share credentials between them.
- Auth providers and email settings: [[email and password only / other]].
- Roles: [[user, admin / other]].

## Constraints
- Never run destructive or migration commands against a non-local database without explicit approval.
- Migrations are reviewed before they run in production. Nothing is deployed without `/deployment` and the stage 10 approval (G3) recorded in `docs/plan/approvals.md`.
