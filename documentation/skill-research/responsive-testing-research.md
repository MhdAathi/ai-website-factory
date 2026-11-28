# Responsive testing: research notes

Researched 2026-11-28. Repo profiles are in [repository-comparison.md](repository-comparison.md).

## Sources and what was read
- `microsoft/playwright` docs: `best-practices-js.md` (headings and structure), `accessibility-testing-js.md` (key lines), `emulation.md` (headings). Visual comparison, forms and auth docs were **not read**.
- `microsoft/playwright-mcp`: README sections and security notes, `SECURITY.md` head.
- `vercel-labs/web-interface-guidelines`: rules sample (see [ui-ux-design-research.md](ui-ux-design-research.md)).

## Findings
**Playwright best practices (official)**
- Test user-visible behaviour. Keep tests isolated. Don't test third-party dependencies.
- Use locators (role- and label-based), web-first assertions, soft assertions, and the debugging tooling.
- Test across all browsers, run in CI, lint tests, use parallelism and sharding, keep Playwright up to date.

**Responsive**
- The emulation doc covers devices, viewport, `isMobile`, locale, timezone, permissions, geolocation, colour scheme, user agent, offline and JavaScript-disabled modes. Our viewport matrix (375, 768, 1280, 1536 px) can be expressed as Playwright projects.

**Accessibility**
- `@axe-core/playwright` runs the axe engine inside tests. Playwright's own doc says automated checks find only some problems and recommends combining them with manual assessment and inclusive user testing. It points to Accessibility Insights for WCAG 2.1 AA manual walkthroughs.

**Playwright MCP**
- Its README says coding agents may prefer the **CLI plus skills** because CLI workflows are **more token-efficient** (no large tool schemas or accessibility trees in context). MCP is positioned for exploratory and self-healing loops.
- "Playwright MCP is **not** a security boundary." `--allowed-origins` is not a security boundary and does not affect redirects. The default browser profile is persistent on disk. Isolated mode (`--isolated`) keeps it in memory.

**Interface guideline rules that translate into checks**
- Hit target size, no disabled zoom, input font size at least 16 px on mobile, visible focus, keyboard operability, error placement and focus-first-error, loading-button behaviour, no horizontal scroll, image dimensions to prevent layout shift.

## Adopt (as ideas, rewritten)
- Playwright test runner as the default tool. MCP stays optional and off.
- Viewport matrix as projects. Role- and label-based locators. Web-first assertions. Independent tests.
- axe scan per page, plus a short manual checklist for what axe cannot see (focus order, keyboard traps, zoom, reduced motion).
- Form validation test pattern: empty, invalid, valid, server error, double submit.
- Bug reports with steps and an owner, as already defined in `qa-engineer.md`.

## Avoid
- Playwright MCP by default. It adds tool schemas to context and is not a security boundary.
- Fixed waits and CSS-selector locators. Tests that depend on order or leftover data.
- Testing against production data.
- Visual snapshot comparison until the environment is pinned. Not researched here, so don't assert guidance on it.

## Gaps
Visual comparison workflow, authentication state reuse and network mocking were not read. Playwright is **not installed** anywhere yet, and installing it is a per-project decision for a later phase.

## Token notes
`SKILL.md` carries the matrix and checklist pointers. Config and a11y spec templates stay short and load only when a project is being set up. Reports use the formats already in `qa-engineer.md`.
