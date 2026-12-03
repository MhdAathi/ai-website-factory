# Visual craft

Ten finishing rules that separate a designed interface from a default one. `design-standards.md` lists them in one line each. This file holds the specs, code and limits. Pick the ones that serve the brief and record them in `design-system.md` ("Visual craft"). Every rule still obeys contrast, reduced motion and the tokens-only rule.

Browser notes (written from memory on 2026-12-03, not verified against caniuse: check the project's browser targets before relying): `oklch()`, `color-mix()`, `mask-image` and `mix-blend-mode` are widely supported in current browsers. `linear-gradient(in oklch, ...)` is newer and less widely supported. Always write a plain fallback first.

## 1. Concentric radius
Nested rounded shapes share a centre, so the outer radius is the inner radius plus the gap between them: `outer = inner + padding`. If you know the outer radius, `inner = max(0px, outer - padding)`.
```css
.card { --pad: 0.75rem; --inner: 0.75rem; padding: var(--pad); border-radius: calc(var(--inner) + var(--pad)); }
.card > img { border-radius: var(--inner); }
```
- Never the same radius on the outer and inner shape. Pill (fully rounded) shapes are exempt.
- Define `--radius-inner` and the pairs in the tokens. Apply it to cards with media, buttons in toolbars, inputs in wrappers and chips in panels.

## 2. Alpha borders
Draw borders and dividers as the ink colour at low opacity, so they adapt to any surface and to dark mode.
```css
--color-edge: color-mix(in oklab, var(--color-ink) 12%, transparent); /* light: 8-16%, dark: 10-20% of the light ink */
```
- 1px. Use for card edges, dividers and table rules.
- A border that identifies a control (input, checkbox, select) must still reach 3:1 against its surroundings (WCAG 1.4.11). Use a solid token there.

## 3. OKLCH palettes
Write colour tokens as `oklch(L C H)`. Build each ramp by stepping lightness with one hue and a near-constant chroma. Equal lightness steps look equal.
```css
@theme { --color-brand: oklch(0.38 0.07 175); --color-brand-strong: oklch(0.3 0.06 175); }
```
- Ramp of about ten steps, lightness from 0.96 down to 0.14. Derive hover and active from the base by shifting L by about 0.05.
- Reduce chroma near the gamut edge (sRGB clips), and tint neutrals toward the brand hue (chroma 0.005 to 0.02).
- OKLCH lightness is a guide, not a contrast result. Compute WCAG ratios for every pair and write them in `accessibility.md`.
- `color-mix(in oklch, a 80%, b)` for tints and states.

## 4. OKLCH gradients
Interpolate in OKLCH (or `oklab` for neutrals) so midpoints stay clean and do not go grey.
```css
.fill { background: linear-gradient(var(--a), var(--b));              /* fallback */ }
@supports (background: linear-gradient(in oklch, red, blue)) { .fill { background: linear-gradient(in oklch, var(--a), var(--b)); } }
```
- Gradients stay a tool for showing something: depth, a scrim behind text, a data ramp. Two stops and a hue gap under about 60 degrees. The banned purple-to-blue hero and glow blobs stay banned (`generic-tells.md`).
- Check text contrast on the lightest and darkest point under the text.

## 5. Matched icon weight
An icon's rendered stroke equals the stem weight of the text beside it, and its box equals the text's line height.
- Regular 16px text pairs with a stroke of about 1.5px. Semibold pairs with about 2px. Set `stroke-width` per context, using a token.
- Icon sets are drawn on a 24px grid. At 16px a stroke of 2 renders about 1.33px, so scale the stroke up or use `vector-effect: non-scaling-stroke` to fix it in pixels.
- Align optically to the cap height, and keep one set and one stroke inside a component.

## 6. Masked edges
Content that scrolls or is clipped fades out at the edge instead of being cut off.
```css
.fade-x { mask-image: linear-gradient(to right, transparent, #000 2rem, #000 calc(100% - 2rem), transparent); }
```
- Use on horizontal scrollers, marquees, carousels, tab strips, long lists in panels and decorative grids behind a hero.
- At rest, the first and last items must sit outside the fade, or the fade switches off at that end (scroll-driven `animation-timeline: scroll(self inline)` or a small scroll handler).
- Masking is visual only. The content stays in the accessibility tree and keyboard order.

## 7. Blurred icon swaps
When one icon replaces another (copy to check, play to pause, save, like), stack both in one box and crossfade with scale and blur.
```css
.swap > svg { position: absolute; inset: 0; transition: opacity 150ms ease-out, transform 150ms ease-out, filter 150ms ease-out; }
.swap > [data-hidden] { opacity: 0; transform: scale(0.8); filter: blur(4px); }
```
- This is the one allowed exception to "`transform` and `opacity` only": `filter: blur()` on an icon of 24px or less, for 200ms or less.
- Use it for confirmations and state changes. Frequent and keyboard-driven toggles (nav, tabs, rows) change instantly (principle 18).
- Under reduced motion, swap with an opacity change of 150ms or less. The state change is announced through the accessible name or a live region, never by the animation.

## 8. Dark mode depth
On dark surfaces, depth comes from lighter surfaces, not shadows.
```css
--surface-0: oklch(0.16 0.01 175); --surface-1: oklch(0.2 0.01 175); --surface-2: oklch(0.24 0.01 175); --surface-3: oklch(0.28 0.01 175);
--edge-top: color-mix(in oklab, white 8%, transparent);   /* 1px highlight on raised panels */
```
- Each elevation step is 0.03 to 0.05 lighter in OKLCH. Never pure black (keep lightness near 0.14 to 0.18), never pure white text (about 0.92 to 0.96).
- Pull accent chroma down by about 10 to 15 percent so it does not glow. Shadows become faint or are dropped.
- Applies to any dark surface, including a dark hero. A site-wide dark mode still needs the brief to ask (`design-standards.md`). Verify every pair against AA.

## 9. Dynamic viewpoint (3D camera effect)
A subtle camera tilt that makes a 3D object, card or scene respond to the pointer or scroll. Full spec in `motion-principles.md`, "Dynamic viewpoint". Limits: decoration only, small angle, fine pointer, off under reduced motion, never moves text being read, always has a static rest pose.

## 10. Multiply blending
`mix-blend-mode: multiply` darkens what is behind it and keeps its detail, so a brand colour tints an image, a texture or a logo without flattening it.
```css
.tint { position: relative; isolation: isolate; }
.tint::after { content: ""; position: absolute; inset: 0; background: var(--color-brand); mix-blend-mode: multiply; }
```
- Use on light backgrounds for duotone images, paper and ink textures, stamps and shadows. On dark backgrounds multiply only gives black, so use `screen` there.
- `isolation: isolate` on the parent keeps the blend inside the component.
- Never on text. Compute contrast on the blended result. Do not animate large blended layers.
- Fallback: a plain overlay at 15 to 30 percent opacity.

## Review prompts
Concentric radii on every nested shape? Edges alpha, controls solid? Colours in OKLCH with ratios recorded? Gradients showing something, with a fallback? Icon strokes match the text? Scroll edges masked, first and last items clear? Icon swaps limited to confirmations? Dark surfaces stepped by lightness? Camera effect has a rest pose? Multiply isolated, never on text?
