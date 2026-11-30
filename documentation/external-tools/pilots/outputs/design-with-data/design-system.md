# Rosa's Bakery - Design system

**Status:** Draft, awaiting stage 6 approval. Pilot run: assumptions are labelled A1, A2 and so on.

## Direction
**Subject:** A family-run artisan bakery in Leeds with two shops (Headingley and city centre). Its main job on the web is turning "people constantly ring to order" into a finished cake order: pick a cake, a day and a shop. Visitors are mostly on phones (A1, from the brief), including Instagram followers and gluten-free customers who need to find their range fast. The world's own materials are the cake box, bakery string, the paper docket taped to a box with a name and collection day, the sticker on a special, flour, jam and pistachio.
**Concept:** The site works like the counter. The order form is the docket Rosa's staff would write, and everything else stays plain so the docket and the cakes carry the page.
**Signature element:** The cake order docket. The form sits on a white paper slip with a hard ink border, square corners and a dashed tear line above a stub that reads back the choice ("Collect Tue 1 Dec, from Headingley"). It is the one thing that looks like a bakery rather than like a template, and it sets up how the order is read when it reaches the shop (FR-05). Curd-yellow stickers are the only other flourish, and only for specials.
**Swap test:** Put "Bloom Patisserie" in the header and the berry and pistachio colours would still fit a patisserie. The docket, the two-shop collection choice and the "no phone call needed" copy would not. That is the specific part. Residual risk: the palette is a proposal, not taken from client brand assets (none supplied). If Rosa has a logo or colours, the brief wins and only the docket carries over.
**Revisions after review:**
1. The data's Bakery/Cafe palette (warm brown #92400E on cream #FEF3C7) is the palette tell in `generic-tells.md` (warm cream, dark text, clay accent). Replaced with berry (jam) on white, with a pistachio panel.
2. The data's font pairings for food (Playfair Display SC + Karla, Amatic SC + Cabin) read as serif-cream or twee. The brief says "not twee". Replaced with one rounded-geometric sans at heavy weight.
3. The data's "Menu hover + Order animations" and hero parallax or CTA pulse are motion tells. Dropped. Motion is limited to a 200ms colour change and the focus ring.
4. First sketch put curd yellow on the hero button. Curd on white is 1.6:1, so the hero button is white with berry text and curd is kept for stickers only.
5. Date errors use a thick red border plus words ("Error: ..."), never colour alone, because berry and error red are close in hue.

## Colour
| Token | Value | Role |
|---|---|---|
| `--color-ink` | #2B1A22 | body text, field borders, focus ring |
| `--color-muted` | #5E4A54 | help text and secondary copy |
| `--color-surface` | #FFFFFF | page background, docket paper |
| `--color-panel` | #E4ECD6 | pistachio panel behind the order section, selected shop |
| `--color-brand` | #8C1D4A | berry: header, hero, primary buttons on light |
| `--color-accent` | #F4C430 | curd: stickers for specials only; text on it is always ink |
| `--color-error` | #B3261E | error text and 3px field border, always with a message |
| `--color-success` | #1E6B3A | order confirmed message |
| `--color-warning` | #7A4A00 | lead-time notice, sold-out date |
| `--color-info` | #1F5A8A | allergen note |

Ratios below were computed by hand in this run (no scripts allowed); re-check with a tool at build time.

| Pair | Ratio | Needs | Result |
|---|---|---|---|
| ink on surface | 16.5:1 | 4.5 | pass |
| ink on panel | 13.6:1 | 4.5 | pass |
| muted on surface / on panel | 8.1:1 / 6.7:1 | 4.5 | pass |
| white on brand (header, hero text, button) | 8.8:1 | 4.5 | pass |
| brand on white (hero button text) | 8.8:1 | 4.5 | pass |
| brand on panel | 7.2:1 | 4.5 | pass |
| ink on accent (sticker) | 10.0:1 | 4.5 | pass |
| error on surface / on panel | 6.5:1 / 5.4:1 | 4.5 | pass |
| success on surface / on panel | 6.5:1 / 5.4:1 | 4.5 | pass |
| warning on surface | 7.5:1 | 4.5 | pass |
| info on surface | 7.3:1 | 4.5 | pass |
| field border ink on surface | 16.5:1 | 3 | pass |
| accent on brand (sticker edge on hero) | 5.4:1 | 3 | pass |
| accent on white | 1.6:1 | not used for text or borders | decorative only |

Gluten-free is labelled with the words "Gluten-free" plus an allergen note in info colour, never colour alone (FR-09).

## Typography
One family: Nunito Sans via `next/font` (400 and 800). The preview shows the system-font fallback.

| Role | Family | Sizes (mobile → desktop) | Weight | Line-height |
|---|---|---|---|---|
| Display (home hero only) | Nunito Sans | 36 → 72px, `clamp(2.25rem, 8vw, 4.5rem)` | 800 | 1.1, tracking -0.02em |
| H2 | Nunito Sans | 28 → 44px | 800 | 1.1 |
| H3 | Nunito Sans | 20 → 25px | 800 | 1.2 |
| Body | Nunito Sans | 16px → 18px | 400 | 1.6 |
| Small / help | Nunito Sans | 14px | 400 | 1.5 |

Scale ratio: 1.25 for H3 and below, with the hero display as a deliberate exception. Max line length: 34ch for the hero, 40ch for intros, ~65ch for body. Heading levels follow the outline: one h1 per page.

## Space, radius, elevation
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96 px (`--s1` to `--s16`). Section padding 48-64px on every page, container 1120px.
- Radius, varied by role: docket 2px (paper), fields 6px, buttons 8px, stickers 50%. No single radius on everything.
- Shadow: none. Borders only (2px ink on docket and fields), because the docket is paper, not a floating card.

## Layout
- Container 1120px, 16px gutter at 375, 32px from 768.
- Hero: full-bleed berry. 375: text then photo, stacked. 768+: text 1.2fr, photo 1fr, vertically centred.
- Order section: pistachio full-bleed. 1280+: intro 5 columns, docket 7 columns, intro stays at the top. Below 1280 they stack.
- Home section order (rest of page, not previewed): hero, order docket, this week's specials (asymmetric strip, one large item and a list), gluten-free split section, shops and hours, Instagram link. No three-identical-cards row.
```
375:                      1280:
[header: logo + links]     [header: logo ........ links]
[berry hero: h1,p,btn]     [berry hero: h1,p,btn | photo+sticker]
[photo + sticker]          [pistachio: intro | docket form ]
[pistachio: intro]         [                  | stub       ]
[docket form / stub]
```

## Motion
- Button hover is a 200ms ease-out background change; press is a 1px translate. No page-load animation; none is justified.
- Focus is an instant 3px ink outline (white on berry). Reduced motion: all transitions removed.
- Docket stub updates in place when the date or shop changes (build-time, no animation). Success state announces through a polite live region.

## Components
| Component | Variants | States |
|---|---|---|
| Button | primary (berry), light (on berry), ghost link | default, hover, focus, active, disabled, loading (keeps label) |
| Field (select, date, text, tel) | default | default, focus, error (3px error border + message), disabled |
| Shop radio card | Headingley, city centre | unselected, selected (panel fill + checked radio), focus |
| Docket | form + stub | empty, filled, error, submitting, success (stub becomes confirmation) |
| Sticker | special | one line of title, max ~24 characters |
| Gluten-free badge | text + info-colour allergen note | default |

Order flow stays at 6 steps or fewer (cake, date, shop, name, phone, send) per the acceptance criteria.

## Open design questions
- Gluten-free (FR-08) and menu browsing (FR-11) have no route in the sitemap. Assumed (A2): `/cakes?range=gluten-free` filter linked from the main nav. Confirm with the planner.
- Lead time (3 days in the preview) is a placeholder. Fixed list or custom cakes decides the cake field.
- Logo, brand colours and photography are unknown. Photo placeholders are marked in the preview.
- Six nav items collapse behind a menu button on mobile in the build; the preview just wraps them.

## Data used
Source: UI/UX Pro Max data in `.../uiux-data/data/`. Rows are cited by their `No` column. Queried with Grep and Read only; nothing was run.
| Source | Row or value | What I did |
|---|---|---|
| `products.csv` | No 63 Bakery/Cafe: landing "Hero-Centric Design + Conversion", considerations "Menu display, online ordering, location/hours, seasonal specials, appetizing photography" | Kept the hero-first plus conversion shape and used the considerations as a content checklist. Hours are not supplied yet, so they appear as a build to-do |
| `products.csv` | No 63 style "Vibrant & Block-based + Soft UI Evolution" (styles No 6, No 19) | Took only block sections and large type. Dropped the neon palette of No 6 and the soft shadows of No 19 (docket uses borders only) |
| `ui-reasoning.csv` | No 63 anti-patterns "Poor food photos + Hidden hours", must-have online-ordering | Kept both: photo slot is the hero's largest block, order is the second section on the page. Effects "Menu hover + Order animations" rejected (motion tell) |
| `colors.csv` | No 63 Bakery/Cafe: #92400E primary, #FEF3C7 background, #78350F foreground, #FDE68A border, #DC2626 destructive | Rejected the brown and cream set (palette tell). Changed destructive #DC2626 (4.8:1 on white, 4.0:1 on panel, fails) to #B3261E (6.5:1 and 5.4:1) |
| `colors.csv` | No 104 Booking & Appointment: "available green + confirm accent" | Concept only: success is green, but #1E6B3A is mine |
| `typography.csv` | No 19 Soft Rounded: Varela Round / Nunito Sans | Kept Nunito Sans only, at weight 800 for headings. Dropped Varela Round as too childlike |
| `typography.csv` | No 38 Indie/Craft (Amatic SC + Cabin), No 33 Restaurant Menu (Playfair Display SC + Karla) | Rejected: twee, and serif-cream tell |
| `landing.csv` | No 32 Hero-Centric Design: "one primary CTA", full-bleed hero, static hero under reduced motion | Kept all three. Dropped the parallax and CTA pulse effects |
| `styles.csv` | No 8 Accessible & Ethical: focus rings 3-4px, 44x44px targets | Used a 3px ring and 44-56px targets (these only restate `design-standards.md`) |
| `quick-reference.md` | `form-labels`, `inline-validation`, `error-clarity`, `primary-action`, `touch-target-size` | Used as a cross-check of the form and error design. No new rule was needed beyond the repo standards |

Everything else (docket signature, berry/pistachio/curd palette, tokens, layout, copy) is my own and came from the brief, not the data.
