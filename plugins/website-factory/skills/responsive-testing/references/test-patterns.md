# Playwright test patterns

Patterns follow Playwright's official best practices: test what users see, isolate tests, use locators and web-first assertions.

## Locators (in order of preference)
`getByRole('button', { name: 'Book now' })` → `getByLabel('Email')` → `getByText(...)` → `getByTestId(...)`. Avoid CSS and XPath. They break when markup changes, and they hide missing accessible names.

## Journey test
```ts
import { test, expect } from '@playwright/test'

test('visitor can request a quote', async ({ page }) => {
  await page.goto('/contact')
  await page.getByLabel('Name').fill('Test User')
  await page.getByLabel('Email').fill('test@example.com')
  await page.getByLabel('Message').fill('Quote for a 3-tier cake')
  await page.getByRole('button', { name: 'Send' }).click()
  await expect(page.getByRole('status')).toContainText('Thanks')
})
```

## Form validation
```ts
test('shows field errors and focuses the first one', async ({ page }) => {
  await page.goto('/contact')
  await page.getByRole('button', { name: 'Send' }).click()
  await expect(page.getByLabel('Name')).toBeFocused()
  await expect(page.getByText('Enter your name')).toBeVisible()
})

test('handles a server error without losing input', async ({ page }) => {
  await page.route('**/api/contact', r => r.fulfill({ status: 500 }))
  // fill, submit, then assert the error message and that the fields still hold their values
})
```
A Server Action posts to the page URL, not `/api/...`. Mock the request to that URL, or test the error state through a test-only environment flag.

## Responsive sweep
```ts
const widths = [375, 768, 1280, 1536]
for (const width of widths) {
  test(`home has no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    expect(overflow).toBeLessThanOrEqual(0)
    await expect(page.getByRole('navigation').first()).toBeVisible()
  })
}
```
Run the sweep in the Chromium project only. Device projects cover real mobile behaviour (touch, `isMobile`).

## Accessibility scan
```ts
import AxeBuilder from '@axe-core/playwright'

test('home has no serious accessibility violations', async ({ page }) => {
  await page.goto('/')
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze()
  const blocking = violations.filter(v => ['serious', 'critical'].includes(v.impact ?? ''))
  expect(blocking, JSON.stringify(blocking.map(v => v.id))).toEqual([])
})
```

## Manual accessibility checklist (record results in report.md)
- Keyboard only: complete each journey with Tab, Shift+Tab, Enter, Space and Escape.
- Focus is always visible. Dialogs trap focus and return it on close.
- At 200% zoom and 320px width, content reflows without loss.
- With reduced motion on, nothing important depends on animation.
- A screen reader (VoiceOver) announces key controls, errors and status messages.

## Signed-in tests
Sign in once in a setup project and save `storageState` to a git-ignored file. Use dedicated test accounts on local or preview only.

## Bug entry format
`BUG-07 · severity: high · owner: frontend-developer` — Steps · Expected · Actual · Project/device · Screenshot or trace path.

## Slow network, CPU and offline (Chromium only)
```ts
test("home works on slow 4G and a slow CPU", async ({ page, context }) => {
  const cdp = await context.newCDPSession(page);
  await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: 200_000, uploadThroughput: 90_000 });
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});
test("a failed request shows a retry and keeps input", async ({ page }) => {
  await page.route("**/api/**", (r) => r.abort());
  // fill the form, submit, then expect an alert, a retry control and the typed values still in place
});
```
