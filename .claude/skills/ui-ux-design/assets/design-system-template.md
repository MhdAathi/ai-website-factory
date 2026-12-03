# [Client] — Design system

**Status:** Draft, awaiting stage 6 approval

## Direction
**Subject:** [industry, audience, main job, materials and vocabulary of their world]
**Concept:** [one sentence]
**Signature element:** [the one memorable thing, and why it fits this client]
**Revisions after review:** [what read as a default, what replaced it, and why]

## Colour
| Token | Value | Role |
|---|---|---|
| `--color-ink` | #… | body text |
| `--color-surface` | #… | page background |
| `--color-brand` | #… | primary actions |
| `--color-accent` | #… | [one specific use] |
| `--color-success` / `--color-warning` / `--color-error` / `--color-info` | #… | feedback |

## Typography
| Role | Family | Sizes (mobile → desktop) | Weight | Line-height |
|---|---|---|---|---|
| Display | | | | |
| Body | | 16px → 18px | | 1.5–1.7 |

Scale ratio: [e.g. 1.25] · Max line length: [~70ch]

## Space, radius, elevation
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96 px
- Radius: [values and where each applies, varied by hierarchy]
- Shadow: [values, or "none: borders only", and why]

## Visual craft
From `references/visual-craft.md`. Record each rule used and where, and each skipped and why.
| Rule | Choice |
|---|---|
| Concentric radius, alpha borders, OKLCH colour, gradients | [radius pairs, edge token, ramps, fallbacks] |
| Icon weight, masked edges, icon swaps, dark depth, viewpoint, multiply | [strokes, regions, steps, max angle, or "none"] |

## Layout
- Container widths, grid columns per breakpoint, section rhythm.

## Motion
- **Principles used** (from `design-standards.md`, 19 available) and why: [e.g. 7, 12, 15, 19: booking flow]. Principles deliberately not used: [list].
- **Tokens:** easings `--ease-out`, `--ease-in`, `--ease-in-out`; durations fast 120ms, base 200ms, slow 400ms.
- **Micro-interactions:** [control → trigger → response, duration, easing, interruptible?, reduced-motion behaviour, static fallback]. Format in `references/motion-principles.md`.
- **Signature moment (at most one) and peak/end moments:** [..]
- **Frequent controls (no entrance animation):** [..]

## Component and motion stack
From `.claude/skills/ui-ux-design/references/library-catalogue.md`. One per job.
| Need | Choice | Tier | Reason from the brief |
|---|---|---|---|
| Primitives | [shadcn/ui on Base UI] | P1 | |
| Motion | [CSS only / Motion / GSAP] | | |

## Components
| Component | Variants | States |
|---|---|---|
| Button | primary, secondary, ghost | default, hover, focus, active, disabled, loading |
