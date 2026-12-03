# Client Discovery: turn a client call into a website brief

A Claude skill that turns your discovery-call notes, client emails or questionnaire into a project brief, testable requirements and a competitor research file. Every guess is labelled, so nothing about the client is invented.

> Written for: freelancers and small agencies who start web projects from client calls.

## Get it

- **Agensi listing:** [link added when live]
- **ZIP:** `client-discovery.zip` (one file, 4 Markdown files inside, about 7 KB).

## Install (2 minutes)

Claude Code reads skills from a folder called `skills`. Pick one place:

**For one client project** (only this folder):
1. Unzip the file.
2. Move the `client-discovery` folder into `.claude/skills/` inside your project folder. Create `.claude/skills/` if it is missing.

**For every project on your computer:**
1. Unzip the file.
2. Move the `client-discovery` folder into `~/.claude/skills/`.

Check it loaded: start Claude Code in the folder and ask "What skills do you have?". `client-discovery` should be listed.

## Use it

Paste your call notes (or drop the file in the project folder) and ask:

> Run the client-discovery skill on `call-notes.md`. Write `brief.md` and `requirements.md` into `docs/plan/`. Leave `research.md` as not done if I have not given you web access.

What you get in `docs/plan/`:

| File | What it contains |
|---|---|
| `brief.md` | Goals with success signals, audience, offer, brand and tone, constraints, competitors the client named, assumptions, open questions |
| `requirements.md` | Functional requirements with IDs (FR-01...) and priorities (P0, P1, P2), non-functional targets (speed, accessibility, browsers, privacy), acceptance criteria, Out of scope, open questions |
| `research.md` | Competitor table and market notes, with a source for every claim. Marked not done if there is no web access |

**Model:** use Claude Sonnet 5.5 or stronger. In testing, Haiku did not follow the templates.

**Tip:** the skill asks you only 1 to 3 questions that change scope or cost. Everything else becomes a labelled assumption you can confirm with the client.

## Before and after

| | Without this skill | With this skill |
|---|---|---|
| Time to a first brief | Hours of re-reading notes and writing by hand | Minutes to a draft, then your review |
| Requirements | Vague ("nice website") | Numbered, prioritised and testable |
| Scope creep | Found during build | Named in Out of scope before you quote |
| Guesses | Mixed in with facts, often unmarked | Every guess labelled `(assumption)` |
| Competitor research | Done only if you have time | Table with sources, or marked not done |
| Questions to client | Long list or none | 1 to 3 that matter, the rest assumed |
| Consistency across projects | Each brief looks different | Same structure every time |
| Handover to design and build | You re-explain the project | The files are the handover |

Times and effort depend on your work; this table shows what changes, not measured savings.

## What it does not do

- It does not design, write code, plan sitemaps or do SEO audits. Those are separate tasks.
- It does not replace your judgement or the client's sign-off. The output is a draft until the client approves it.
- It does not browse the web unless you give it access. Without access, competitor research is left as not done.
- It does not handle other kinds of project well. It was written for websites and web apps.

## Privacy

Keep client material in the client's own folder. Do not paste one client's notes into another client's project.

## Licence and support

Check the licence terms on the Agensi listing before reuse or resale.
