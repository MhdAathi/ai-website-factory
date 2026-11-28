# UI/UX design: research notes

Researched 2026-11-28. Repo profiles and licences are in [repository-comparison.md](repository-comparison.md).

## Sources and what was read
- `anthropics/skills` `frontend-design`: **full**.
- `nextlevelbuilder/ui-ux-pro-max-skill`: `SKILL.md` (first 70 lines), `plugin.json`, file tree, a read-only grep of three scripts. Data CSVs not opened.
- `vercel-labs/agent-skills` `web-design-guidelines`: `SKILL.md` in full. `vercel-labs/web-interface-guidelines`: README rules (Interactions, Forms, Performance sampled) and `install.sh` text (**not run**).
- `tyfarrago-hub/taste`: README, LICENSE, CREDITS only. **No individual skill was read.**

## What the sources teach
**frontend-design (strongest source for our "avoid generic" goal)**
- Ground the design in the real subject, audience and brief. Confirm if the brief is silent.
- Two passes: write a compact plan (4–6 named hex colours, type roles, layout concept with ASCII wireframes, principles), review it against the brief, then build, then critique.
- Names the current "AI default" patterns: cream background with serif and terracotta accent; near-black with one acid accent; broadsheet layout with hairlines; the SaaS card kit (identical rounded cards, one radius, same soft shadow, gradient washes); template chrome (tracked all-caps eyebrow on every heading, middle-dot meta strings, spaced em-dash labels, arrows on links, mono labels).
- Restraint: spend boldness in one place. Non-user-triggered motion only sparingly. Quality floor: responsive, visible focus, reduced motion, accessible.
- This skill is **already installed** in this environment (listed as `frontend-design`), so nothing needs importing.

**ui-ux-pro-max**
- Useful structure: rules in priority order (accessibility, touch, performance, style, layout, type and colour, motion, forms, navigation, charts) and a "query contract" (smallest search mode, verify the result fits the product, retry once, do not persist unverified output).
- It is mostly a **data product**: roughly 2 MB of CSVs (80 styles, 194 palettes, 74 font pairings, 23 stacks) queried by `scripts/search.py`. Most of the 23 stacks are irrelevant to us.

**Web Interface Guidelines**
- Concrete, testable rules: hit targets at least 24 px (44 px on mobile), inputs at least 16 px on mobile, never disable zoom or paste, URL as state, links are links, confirm destructive actions, errors next to fields with focus on the first one, explicit image dimensions, preload only above-the-fold images.
- Some rules are opinionated (for example "don't pre-disable submit"). Treat them as defaults, not law.
- The skill version bundles a **pinned snapshot with a SHA-256 hash and says not to fetch rules from the network**. That is a good pattern.

**taste**
- Its README organises skills by task: shape (discovery brief), build, polish, adapt, harden, audit, critique, tone (bolder/quieter). The taxonomy is a useful idea. Content unread.

## Adopt (as ideas, rewritten)
- frontend-design's plan, review, build, critique loop, and the "would this design work for any similar brand?" swap test.
- A short list of AI-default tells to check against, kept in a reference file.
- WIG-style testable checklist, restated in our own words and tied to `design-standards.md`.
- Priority ordering from ui-ux-pro-max: accessibility and touch first, charts last.
- Pin any external rule snapshot with a hash. Never fetch rules at runtime.

## Avoid
- Choosing from a menu of "80 styles". Menus produce the templated output we want to avoid. Derive direction from the client brief.
- Running ui-ux-pro-max scripts: they load `.env` files (including `~/.claude/skills/.env`), call external APIs and fetch remote images; one shells out to `npx shadcn@…`. Do not install its CLI.
- Anything from `taste`: six of its skills are vendored from an unlicensed upstream (see comparison file).
- Restating `design-standards.md`. The skill adds process and checklists, not duplicate rules.
- Hard-coded palettes or font names from any source.

## Gaps
Colour and typography method beyond "named tokens and a scale". Component design guidance (shadcn/ui usage) was not researched. Animation guidance is covered only at the principle level.

## Token notes
Process in `SKILL.md`; the AI-tells list and the UI checklist as on-demand references; one token template.
