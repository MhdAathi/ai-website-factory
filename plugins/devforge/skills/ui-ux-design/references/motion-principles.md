# Motion and interaction design

How to apply the 19 principles in `.claude/rules/design-standards.md` ("Motion and interaction principles"). The designer chooses and specifies; the frontend developer builds from the spec; QA verifies with `../../responsive-testing/references/motion-and-performance.md`.

## Choose by purpose
Start from the site's job, then pick only the principles that serve it. Write the choice and the reason in `design-system.md` under "Motion".

| Site type | Lean on | Keep quiet |
|---|---|---|
| Corporate, brochure, portfolio | 7 slow in/out, 3 stagger (one hero moment), 16 Von Restorff, 17 solid drawing | 1, 4, 5, 9 |
| Booking, forms, checkout | 12 Doherty, 13 Fitts, 14 Hick, 15 interruptibility, 1 exaggeration (errors), 19 peak-end (confirmation) | 3, 8, 9 |
| Dashboard, admin, data-heavy app | 12 Doherty, 18 frequency, 15 interruptibility, 2 origin (menus) | 1, 3, 6, 8, 11 |
| Showcase, campaign, product story | 3, 6, 8, 9, 11, 19, plus one signature moment | decoration on frequent controls |

Rule of thumb: one signature motion moment per page at most, plus feedback on controls. If a motion has no row in the spec, it does not ship.

## Timing and easing
| Use | Duration | Easing |
|---|---|---|
| Press, toggle, hover, focus feedback | 100–150ms | ease-out |
| Menu, popover, tooltip, accordion | 150–250ms | ease-out in, ease-in out (out can be 20–30% faster) |
| Modal, drawer, page section | 250–400ms | ease-in-out or a gentle spring |
| Large or distant movement, hero entrance | 400–500ms | ease-in-out, never longer |
| Stagger step | 30–60ms between items | same easing as the item |

Define easings once as tokens and use only those:
```css
:root {
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);      /* entering, feedback */
  --ease-in: cubic-bezier(0.64, 0, 0.78, 0);       /* leaving */
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);   /* moving on screen */
  --dur-fast: 120ms; --dur-base: 200ms; --dur-slow: 400ms;
}
```
No `linear` for movement (only for opacity-free progress or loops that the brief asks for).

## Micro-interaction spec (use in wireframe Notes or `design-system.md`)
```
Control: [name]    Frequency: [rare | occasional | constant]
Trigger → response: [press → scales to 0.97 in 100ms, ease-out; release returns in 150ms]
Principles: [4 squash and stretch, 12 Doherty]
Interruptible: [yes: transition retargets / Esc dismisses]
Reduced motion: [no scale; colour change only]
Fallback if JS fails: [CSS only, still works]
```
Frequency decides the amount: constant use gets instant response (18), occasional use gets the table above, rare high-stakes moments (success, error) may get more (1, 19).

## Principle patterns
- **Origin (2):** set `transform-origin` to the trigger side. Primitive libraries expose it as a CSS variable (Radix `--radix-popover-content-transform-origin`, Base UI `--transform-origin`): `transform-origin: var(--transform-origin)`. Modals scale from the centre.
- **Stagger (3):** `transition-delay: calc(var(--i) * 40ms)` with `--i` set per item in order. Cap at 8 items; beyond that reveal the rest together. Do not repeat on every re-render or route change.
- **Squash and stretch (4):** `active:scale-[0.97]` with `transition-transform`. Scale is `transform`, so it costs no layout. Avoid non-uniform stretch on text.
- **Rubber band (5):** drag with limits and elastic resistance (Motion `dragElastic`, or a spring back on release). Use `overscroll-behavior: contain` for inner scrollers. Never intercept the page's native scroll.
- **Anticipation (6):** a 4–8px counter-move before a large one, 80–120ms. Large or rare movements only.
- **Follow through (8) and secondary action (11):** delay the secondary element 40–80ms and give it half the amplitude. Example: a button press, then its arrow icon nudges 2px.
- **Arcs (9):** animate x and y with different easings, or follow a path, for long moves only. `offset-path` is not always GPU-accelerated; measure on mobile.
- **Exaggeration (1):** a 3–4 cycle shake of 4–6px over 300ms on the field or card (`translateX`). The error text and icon carry the meaning; reduced motion shows only those.
- **Doherty (12):** pressed state at once, optimistic UI where the action is safe to reverse, skeleton or progress when the work passes 400ms. Never show a spinner for work under 100ms.
- **Fitts (13):** primary actions in the thumb zone on mobile, targets at least 44×44px with padding, and a larger hit area than the visible shape. Sticky bottom bars for the main action on long mobile forms.
- **Hick (14):** at most one primary action per view, 5–7 top-level navigation items, long option lists grouped or searchable, defaults pre-filled.
- **Interruptibility (15):** prefer CSS transitions or springs for state changes, since they retarget mid-flight. `@keyframes` for one-shot flourishes only. Escape closes, a second click reverses, scroll and taps are never blocked by an animation.
- **Von Restorff (16):** one accent element per view (the primary action or the key figure). Check by squinting: only one thing should pop.
- **Solid drawing (17):** an elevation scale of 3–4 tokens (rest, raised, overlay, modal) with one light direction. Higher layers sit above lower ones consistently. Borders are fine instead of shadows.
- **Frequency (18):** list the controls used most (nav links, tabs, table rows, menu items) and give them no entrance animation, only an immediate state change.
- **Peak-end (19):** name the one or two peak moments and the ending of each main flow in the spec: the confirmation page, the success state, the first result. Specific copy and a clear next step beat decoration.

## Scroll, parallax and cursor effects
Decorative, so they pass the purpose test first. Use CSS (`scroll-timeline`, `position: sticky`, `IntersectionObserver` reveals) before a scroll library. Parallax moves only background layers, by small amounts, never text being read. Cursor-following effects are desktop-only with a fine pointer (`@media (pointer: fine)`), never carry meaning, and are off under reduced motion. Reveal-on-scroll content must exist in the DOM and be readable with JavaScript off or reduced motion on.

## Dynamic viewpoint (3D camera effect)
A small camera shift that makes a 3D object, card or scene answer the pointer or scroll. It is decoration, so it passes the purpose test and the scroll, parallax and cursor rules above.
- **Angle:** card or object tilt at most 8 degrees, camera orbit at most 10 degrees. Smooth the input (about 120ms ease-out, or a lerp of 0.08 to 0.12) so it never snaps.
- **Where:** the object or scene, never the text being read. Copy stays still.
- **Input:** fine pointer only (`@media (pointer: fine)`), or scroll progress through CSS `scroll-timeline`. No `deviceorientation` (iOS needs a permission prompt and large motion can cause motion sickness), unless the brief asks for it.
- **Reduced motion and touch:** the object sits at its rest pose. The rest pose is the composition the design is judged on.
- **Performance:** `transform` only (`perspective`, `rotateX`, `rotateY`), one effect per view, paused offscreen and when the tab is hidden. In Three.js or R3F, move the camera, not the scene, and stop the render loop when idle.
```css
@media (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .scene { perspective: 1000px; }
  .scene .object { transform: rotateX(calc(var(--py, 0) * -6deg)) rotateY(calc(var(--px, 0) * 8deg)); transition: transform 120ms ease-out; }
}
```
A small `pointermove` handler writes `--px` and `--py` in the range -1 to 1, throttled with `requestAnimationFrame`. Static fallback: the rest pose as an image or the unrotated element.

## Reduced motion
`prefers-reduced-motion: reduce` replaces movement, never information.
| Normal | Reduced |
|---|---|
| Slide, scale, parallax, shake, arcs, stagger, rubber band | Instant change or a short opacity fade (at most 150ms) |
| Autoplay or looping motion | Static first frame, with a play control |
| Shake on error | Error text and icon only |
| Smooth scroll | Native scroll |
Spec it per interaction in the micro-interaction block. Build it once with a token or the `motion-safe:` / `motion-reduce:` Tailwind variants, and in JS with `useReducedMotion` (Motion) or `matchMedia`.

## Static fallbacks
Every complex effect (canvas, 3D, Lottie, Rive, scroll storytelling) has a static version that carries the same content: a poster image or the final frame. It shows when JavaScript fails, WebGL is missing, the user prefers reduced motion, or the device saves data.

## Mobile and battery
Few simultaneous animations, `transform` and `opacity` only, `will-change` only on elements animating now. Pause loops and canvases offscreen and when the tab is hidden. No scroll-linked JavaScript when CSS `scroll-timeline` or `IntersectionObserver` is enough.
