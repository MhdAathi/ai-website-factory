---
name: ui-ux-design
description: Create a distinctive, accessible design direction and buildable UI specs for a client website or web app. Use for design systems and tokens, colour palettes, typography, spacing, page layouts, wireframes, component states, responsive behaviour, accessibility specs, UX reviews of a page or flow, and whenever a design looks generic, templated or AI-generated and needs a real point of view. Also use when implementing UI, to apply the tokens and run the UI checklist. Not for planning which pages exist (website-planning), SEO, or backend work.
---

# UI/UX design

Stage 5 of the workflow in `CLAUDE.md`. The baseline (tokens, mobile-first, WCAG 2.2 AA, motion limits, banned clichés) is in `.claude/rules/design-standards.md`. This skill is the process that turns that baseline into a design specific to one client.

## Inputs
- `projects/<client>/docs/plan/brief.md`, `requirements.md` and `sitemap.md`.
- Brand assets, if the client supplied any.

## Outputs (in `projects/<client>/docs/design/`)
| File | Holds |
|---|---|
| `design-system.md` | direction statement and tokens (`assets/design-system-template.md`) |
| `wireframes/<route>.md` | one per route in `sitemap.md` |
| `accessibility.md` | contrast pairs with ratios, focus order, keyboard behaviour |

## Workflow (designer)
1. **Ground it in the subject.** Write one paragraph covering the industry, the audience, the page's main job, and the materials and vocabulary of that world. Distinctive choices come from the subject. A bakery and a law firm should not be able to swap designs.
2. **Draft a direction plan** before any detail:
   - **Palette:** 4–6 named colours plus semantic colours (success, warning, error, info).
   - **Type:** one or two families with clear roles, a type scale and line-heights.
   - **Layout:** the concept in one sentence plus an ASCII sketch, with alignment rules.
   - **Signature:** the one memorable element. Keep everything else quiet; one bold idea lands better than five.
   - **Motion:** where motion answers a user action, and whether any page-load moment is justified. Choose the principles that fit the site's purpose from `references/motion-principles.md` (19, in `design-standards.md`), and write each interaction's timing, easing, interruptibility, reduced-motion behaviour and static fallback.
   - **Visual craft:** which of the ten finishing rules in `references/visual-craft.md` apply (concentric radius, alpha borders, OKLCH colour and gradients, icon weight, masked edges, icon swaps, dark depth, dynamic viewpoint, multiply blending), and which do not.
   - **Component and motion stack:** the primitive layer, at most one motion engine, and any P2 or P3 library from `references/library-catalogue.md`, each with the brief-driven reason. CSS first.
3. **Review the plan against the brief.**
   - Run the swap test and the tells list in `references/generic-tells.md`.
   - Revise anything that reads as a default rather than a choice, and write down what changed and why. Where the brief states a style, the brief wins.
4. **Wireframe each route** (format below), mobile-first, at 375, 768, 1280 and 1536 px. Include the empty, loading, error and success states. Design these states, because they're where real users spend their frustration.
5. **Write `accessibility.md`.**
   - Compute the contrast ratio for every text and background pair, and every UI element pair, and record it.
   - Record the focus order, keyboard behaviour for custom widgets, and target sizes.
6. **Hand off** to frontend-developer: tokens, wireframes, and anything the wireframes can't show, such as interaction timing or edge cases.

## Wireframe format
```
## /route — purpose (covers FR-xx)
### 375px
[ASCII layout, top to bottom]
### 1280px
[ASCII layout]
Sections: name → content → primary action
States: empty · loading · error · success → what each shows
Notes: interactions, motion (micro-interaction spec: trigger, response, timing, reduced motion), content length limits
```
Keep each wireframe to about 80 lines. Every agent downstream reads it, so describe only what the layout can't show.

## Workflow (frontend-developer, when implementing)
- Use the tokens only. A missing value is a question for the designer, not a new hard-coded number.
- Add only libraries named in `design-system.md`, following the rules in `references/library-catalogue.md`. Restyle copied components with the tokens.
- Apply the visual craft choices in `design-system.md` as tokens. Specs and code are in `references/visual-craft.md`.
- Before handoff, run `references/ui-checklist.md` on every changed screen.

## Quality checks
- [ ] The direction paragraph names this client's subject, and the swap test passes.
- [ ] Every colour pair meets AA, with its ratio written down.
- [ ] Every route in `sitemap.md` has a wireframe with all four states and the breakpoints.
- [ ] The tokens cover every colour, size and spacing value the wireframes use.
- [ ] No item from the tells list appears without a brief-driven reason.
- [ ] Every motion has a purpose, a duration and easing from the tokens, a reduced-motion version and (if complex) a static fallback. Frequent controls do not animate.
- [ ] Every library in the stack is in the catalogue at a tier that fits, and copy-in (P3) components passed its review checklist.
- [ ] The UI checklist passes on built screens (frontend).

## Report (10 lines or fewer)
Direction in one sentence · signature element · routes wireframed · contrast results · open design questions.
