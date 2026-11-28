# Lighthouse audits

Lighthouse is a lab tool. It shows what to fix, not how real users experience the site. Report it honestly.

## Before running
- **Node:** Lighthouse 13.x requires Node `>=22.19`. Lighthouse 12.x requires `>=18.16`. Check `node --version` first. If the CLI isn't usable, the Lighthouse panel in Chrome DevTools needs no install.
- **Approval:** Lighthouse isn't a project dependency by default. Running `npx lighthouse@13` downloads it, so ask first (dependency rule in `coding-standards.md`). Never install it globally without approval.
- **What to test:** a production build (`npm run build && npm run start`) or the preview URL. Development mode is slow and unoptimised, and its scores mean nothing.
- **Environment:** close other heavy apps, and use a stable network. Browser extensions distort results. The CLI's clean profile avoids them.

## Run
```bash
# mobile (default form factor), run 3+ times
npx lighthouse@13 http://localhost:3000/ --only-categories=performance,accessibility,best-practices,seo \
  --output=json --output-path=./lh/home-mobile-1.json --chrome-flags="--headless=new"
# desktop
npx lighthouse@13 http://localhost:3000/ --preset=desktop --only-categories=performance,accessibility,best-practices,seo \
  --output=json --output-path=./lh/home-desktop-1.json --chrome-flags="--headless=new"
```
Keep the `lh/` output out of git, or in the scratchpad.

## Report
| Route | Form factor | Runs | Perf (median, range) | A11y | Best practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|---|---|

- Scores vary between runs even without code changes (official guidance). Use the median of at least 3 runs and show the range.
- **INP is not measured** in a standard page-load run. Lighthouse's INP audit runs only in timespan (user-flow) mode. Use TBT as the lab proxy, and get INP from field data when the site has traffic.
- Record the Lighthouse version, the Node version, and whether this was a preview or local production build.
- Hand each failing audit to its owner: images and layout shift to frontend, slow server responses to backend, metadata to SEO.

## Targets
Use the performance targets in `coding-standards.md` and the accessibility standard in `design-standards.md`. A high Lighthouse score doesn't prove WCAG conformance, because automated checks cover only part of it.
