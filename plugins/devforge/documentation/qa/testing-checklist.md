# Testing checklist

Copy into `docs/qa/report.md`. Mark each item **pass**, **fail (BUG-id)**, **n/a (reason)** or **manual (how)**. Items marked ◆ are in the starter specs. Widths: 375, 768, 1280 and 1536 px. Browsers: Chromium, Firefox, WebKit; devices: iPhone 15, Pixel 7, iPad (gen 7).

## Browser and interaction (B)
- B-01 ◆ Every route loads with status 200 (or the expected redirect) and its single `h1`
- B-02 ◆ No uncaught exceptions or `console.error` on any route at any width
- B-03 ◆ No broken internal links; external links open safely (`rel` set when `target="_blank"`)
- B-04 ◆ No broken images (all `img` load with natural width > 0); every image has `alt`
- B-05 ◆ No failed network requests (4xx or 5xx) during a page load, except expected ones
- B-06 Primary navigation works on every page; the current page is indicated (`aria-current`)
- B-07 Skip link works; the browser back and forward buttons behave; refresh keeps state where expected
- B-08 404 page shows for an unknown URL and offers a way back; error boundary renders when forced
- B-09 Cross-browser: B-01 to B-05 pass in Chromium, Firefox and WebKit
- B-10 Edge (Chromium `msedge` channel) smoke of the main journey; iOS Safari and Android Chrome via the iPhone 15 and Pixel 7 profiles, with a real-device check marked **manual (how)** or n/a with the reason
- B-11 Browser zoom to 200% and the smallest and largest supported viewports; features without support (for example `backdrop-filter`, View Transitions) degrade to a working layout
- B-12 Network failure: with the network offline or a request failing (`page.route` abort), the user sees a message and a retry, and keeps their input
- B-13 Slow network and CPU (Chromium throttling, slow 4G and 4x CPU) on the home page and one heavy route: content usable, no layout jump, LCP noted in the report
- B-14 No placeholder text (lorem ipsum, TODO, "coming soon"), no test data and no `example.com` links in the production build
- B-15 Media: images keep their ratio, video has captions or a transcript and a fallback, nothing autoplays with sound
- B-16 Admin and dashboards: a non-admin gets 404 on admin routes, destructive actions ask for confirmation, tables work at 375px, lists paginate and filter on the server

## Responsive (R)
- R-01 ◆ No horizontal scroll at each width, on every route
- R-02 Navigation collapses on mobile and every item is reachable with a touch
- R-03 Main call to action visible without scrolling on 375 and 1280
- R-04 Nothing clipped, overlapping or cut off; text does not overflow its container
- R-05 Tap targets at least 44 by 44 px on mobile
- R-06 Reflow at 200% zoom and 320 px width without loss of content
- R-07 Real device profiles (iPhone 15, Pixel 7, iPad) pass R-01 to R-05

## Forms and validation (F)
- F-01 Empty submit shows an error for each required field, tied to the field, focus moves to the first
- F-02 Invalid values (bad email, too short or long) show clear field-level messages; input is kept
- F-03 Valid submit shows a success state; the form resets or is replaced
- F-04 Server error shows a generic message and **keeps the user's input** (no stack traces, no internal text)
- F-05 Double submit is prevented (button disabled while pending)
- F-06 Honeypot or bot protection present on public forms; a filled honeypot gets no useful signal
- F-07 Over-length and unexpected input are rejected on the **server** (test by posting directly, not only through the UI)
- F-08 Rate limiting responds with a clear message after repeated submits (and does not lock out other users)

## Loading, error and empty states (ST)
- ST-01 Every async view has a loading state (skeleton or text) and no layout jump
- ST-02 Every async view has an error state with a retry; the page does not crash
- ST-03 Every list has an empty state that says what to do next
- ST-04 Success and error messages use `role="status"` / `role="alert"` and are not colour-only

## Accessibility (A)
- A-01 ◆ axe scan, WCAG 2.2 A and AA tags, on every route: no serious or critical violations; moderate ones listed
- A-02 Keyboard only: every journey completes with Tab, Shift+Tab, Enter, Space and Escape; no keyboard trap
- A-03 Focus is always visible and meets 3:1 contrast; focus order matches reading order
- A-04 Every form control has a visible label; errors are announced and linked with `aria-describedby`
- A-05 Colour contrast meets 4.5:1 for text and 3:1 for large text and controls (check the tokens, then spot-check rendered pages)
- A-06 Headings follow the outline (one `h1`, no skipped levels); landmarks present (`header`, `nav`, `main`, `footer`); `lang` set
- A-07 Dialogs and menus trap and restore focus; Escape closes them
- A-08 Reduced motion respected; nothing depends on animation or hover alone
- A-09 Screen-reader spot check (VoiceOver) of the home page, one form and the main navigation: names, roles, errors, status messages
- A-10 Text resizes to 200% without loss; page works at 320 px width

## Regression (G)
- G-01 Full suite passes after every fix batch
- G-02 Each fixed bug of medium or higher severity has a regression test named with its bug id
- G-03 Areas next to each fix re-checked by hand and recorded
