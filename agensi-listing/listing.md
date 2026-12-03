<!-- Written for: you, Mohamed, to paste into Agensi. Draft. Nothing here is published. -->

**Name:** Turn a Client Call into a Website Brief and Requirements

**Summary:** Turns discovery-call notes, emails or a questionnaire into a project brief, testable requirements with IDs and priorities, and a competitor research file, with every guess labelled.

**What it does**
- Pulls the client's own goals, constraints and priorities out of call notes or emails, and asks only the 1 to 3 questions that would change scope or cost.
- Writes `brief.md` and `requirements.md` from templates: functional requirements (FR-01, P0/P1/P2), non-functional targets (Core Web Vitals, WCAG 2.2 AA, browsers) and an Out of scope section.
- Writes user stories with Given/When/Then acceptance criteria for web apps, and per-page acceptance criteria for websites.
- Labels every guess as an assumption and never invents client figures, testimonials or market data.

**Requirements**
- An AI coding agent that reads skills (Claude Code or similar).
- Your client's notes, transcript or emails. Web access is optional, needed only for competitor research.

**Known limitations**
- Competitor research needs web access. Without it, that section is left marked as not done.
- The questionnaire is written for websites and web apps. It does not cover other kinds of project.
- The output is a draft for the client to approve. It is not a contract.
- Not tested in a live agent session yet. The static check (every referenced file exists, no internal references) passed.

**Suggested price:** $5 (assumption, from your brief: start at $5)
