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
- Durations 100–300ms for UI feedback, up to 500ms for larger transitions; nothing ordinary runs longer. Use ease-out for entering and ease-in for leaving (principle 7).
- Animate `transform` and `opacity` only. Never animate layout properties. One exception: a `filter: blur()` crossfade on icon swaps (24px or less, 200ms or less), see `visual-craft.md`.
- Provide hover, focus, active, loading and disabled states on interactive elements.
- Scroll effects stay subtle and never hide content. All motion is disabled or reduced under `prefers-reduced-motion`.
- Prefer CSS and Tailwind transitions. Add an animation library only for complex sequences, and only after approval.

- Parallax, scroll-linked and cursor-following effects are decoration: off under reduced motion and on touch, never move text while it is read, never hide content until scrolled. Spec in `motion-principles.md`.

### Motion and interaction principles
Apply these 19 principles with judgement, never all at once: pick the few that serve the project's purpose and record them in `docs/design/design-system.md`. Every one is subject to the rules above (purpose, `transform` and `opacity` only, reduced motion). Specs, timings and code: `.claude/skills/ui-ux-design/references/motion-principles.md`.

**Motion**
1. **Exaggeration:** expressive feedback only for meaningful outcomes, such as a short shake on a declined card. Always paired with text or an icon, never motion alone.
2. **Origin:** menus, popovers and tooltips grow from their trigger (`transform-origin` set to the trigger side). Centred modals scale from the centre.
3. **Stagger:** related items enter in sequence, 30–60ms apart, at most 8 items and about 400ms in total. First reveal only, never on repeat visits.
4. **Squash and stretch:** pressed controls scale to about 0.97 (`transform`) so they feel physical. Subtle, never on text-heavy or frequent controls.
5. **Rubber band:** drag and overscroll resist near a limit and spring back. Never trap native scroll.
6. **Anticipation:** a small 80–120ms counter-move before a large movement. Skip it for small or frequent ones.
7. **Slow in, slow out:** no linear easing on movement. Ease-out in, ease-in out, ease-in-out for on-screen moves.
8. **Follow through:** secondary elements settle just after the main one (a short overshoot or a 40–80ms delay).
9. **Arcs:** long moves between two places (an item flying to a cart) follow a curve. Short moves stay straight.
10. **Timing:** 100–300ms feedback, up to 500ms for larger transitions. Smaller and nearer is faster, larger and farther is slower.
11. **Secondary action:** one quiet supporting motion per primary one, smaller in size and never competing with it.

**Interaction and usability**
12. **Doherty threshold:** acknowledge every input within 100ms (pressed state, optimistic update, skeleton). Treat 400ms as the guideline for finishing the response, not a guarantee. Show progress beyond it.
13. **Fitts's law:** important targets are large and close to where the user's attention or thumb already is. At least 44×44px on touch, with the hit area extended by padding, not only the visual.
14. **Hick's law:** fewer choices per view. One primary action, progressive disclosure, grouped options, sensible defaults.
15. **Interruptibility:** the user can reverse, skip or dismiss any animation. Use transitions or springs for state changes (they retarget mid-flight), `Esc` and click-outside to dismiss, and never block input during an animation.

**Visual and experience**
16. **Von Restorff effect:** the one element that must stand out gets the distinct treatment. If three things stand out, nothing does.
17. **Solid drawing:** depth from a small elevation scale (3–4 token levels), a consistent light direction and clear layering. Not a shadow on everything.
18. **Frequency:** the more often a control is used, the less it animates. Frequent and keyboard-driven actions (tabs, menu rows, command palettes, table rows) get instant or near-instant response.
19. **Peak-end rule:** invest the polish in the moments that decide how the visit is remembered: the success state, the end of a flow, the first meaningful result. Calm and specific, not confetti by default.

## Visual craft
Finishing rules, chosen per brief and recorded in `design-system.md`. Specs, code and limits: `.claude/skills/ui-ux-design/references/visual-craft.md`.
- **Concentric radius:** nested shapes use outer = inner + padding.
- **Alpha borders** for decorative edges. Control borders stay solid and reach 3:1.
- **OKLCH palettes** and **OKLCH gradients**, with a plain fallback first. Contrast is still computed.
- **Matched icon weight:** the icon's stroke matches the text beside it.
- **Masked edges:** scrolling or clipped content fades out.
- **Blurred icon swaps:** confirmations only, never frequent toggles.
- **Dark mode depth:** lighter surfaces, not shadows. No pure black or white.
- **Dynamic viewpoint:** a small 3D camera tilt, fine pointer only (`motion-principles.md`).
- **Multiply blending:** brand tint over light images, never on text.

## Images, video and media
- Real, licensed or client-supplied assets only, with the licence recorded. Avoid generic stock imagery; one strong image beats five filler ones.
- Fixed aspect ratios (`aspect-ratio` plus `object-fit`), never stretched or squashed. Responsive `sizes`, modern formats through `next/image`, lazy loading except the LCP image.
- Video: no autoplay with sound, a poster image, captions or a transcript for speech, a pause control for motion, and a static fallback.
- Icons come from one set with one size and stroke, and icon-only buttons have accessible names.

## UX patterns
- Forms: inline validation, clear errors, correct `type` and `autocomplete`, no placeholder-only labels. Mark required fields, ask only for data you need, and say why and link the privacy notice where personal data is collected.
- Always design the empty, loading and error states, not just the happy path.
- Corporate sites: clear value proposition above the fold, visible CTA, trust signals (clients, results, certifications), contact path in the header and footer.
- Web apps: consistent navigation, clear feedback after actions (toasts or inline messages), confirmation for destructive actions, and keyboard shortcuts for power users where useful.
