# Rosa's Bakery — Design system

**Status:** Draft, awaiting stage 6 approval
**Scope of this pass:** direction, tokens, and a hero + cake-order preview (`preview.html`). Wireframes for all six routes (`/`, `/cakes`, `/shops`, `/specials`, `/about`, `/contact`) and `accessibility.md` are not yet written.

## Direction
**Subject:** A family-run artisan bakery in Leeds with two shops (Headingley, city centre). Customers are local people buying a cake for a birthday or gathering, mostly on a phone (assumption), plus gluten-free customers who need to find their range fast and Instagram followers checking the week's specials. The page's main job is to get a visitor from "I need a cake" to a submitted order without phoning. The world's materials are paper bag and order pad, flour, and the pink of Yorkshire forced rhubarb (grown around Leeds). The vocabulary is the counter: docket, collection, "ready for Saturday".
**Concept:** A modern, plainly spoken bakery site where ordering feels like filling in the order pad at the counter, with one confident rhubarb colour and no rustic decoration.
**Signature element:** The **order docket**. The cake order form is styled as a paper counter slip: white sheet, ink border, a custard-yellow stub on top with a dashed tear line ("Order docket / Collection only"). It carries the one job of the site, it echoes how Rosa's staff take orders today (by phone onto a pad), and it is the only place the custard colour appears at full size. Everything else stays quiet.
**Revisions after review:**
- Draft 1 was a cream background, dark serif headline and terracotta accent. That is the palette tell in `generic-tells.md` and would fit any bakery (fails the swap test). Replaced with a cool-neutral flour white, a deep rhubarb brand colour (Leeds-specific) and a blush panel, with a geometric-grotesque display face instead of a serif.
- Draft 1 hero was centred with three feature cards. Replaced with an asymmetric 7/5 split: headline and two actions on the left, a tall photo with one cut corner and the week's special on the right. Cakes are the hero, and the specials strip makes FR-07 visible without a separate section.
- Dropped the all-caps eyebrow labels, the arrows on buttons, numbered steps and the fade-up entrance. Nothing in the brief justifies them.
- "Not twee" read as: no script fonts, no gingham, no hand-drawn wheat, no "baked with love" copy. Warmth comes from the colour and the plain, friendly sentences.
- Gluten-free is a secondary hero action and a main-nav item (FR-08, one click), not a hidden filter.
- The brief states no style beyond "warm but modern, not twee", so the brief did not override any choice.

## Colour
One brand colour (rhubarb), one accent (custard), a neutral scale, and semantic colours.

| Token | Value | Role |
|---|---|---|
| `--color-ink` | #2B1D22 | body text, form borders on the docket, focus ring |
| `--color-muted` | #5E4E54 | secondary text, hints |
| `--color-surface` | #F8F6F3 | page background ("flour") |
| `--color-paper` | #FFFFFF | cards, docket, inputs |
| `--color-brand` | #A8203F | primary buttons, logo, selected state border (rhubarb) |
| `--color-brand-strong` | #85182F | brand hover/active |
| `--color-tint` | #F6E1E4 | order section background, ghost-button hover, selected shop |
| `--color-accent` | #F2C14E | docket stub and the specials marker only (custard) |
| `--color-line` | #8C7A80 | input and option borders (UI component contrast) |
| `--color-success` | #2F6B45 | confirmation messages |
| `--color-warning` | #8A5A00 | lead-time and low-availability notices |
| `--color-error` | #B3261E | field errors |
| `--color-info` | #1F5F8B | neutral notices, allergen note |

Semantic colours are always paired with an icon or text label, never colour alone. No dark mode (the brief does not ask for it).

### Contrast (computed, WCAG relative luminance)
| Pair | Ratio | Needs | Result |
|---|---|---|---|
| ink on surface | 14.96 | 4.5 | pass |
| ink on paper | 16.13 | 4.5 | pass |
| muted on surface | 7.23 | 4.5 | pass |
| muted on paper | 7.80 | 4.5 | pass |
| paper on brand (button text) | 7.13 | 4.5 | pass |
| paper on brand-strong (hover) | 9.68 | 4.5 | pass |
| brand on surface (ghost button text) | 6.61 | 4.5 | pass |
| brand on tint (ghost hover) | 5.71 | 4.5 | pass |
| ink on tint | 12.91 | 4.5 | pass |
| ink on accent (stub text) | 9.61 | 4.5 | pass |
| success on surface | 5.88 | 4.5 | pass |
| warning on surface | 5.49 | 4.5 | pass |
| error on paper / surface | 6.54 / 6.06 | 4.5 | pass |
| info on surface | 6.35 | 4.5 | pass |
| line on paper (input border) | 4.03 | 3.0 | pass |
| line on surface | 3.74 | 3.0 | pass |

Custard is never used as text colour or as the only border of a control. In the preview, the specials marker is a decorative left bar next to ink text.

## Typography
Max two families, loaded with `next/font`. The preview uses system fallbacks because it may not load external fonts.

| Role | Family | Sizes (mobile → desktop) | Weight | Line-height |
|---|---|---|---|---|
| Display (h1) | Bricolage Grotesque, fallback Avenir Next / system-ui | 36px → 68px, fluid `clamp(2.25rem, 7vw, 4.25rem)` | 700 | 1.1, letter-spacing -0.01em |
| Display (h2) | Bricolage Grotesque | 28px → 44px | 700 | 1.1 |
| Display (h3) | Bricolage Grotesque | 22px → 28px | 600 | 1.2 |
| Body | Figtree, fallback system-ui | 16px → 18px | 400 / 700 | 1.5–1.6 |
| Small / hint | Figtree | 14px | 400 | 1.5 |
| Button, label | Figtree | 16px | 700 | 1.25 |

Scale ratio: 1.25 for body-to-h3 steps; h1 is deliberately larger (hero scale). Max line length: ~65ch (`52ch` hero paragraph). Heading levels follow the outline: one h1 per page, h2 per section.

## Space, radius, elevation
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96 px (tokens `--s1`…`--s9`). Section padding: 48px mobile, 64px desktop (hero and order section both use this rhythm; other sections vary by content, not by whim).
- Radius, varied by hierarchy: `--r-sm` 6px for controls and the docket (the counter slip is nearly square on purpose); `--r-lg` 20px for photography, with the bottom-left corner left square (the "cut corner" repeats on every product photo).
- Shadow: none. Borders and flat colour panels give separation (docket has a 2px ink border), so there are no card shadows to repeat.

## Layout
- Container: max 1120px, 16px gutters on mobile, 32px from 760px. Same container on every page.
- Hero (home): one column on mobile, 7fr/5fr grid from 760px, text left, photo and special right, bottom-aligned.
- Order section: blush full-bleed band; heading and reassurance left (4fr), docket right (7fr) from 760px; stacked on mobile.
- Shop choice: two large radio options (min 56px tall), side by side from 760px.
- Breakpoints: 375 (base), 768, 1280, 1536. Fluid type and `aspect-ratio` instead of fixed widths.

```
375px                     1280px
[logo      menu]          [logo        nav nav nav nav nav]
H1 (4 lines)              H1 (3 lines)            [ photo 4:5 ]
paragraph                 paragraph               [ ........ ]
[Order a cake]            [Order] [GF range]      [special bar]
[See GF range]
[photo 4:5]               ---- blush band ------------------------
[special bar]             Order a cake        [ stub ......... ]
-- blush band --          reassurance         [ cake | date    ]
Order a cake              lead-time hint      [ shop | shop    ]
[ stub ]                                      [ name, email .. ]
[ form, 1 column ]                            [ Send my order  ]
```

## Motion
- Button background colour and 1px press (`transform`), 150–200ms ease-out. Radio/selected shop state changes instantly (border and tint).
- No page-load animation. No scroll-triggered entrances. Reduced-motion: all transitions removed.
- Success state of the form (after submit): the confirmation panel replaces the docket and moves focus to its heading; no animation.

## Components
| Component | Variants | States |
|---|---|---|
| Button | primary (rhubarb fill), ghost (rhubarb outline) | default, hover, focus-visible (3px ink ring, 3px offset), active, disabled, loading (label kept, spinner after 300ms, duplicate submit blocked) |
| Input / Select / Date | text, email, tel, select, date | default, focus, filled, disabled, error (error colour border, icon and message under the field, `aria-describedby`) |
| Shop option (radio card) | Headingley, City centre | default, hover, selected (rhubarb border + tint), focus-visible, error (none chosen) |
| Docket | order form | default, submitting, error summary (focus moves to first error), success (confirmation panel with order details) |
| Special marker | with photo, without photo | default, empty (section hidden, never an empty box), expired (removed) |
| Badge | gluten-free (text label plus allergen note, not colour alone) | default |
| Nav | desktop row, mobile collapsing | default, hover, current page (`aria-current`), focus-visible |

### Docket states (cake order)
- **Empty:** all fields blank, shop unselected, submit enabled (no disabled button before use).
- **Loading:** button shows "Sending…" with label kept, fields locked.
- **Error:** inline message beside each failing field; date before lead time says "Choose [earliest date] or later" (FR-03); a summary at the top moves focus to the first error.
- **Success:** replaces the form with "Thanks, [name]. Your order for [cake] on [date] at [shop] is with the shop. A confirmation is on its way to [email]." Mentions that staff confirm (orders are not guaranteed capacity).

## Preview notes and assumptions (labelled)
- Hero copy, cake names and the weekly special are placeholders (marked in the file). No photos have been supplied, so a labelled block stands in.
- Lead time is "[TBC]" and `min="2026-12-02"` on the date field is an illustrative value. In the build the minimum is calculated from Rosa's lead-time setting.
- The form has cake, date, shop, name, email (for FR-04) and phone (FR-05). Message, flavour and allergy notes are left out until Rosa confirms fixed list vs custom orders; the order intro points allergies to the shop reply for now.
- No payment step is shown (FR-12 is P2, pending).
- Bricolage Grotesque and Figtree are proposed, not yet approved. If the client has Wix/Instagram brand fonts or a logo colour, those take precedence and the palette should be revisited.
- The rhubarb colour is a proposal. If a logo exists with its own colour, keep it as brand and recheck the contrast table.

## Open design questions
1. Does Rosa have a logo or brand colour on the Wix site or Instagram? It overrides rhubarb if so.
2. Who supplies photography and when? The hero needs a real photo of a finished cake; the 4:5 crop and cut corner assume one.
3. Fixed cake list or custom orders? This changes the docket length and whether the cake select becomes visual cards on `/cakes`.
4. Lead time and blocked dates, to write the real date-error message and the date field's behaviour.
