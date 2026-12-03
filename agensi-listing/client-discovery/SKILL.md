---
name: client-discovery
description: Turn a client's request into a testable project brief and requirements for a website or web app. Use when starting a new client project or when the user shares discovery-call notes, client emails, a questionnaire or an existing site, and whenever they ask for requirements, a PRD, user stories, acceptance criteria, project scope, or business and competitor research for a client, even if they only say a new client wants a site. Not for sitemaps or technical architecture, visual design, code, or SEO audits.
---

# Client discovery

Use this skill at the start of a client project, before any design or code. Its outputs are the brief, the requirements and the research. Everything later depends on them, so precision here prevents rework and fixed-price overruns.

## Inputs
- The client's material: brief, call notes or transcript, emails, existing site URL, brand assets.
- A project folder for this client only. Create a `docs/plan/` folder inside it if it does not exist. Never use material from another client.

## Outputs (in `docs/plan/`)
| File | Built from |
|---|---|
| `brief.md` | `assets/brief-template.md` |
| `requirements.md` | `assets/requirements-template.md` |
| `research.md` | Workflow step 7 below |

## Workflow
1. **Extract facts.** List what the client actually said. Keep their own words for goals, constraints and priorities.
2. **Find the gaps.** Compare the facts with `references/questionnaire.md`.
   - Ask only the 1 to 3 questions whose answers would change scope, cost or structure.
   - For everything else, write a labelled assumption and continue. Blocking on minor unknowns wastes the client's time. A visible assumption is cheap to correct.
3. **Classify the project.** Corporate, business, landing page, portfolio, web app, admin dashboard, or booking/management system. The type decides which sections apply. User stories are for apps only. Booking adds availability, payments and notifications.
4. **Write `brief.md`.** Cover goals with a measurable success signal, audience, offer, brand and tone, content status, constraints (budget, deadline, compliance), integrations, and the competitors the client named.
5. **Write `requirements.md`.**
   - **Functional requirements:** IDs (`FR-01`, `FR-02`, ...), one sentence each, testable by QA without asking anyone.
   - **Priority:** P0 means the site cannot launch without it. P1 is wanted in the same release. P2 can follow later. If P0 grows beyond a handful, ask the client what can wait. An inflated P0 list hides the real launch scope.
   - **Non-functional requirements** carry a number or a named standard. Use these defaults unless the client says otherwise: LCP under 2.5 s, CLS under 0.1, INP under 200 ms (measured on real users), WCAG 2.2 AA, the latest two versions of Chrome, Safari, Firefox and Edge, plus iOS and Android. Add the privacy, language and resilience targets for the project.
   - **Web apps:** user stories ("As a [role], I want [action] so that [benefit]") with Given/When/Then acceptance criteria.
   - **Websites:** acceptance criteria per page or feature.
   - **Always:** an Out of scope section and an Open questions table with who answers and by when.
6. **Separate facts from guesses.** Mark guesses `(assumption)`. Never invent client figures, testimonials, quotes or market data. Invented detail looks authoritative and misleads everyone downstream.
7. **Research → `research.md`.**
   - Competitor table: name, URL, positioning, strengths, weaknesses, what to adopt or avoid.
   - Then audience and market notes.
   - Cite a source you actually opened for every claim. Label anything else an assumption.
   - Research needs web access. If you have none, say so and leave the research sections marked as not done.
8. **Hand off.** Report the files written, the assumptions to confirm and the open questions. Treat the output as a draft until the client approves it.

## Project type cheatsheet
| Type | Usually needs | Usually out of scope |
|---|---|---|
| Landing page | One conversion goal, form, analytics | CMS, accounts |
| Corporate / business | Services, about, contact, trust signals | Customer accounts |
| Portfolio | Case studies, filtering, contact | Payments |
| Web app / dashboard | Roles, auth, CRUD, audit needs | Native apps |
| Booking system | Availability rules, payments, reminders | Staff payroll |

## Quality checks
- [ ] Every FR has an ID and a priority, and QA could test it as written.
- [ ] Every NFR has a number or a named standard.
- [ ] Assumptions are labelled. Nothing about the client is invented.
- [ ] Out of scope names the obvious adjacent requests (extra pages, languages, ongoing content, maintenance).
- [ ] Every claim in `research.md` has a source.
- [ ] Only this client's material was used.

## Report (10 lines or fewer)
Files written · project type · P0 count · assumptions to confirm · open questions.
