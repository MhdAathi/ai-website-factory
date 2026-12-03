# Corporate website template

A starting point for brochure and corporate sites: static pages, a validated contact form, security headers, SEO basics and an accessible, responsive layout. No database and no auth. It follows the DevForge rules in `.claude/rules/` (coding, design, security).

## What is included
| Area | Contents |
|---|---|
| Pages | Home, Services, About, Contact, Privacy, plus `not-found`, `error`, `sitemap.xml`, `robots.txt` |
| Components | `ui/` (Container, Section, Button), `sections/` (header, nav, footer, page intro, CTA band), `contact/` (form) |
| Design tokens | `src/app/globals.css`: palette (contrast-checked), type scale, spacing rhythm, radius, shadow. Two fonts via `next/font` (Bricolage Grotesque and Instrument Sans). Direction: "night studio" (near-black surfaces, warm paper, one lime signal colour). |
| Security | CSP and other headers in `next.config.ts`; contact form validated with Zod on the server, honeypot, rate limit, generic errors; JSON-LD serialised with `<` escaped |
| SEO | Per-page metadata, canonical URLs, Organization JSON-LD, sitemap, robots, `noindex` unless `NEXT_PUBLIC_INDEXABLE=true` |
| Stack (pinned) | Next.js 16.4.6, React 19.3.1, Tailwind CSS 4.3.5, TypeScript 5.9.3, Zod 4.6.7, ESLint 9.39.5 |

The home page is built with CSS only, so the template still ships no animation or icon package: word-by-word hero entrance, scroll-driven reveals and reading-progress bar (progressive enhancement), bento tiles with a mouse-only spotlight, a pausable client marquee, a CSS product visual, a small count-up island, and an inline icon set (`src/components/ui/icon.tsx`). No shadcn/ui, Motion, GSAP, Lucide, analytics or CMS: add them only when the client project needs them, one at a time (see `library-catalogue.md`, "Pick by need").

## Start a client project
1. Copy this folder to `projects/<client>/` (never edit the template for one client).
2. `git init`, and confirm `git check-ignore .env.local` prints the path before the first commit.
3. Do stages 1 to 6 of the DevForge workflow in `docs/` first (brief, requirements, sitemap, architecture, design system, approval). Do not edit the code before the design system is approved.
4. `npm ci` (uses the committed lockfile). Copy `.env.example` to `.env.local`.
5. Replace every placeholder and sample value: `grep -rn "SAMPLE\|\[\[" src docs`. The home page ships with SAMPLE copy so the design can be judged at its best. The build must not ship with any left.
6. Mirror the approved design system into the tokens in `src/app/globals.css`.
7. Rename the project in `package.json`, and set `NEXT_PUBLIC_SITE_URL`.

## Needs a decision per project
- **Contact delivery is not implemented.** `src/server/send-contact-message.ts` returns an error in production until an email provider is wired in. In development it accepts messages without sending them.
- **Rate limiting is per server instance** (`src/lib/rate-limit.ts`). Use a shared store before relying on it for a busy or high-risk form.
- **CSP allows inline scripts** (a static CSP cannot do otherwise with Next.js). For sites with auth, payments or user content, switch to a nonce-based CSP in `src/proxy.ts`.
- **Privacy page is a placeholder.** The client must approve real text. Add cookie consent before any non-essential analytics (UK and EU).
- **Images:** none included. Use `next/image` with real photography; boost only the LCP image (`loading="eager"` or `fetchPriority="high"` on Next.js 16).

## Quality gates (run before handoff)
```sh
npm run lint && npm run typecheck && npm run build
```
Then QA (Playwright, 375, 768, 1280 and 1536 px) and review per the workflow. Do not deploy without `/deployment`.

## Verified (2026-11-29, in a scratchpad copy; nothing was run in a browser)
- `npm run lint`: clean. `npm run typecheck`: clean. `npm run build`: passes, all 8 routes static.
- `npm audit`: 0 vulnerabilities. Lockfile: 434 packages, all from `registry.npmjs.org`.
- Contrast ratios of the palette computed against WCAG 2.2 AA.
- **Not yet verified:** rendering in a browser, the contact form flow, security headers on a running server, responsive widths and Lighthouse. These need a Playwright run (stage 8) on a real project.
- **Known notice:** npm reports ESLint 9.39.5 as no longer supported. ESLint 10 ran cleanly but only by overriding plugin peer-dependency ranges, so it is not adopted yet. Revisit when `eslint-config-next` declares ESLint 10 support.
