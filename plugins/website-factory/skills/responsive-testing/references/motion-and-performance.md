# Motion, interaction and performance checks

Use on every route that animates, transitions state, scrolls smoothly, has a carousel, a chart, a canvas (3D, Rive, Lottie) or a library from `../../ui-ux-design/references/library-catalogue.md`. Record results in `docs/qa/report.md`. These checks find problems; Lighthouse scores and Core Web Vitals reports belong to `seo-optimization`.

## Reduced motion
Every animated route gets a spec that runs with reduced motion on. Nothing important may depend on animation, and nothing may keep moving.
```ts
test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });
  test("home is fully usable with motion reduced", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    const running = await page.evaluate(() =>
      document.getAnimations().filter((a) => a.playState === "running").length,
    );
    expect(running).toBe(0); // Motion and CSS animations show up here; GSAP and canvas do not, so check those by eye
  });
});
```

## Layout shift during animation
Entrance animations and late-loading widgets must not move content. Measure cumulative layout shift while the page settles and while you scroll.
```ts
test("no layout shift on load and scroll", async ({ page }) => {
  await page.goto("/");
  const cls = await page.evaluate(async () => {
    let total = 0;
    new PerformanceObserver((list) => {
      for (const e of list.getEntries() as any[]) if (!e.hadRecentInput) total += e.value;
    }).observe({ type: "layout-shift", buffered: true });
    window.scrollTo(0, document.body.scrollHeight);
    await new Promise((r) => setTimeout(r, 1500)); // measurement window, not a wait for UI
    return total;
  });
  expect(cls).toBeLessThan(0.1);
});
```
Layout-shift entries exist in Chromium only, so run this in the Chromium project.

## Responsiveness of interactions
Animation work must not block input. In Chromium, record long tasks while you use the busiest interaction (open the menu, swipe the carousel, start the 3D scene).
```ts
const long = await page.evaluate(async () => {
  const tasks: number[] = [];
  new PerformanceObserver((l) => l.getEntries().forEach((e) => tasks.push(e.duration)))
    .observe({ type: "longtask", buffered: true });
  await new Promise((r) => setTimeout(r, 2000));
  return tasks;
});
expect(Math.max(0, ...long)).toBeLessThan(200); // the INP target in coding-standards.md
```
Report anything over 50 ms. Over 200 ms is a bug for frontend-developer.

## Projects: desktop, tablet and mobile
Run every check below in the Chromium desktop project, the tablet project (`iPad (gen 7)`) and a mobile project (`Pixel 7`, and `iPhone 15` for WebKit). Touch devices need the touch variants: `page.tap`, swipe by `page.touchscreen`, and no hover-only behaviour. Check against the specs in `docs/design/` (micro-interaction specs, timings, principles chosen). Mobile runs are the ones that expose battery and frame-rate problems, so record any animation you cannot run there as "not run".

## Smoothness
Sample frame times while the animation runs (Chromium). Dropped frames show as gaps well above 16.7ms.
```ts
const worst = await page.evaluate(async () => {
  const gaps: number[] = []; let last = performance.now();
  await new Promise<void>((done) => {
    const end = last + 1500;
    const tick = (now: number) => { gaps.push(now - last); last = now; now < end ? requestAnimationFrame(tick) : done(); };
    requestAnimationFrame(tick);
  });
  return Math.max(...gaps);
});
// trigger the animation just before this evaluate, e.g. open the menu
expect(worst).toBeLessThan(50); // report anything over 33ms (a dropped frame at 30fps)
```
Headless frame timing is noisy: treat one failure as a prompt to re-run and look, not as proof. Also review by eye: easing is not linear, nothing jumps at the start or end, and no animation is longer than the spec (100–500ms for ordinary UI).

## Input response
Feedback must start within 100ms of the input (Doherty threshold) and the full response should finish within about 400ms or show progress.
```ts
const t0 = Date.now();
await button.click();
await expect(page.getByRole("status")).toBeVisible({ timeout: 400 }); // pressed, loading or success feedback
expect(Date.now() - t0).toBeLessThan(400);
```
Mock slow responses with `page.route` to see that the loading state appears and keeps layout stable.

## Interruptibility and keyboard
- Start an open or close animation and reverse it mid-way (click again, press `Escape`): the UI must end in the right state with nothing stuck, half-open or duplicated.
- Every dismissible element closes with `Escape`, and focus returns to the trigger.
- Nothing blocks input while animating: click, type or scroll during an entrance and confirm it responds.
- Everything that animates on hover also works by focus and by keyboard, and focus is visible during and after the animation.

## Unnecessary or distracting motion
Review each animated route against the spec and record a finding for any of these:
- motion that is not in the micro-interaction spec;
- animation on frequent controls (nav links, tabs, table rows, menu items);
- looping or autoplay motion with no pause control that runs for more than 5 seconds;
- text that moves while it is being read, or content that is hidden until an animation finishes;
- more than one competing animation in the same view, or entrances that repeat on every visit;
- motion that makes the user wait to act.
A finding here is a bug for ui-ux-designer (spec) or frontend-developer (build), with severity low unless it blocks reading or navigation.

## Carousels and sliders
- Arrow keys or visible buttons move between slides; every control has a name.
- Autoplay pauses on hover and focus, and has a visible pause control.
- Hidden slides are not reachable by Tab.
- Swipe works on the mobile projects and does not block vertical scroll.

## Smooth scroll (Lenis or similar)
- Anchor links, `Tab` and `Page Down` reach their targets and move focus.
- With reduced motion on, scrolling is native.
- Browser find (`Cmd+F`) still scrolls to the match.

## Canvas, 3D, Rive and Lottie
- A static fallback shows when the canvas fails. In Chromium, launch with `args: ["--disable-webgl"]` in a separate project and check the fallback.
- The canvas has a text alternative or is marked decorative.
- The animation stops when offscreen or when the tab is hidden.
- The route still meets the size budget agreed in `architecture.md`.

## Third-party requests
Some runtimes fetch code at run time (Rive and dotLottie load WASM from public CDNs by default). List every external request a route makes. Each one must be in the project's CSP and in `architecture.md`, or be self-hosted.
```ts
const external: string[] = [];
page.on("request", (r) => { if (!r.url().startsWith(baseURL!)) external.push(r.url()); });
await page.goto("/");
await page.waitForLoadState("networkidle");
expect(external).toEqual([]); // or the documented allow-list
```

## Accessibility of interactive states
Run axe after each state change, not only on first load: menu open, dialog open, toast visible, carousel moved, form errors shown.

## Unit tests (web apps, optional)
For logic, schemas and complex components, the project may add Vitest with React Testing Library (P2 in the catalogue). They complement these Playwright checks and never replace them. Propose them in the report and wait for approval before adding dev dependencies.
