# Client discovery: research notes

Researched 2026-11-28, read-only via the GitHub API. Repo profiles, licences and risks are in [repository-comparison.md](repository-comparison.md) and are not repeated here.

## Sources and what was read
- `quitecommlt/product-manager-skill`: full `SKILL.md`, README (first 70 lines), file tree. Templates, playbooks and examples were **listed, not read**.
- `assimovt/productskills`: README, `package.json`, `marketplace.json`, `prd-writing` and `user-interview` in full. The other 14 skills were **named only**.

## Key finding
Both repos are written for **SaaS product managers**, not for an agency gathering requirements from a paying client for a website or app. The thinking is reusable. The artifacts and frameworks are not a fit as written.

## What each repo teaches
| Topic | quitecommlt | assimovt |
|---|---|---|
| Requirement gathering | 12-step default workflow. "Ask only if the missing information would materially change the output; otherwise state assumptions and proceed." | Evidence-first. No evidence means flag it as opinion. |
| Fact hygiene | Separates facts, assumptions, recommendations, open questions. Never invents customer or market data. | Quotes, numbers and observed behaviour only. |
| Business discovery | Framework table: JTBD, Lean Canvas, Double Diamond, risk mapping. Advises the *smallest* framework that works. | `jtbd-analysis`, `competitor-analysis`, `product-positioning` exist (not read). |
| User interviews | `customer-research-template.md`, `run-product-discovery.md` playbook (not read). | Mom Test plus YC Five Questions: ask about past behaviour, never pitch, deflect compliments, 5–8 interviews, always ask "who else should I talk to?" Template in `references/`. |
| Functional and non-functional requirements | "Make it fast" is not a requirement. "p95 < 300ms" is. | One sentence per requirement. P0/P1/P2. Only 3–5 P0s. |
| PRD | `prd-template.md`, `create-prd.md` (not read), a filled `example-prd.md`. | 7 fixed sections, 800–1200 words, **Out of Scope is mandatory**, every metric paired with a counter-metric, no implementation detail in a PRD. |
| User stories, acceptance criteria | `user-story-template.md`, `write-user-stories.md` playbook, an example (all unread). | Not covered. |

## Gaps for client website work (neither repo covers these)
Brand and tone, content inventory and ownership, existing-site audit, competitor URLs, budget and timeline, integrations (payments, CRM, email), compliance (GDPR, cookies), hosting and domain, accessibility target, sign-off process. Build these into our own questionnaire.

## Adopt (as ideas, rewritten)
- Assume and label rather than block. Cap questions at the few that change the output.
- Facts / assumptions / open questions as separate sections in every artifact.
- Mandatory Out of Scope, plus a P0 limit, to stop scope creep on fixed-price client work.
- Measurable requirements (numbers) for performance, accessibility and SEO targets.
- Mom Test habits adapted to client interviews: ask about their current process and last real example, not "would you like X?".
- Acceptance criteria written per page or feature, so QA can test them.

## Avoid
- SaaS-specific frameworks (RICE, Kano, AARRR, bet sizing, experiment design) for brochure sites. Offer them only for web apps.
- `quitecommlt`'s 11 KB `SKILL.md` and its very broad description ("ANY product-management task"). It would over-trigger and cost context in every session.
- Copying the example PRD (fictional invoicing app) or templates verbatim.
- `npx skills add` (assimovt's recommended install). It pulls a third-party CLI.

## Maturity note
Both repos were created and last pushed on a single day (2026-06-23 and 2026-02-18). No update history exists to judge maintenance. Treat them as idea sources, not dependencies.

## Token notes for the skill
Keep the questionnaire and templates in on-demand files. Do not load a framework menu by default.
