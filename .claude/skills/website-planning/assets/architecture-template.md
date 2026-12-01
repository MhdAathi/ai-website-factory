# [Client] — Architecture decisions

**Status:** Draft, awaiting stage 6 approval · Baseline rules live in `.claude/rules/`; only project decisions belong here.

| # | Decision | Choice | Reason | Alternatives rejected |
|---|---|---|---|---|
| AD-01 | Next.js version | [16.x stable] → `proxy.ts` | [current stable] | |
| AD-02 | Rendering | [static + ISR for X; dynamic for Y] | [content changes weekly; per-user data] | |
| AD-03 | Data | [none / Supabase Postgres] | | |
| AD-04 | Auth and roles | [none / Supabase Auth: roles A, B] | | |
| AD-05 | Hosting | [Vercel] | | |
| AD-06 | Content editing | [code / CMS name] | [who edits, how often] | |

## Site type and capabilities
[type from `references/website-types.md`] · Languages, currencies, time zones: [..] · Search: [none / filter / full-text] · Notifications: [..] · Failure behaviour (offline, third party down): [..] · AI features: [none / ..] · Data retention: [..]

## Environments
| Env | URL | Database | Notes |
|---|---|---|---|
| local | localhost:3000 | [local / none] | |
| preview | Vercel preview | [staging project] | noindex |
| production | [domain] | [production project] | |

## Integrations
| Service | Purpose | Owner agent | If it fails |
|---|---|---|---|
| [Stripe] | [Deposits] | backend-developer | [show retry, booking held 15 min] |

## Libraries
From `.claude/skills/ui-ux-design/references/library-catalogue.md`. P2 and P3 need the user's approval.
| Library | Version | Tier | Reason | Licence |
|---|---|---|---|---|

## Risks
| Risk | Impact | Mitigation |
|---|---|---|

## Deviations from the default stack
- [None] or [what and why]
