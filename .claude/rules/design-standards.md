# Design Standards

Applies to all UI work. Corporate sites lean on brand and conversion; web apps lean on clarity and efficiency. Both follow the same foundations.

## Principles
- Professional, modern, purposeful. Every element earns its place.
- Hierarchy first: one clear primary action per view, obvious reading order.
- Design for the real content and brand of the project, not generic placeholder copy.

## Avoid generic AI-looking sites
Do not ship these defaults:
- Purple-to-blue gradient heroes, glowing blobs, and glassmorphism cards stacked everywhere.
- Centered hero + three identical icon cards + testimonial row + CTA banner as the only page pattern.
- Stock-icon-in-a-circle feature grids, emoji as icons, and lorem ipsum or "Welcome to our website" copy.
- Inter/system font with no type scale, and uniform rounded-xl + shadow-lg on everything.

Instead:
- Choose a distinct direction per project (palette, type pairing, layout rhythm, imagery style) and write it down in `docs/design/design-system.md` before building.
- Vary section layouts: split sections, asymmetric grids, full-bleed imagery, large type, data and product visuals.
- Use real, specific copy and real imagery. Mark any placeholder clearly.

## Design system
- Define tokens once (Tailwind theme / CSS variables): colour, type scale, spacing, radius, shadow, z-index, breakpoints.
- Colour: one brand colour, one accent, a neutral scale, and semantic colours (success, warning, error, info). Support dark mode only if the brief asks for it.
- Use tokens only. No hard-coded hex values or arbitrary `px` values in components.
- Build and reuse primitives (Button, Input, Card, Modal, Badge, Section, Container) before page-specific UI.
- Every component documents its variants and states: default, hover, focus, active, disabled, loading, error.

## Typography and spacing
- Max two font families (one is fine). Load via `next/font`.
- Modular type scale (for example 1.25 ratio) with defined line-heights. Body text 16px minimum.
- Line length 45–75 characters for body copy.
- Spacing on a 4px/8px grid. Use the same section padding and container width across pages.
- Heading levels follow the document outline, not the visual size.

## Mobile-first responsive
- Write base styles for mobile, then enhance with `sm:`, `md:`, `lg:`, `xl:`.
- Verify at 375px, 768px, 1280px and 1536px. No horizontal scroll at any width.
- Touch targets at least 44×44px. Primary actions reachable by thumb.
- Navigation collapses cleanly on mobile. Tables and data views have a mobile pattern (cards, scroll container, or priority columns).
- Use fluid sizing (`clamp`, `%`, `fr`, `aspect-ratio`) over fixed pixel widths.

## Accessibility (WCAG 2.2 AA)
- Text contrast 4.5:1 (3:1 for large text and UI components). Never use colour alone to convey meaning.
- Semantic HTML first: `header`, `nav`, `main`, `section`, `footer`, `button`, `a`. ARIA only where HTML can't express it.
- Everything operable by keyboard with a visible focus ring. Logical tab order. Modals trap and restore focus.
- Every image has meaningful `alt` (empty `alt=""` if decorative). Every form control has a visible label and an associated error message.
- Respect `prefers-reduced-motion` and `prefers-color-scheme` where relevant.
- Page has a skip link, a single `h1`, and a `lang` attribute.

## Animation and interaction
- Motion has a purpose: feedback, orientation, or emphasis. Not decoration.
- Durations 150–300ms for UI feedback, up to 500ms for larger transitions. Use ease-out for entering and ease-in for leaving.
- Animate `transform` and `opacity` only. Never animate layout properties.
- Provide hover, focus, active, loading and disabled states on interactive elements.
- Scroll effects stay subtle and never hide content. All motion is disabled or reduced under `prefers-reduced-motion`.
- Prefer CSS and Tailwind transitions. Add an animation library only for complex sequences, and only after approval.

## UX patterns
- Forms: inline validation, clear errors, correct `type` and `autocomplete`, no placeholder-only labels.
- Always design the empty, loading and error states, not just the happy path.
- Corporate sites: clear value proposition above the fold, visible CTA, trust signals (clients, results, certifications), contact path in the header and footer.
- Web apps: consistent navigation, clear feedback after actions (toasts or inline messages), confirmation for destructive actions, and keyboard shortcuts for power users where useful.
