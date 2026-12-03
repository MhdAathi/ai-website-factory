# UI checklist

Run this on every screen before handoff. Each line is a pass/fail check. The thresholds (contrast, target size, breakpoints, motion timings) live in `design-standards.md` and are not repeated here.

## Keyboard and focus
- [ ] Every action works with the keyboard alone, in a logical tab order.
- [ ] Focus is always visible (`:focus-visible`) and never hidden behind sticky headers.
- [ ] Dialogs and drawers move focus in, trap it, close on Escape, and return focus to the trigger.
- [ ] Custom widgets (menus, tabs, comboboxes) follow the WAI-ARIA Authoring Practices patterns.

## Targets and input
- [ ] Small icons have a larger invisible hit area; touch targets meet the size in `design-standards.md`.
- [ ] Text inputs are at least 16px on mobile, so iOS doesn't zoom on focus.
- [ ] Browser zoom and paste are never disabled.
- [ ] Every drag, swipe or gesture also has a tap or keyboard alternative.

## Forms
- [ ] Every control has a visible label; placeholder text is never the only label.
- [ ] `type`, `name` and `autocomplete` are set so autofill and mobile keyboards work.
- [ ] Errors appear next to the field, and focus moves to the first error on submit.
- [ ] Submit stays enabled until it is pressed, then shows progress and blocks duplicate submits.
- [ ] Input the field can't accept is not silently blocked; it is explained.

## Navigation and state
- [ ] Links navigate (`<a>` or `Link`) and buttons act. Never swap them.
- [ ] Filters, tabs and pagination live in the URL, so refresh, share and Back work.
- [ ] Destructive actions ask for confirmation or offer Undo.
- [ ] Async results (toasts, inline validation) are announced through a polite live region.

## Content and layout
- [ ] No horizontal scroll at any width.
- [ ] Long names, long words, empty values and very long lists don't break the layout.
- [ ] Images have explicit dimensions or an aspect ratio, so nothing shifts on load.
- [ ] Loading indicators keep the button's label and don't flash on fast responses.
- [ ] Empty, loading, error and success states match the wireframe.

## Media
- [ ] Every image has a fixed aspect ratio, is not distorted, and has meaningful `alt` (or `alt=""` if decorative).
- [ ] Image, video and font licences are recorded; placeholder images are marked and none ship.
- [ ] Video has captions or a transcript, a poster, no autoplay with sound, and a fallback.
- [ ] Icons share one set and size, and icon-only buttons have accessible names.

## Visual craft
- [ ] Nested rounded shapes are concentric (`outer = inner + padding`).
- [ ] Decorative borders are alpha. Control borders are solid and reach 3:1.
- [ ] Colour tokens are OKLCH, gradients interpolate in OKLCH with a fallback, and every text pair has its ratio recorded.
- [ ] Icon stroke matches the adjacent text weight and icon boxes match the line height.
- [ ] Scrolling edges are masked, and the first and last items are clear at rest.
- [ ] Icon swaps with blur are confirmations only, 200ms or less, with a reduced-motion version.
- [ ] Dark surfaces step by lightness, with no pure black and no pure white text.
- [ ] Any 3D camera effect is 8 degrees or less, fine pointer only, and has a static rest pose.
- [ ] Multiply blends are isolated, never on text, and contrast is checked on the result.

## Motion
- [ ] Motion answers an action or guides attention once; nothing loops for decoration.
- [ ] `prefers-reduced-motion` removes or shortens all non-essential motion.
- [ ] Every animation matches the micro-interaction spec: tokens for duration and easing, `transform` and `opacity` only, and it can be interrupted.
- [ ] Frequent controls respond at once, and pressed or loading feedback appears within 100ms.
