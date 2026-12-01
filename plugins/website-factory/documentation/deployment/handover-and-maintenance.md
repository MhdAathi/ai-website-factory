# Handover and maintenance

Written into the project's `docs/` during stage 11 and handed to the client after launch. **Mandatory** items apply to every project. Anything outside the agreed support scope is stated as such.

## Client handover pack (mandatory)
- [ ] Who owns each account (domain, hosting, database, email provider, analytics, payment provider), with the owner's name. Access is transferred to the client's accounts where agreed. Never put credentials in the pack.
- [ ] A short "how the site works" note: stack, where things live, environments, how to edit content, how to deploy and roll back.
- [ ] Training for the client's editors or admins: a walkthrough, plus a one-page guide for the tasks they will do.
- [ ] Known limitations and unfinished (Later) items, from `tasks.md`.
- [ ] Licences and credits: fonts, images, libraries and their licence terms (from `architecture.md`).
- [ ] Support terms: what is covered, response times, who to contact, and what costs extra.

## Before launch (mandatory)
- [ ] Error monitoring and uptime monitoring are on and alert a named person.
- [ ] Email delivery works from the production domain: SPF, DKIM and DMARC are set, and a real form or auth email reached an inbox, not spam.
- [ ] A backup was restored into a throwaway project and the restore time is noted.
- [ ] Privacy policy, cookie notice (if non-essential scripts exist), terms, and refund or cancellation information are published and linked, with no placeholder text.
- [ ] Search Console and analytics are set up if the brief asks for them. Analytics respects consent.

## Maintenance plan (agree with the client; typical)
| When | Task |
|---|---|
| Weekly or on alert | Review error and uptime alerts; fix or log |
| Monthly | `npm audit` and `npm outdated`; apply security and patch updates; rebuild and run the QA suite; broken-link check; review backups ran |
| Quarterly | Restore test of a backup; review analytics against the success measures in the brief; accessibility regression run (axe plus keyboard pass); performance check (Core Web Vitals); review library versions against the catalogue |
| Per framework release | Plan the upgrade as a task: read the release notes, upgrade on a branch, run the full QA, then deploy through the normal gates |
| Yearly | Review legal pages, licences and third-party terms; review user roles and remove unused accounts and keys |

Updates and upgrades that change behaviour follow the normal workflow and approval gates. They are never applied straight to production.
