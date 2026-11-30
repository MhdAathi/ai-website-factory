import { expect, test } from "@playwright/test";
import { allowedFailedRequests, routes } from "./project-routes";

// Covers B-01 to B-05. Needs a browser (Playwright projects from the responsive-testing skill's config).

for (const path of routes) {
  test(`B-01 B-02 B-05 ${path} loads cleanly with no console errors or failed requests`, async ({ page }) => {
    const errors: string[] = [];
    const failed: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("response", (response) => {
      if (response.status() >= 400 && !allowedFailedRequests.some((allowed) => response.url().includes(allowed))) {
        failed.push(`${response.status()} ${response.url()}`);
      }
    });

    const response = await page.goto(path);
    expect(response?.status(), "page status").toBeLessThan(400);
    await page.waitForLoadState("networkidle");

    await expect(page.getByRole("heading", { level: 1 }), "exactly one h1").toHaveCount(1);
    expect(errors, "console errors").toEqual([]);
    expect(failed, "failed requests").toEqual([]);
  });

  test(`B-03 links on ${path} are not broken`, async ({ page }) => {
    await page.goto(path);
    const links = await page.locator("a[href]").evaluateAll((anchors) =>
      anchors.map((a) => ({
        href: (a as HTMLAnchorElement).href,
        external: (a as HTMLAnchorElement).origin !== window.location.origin,
        newTab: (a as HTMLAnchorElement).target === "_blank",
        rel: (a as HTMLAnchorElement).rel,
      })),
    );
    const checked = new Set<string>();
    for (const link of links) {
      if (link.href.startsWith("mailto:") || link.href.startsWith("tel:")) continue;
      if (link.newTab) expect(link.rel, `${link.href} opens a new tab`).toContain("noopener");
      if (link.external || checked.has(link.href)) continue; // external sites are checked by hand, not in CI
      checked.add(link.href);
      const response = await page.request.get(link.href);
      expect(response.status(), link.href).toBeLessThan(400);
    }
  });

  test(`B-04 images on ${path} load and have alt text`, async ({ page }) => {
    await page.goto(path);
    await page.waitForLoadState("networkidle");
    const images = await page.locator("img").evaluateAll((nodes) =>
      nodes.map((n) => {
        const img = n as HTMLImageElement;
        return { src: img.currentSrc || img.src, loaded: img.complete && img.naturalWidth > 0, hasAlt: img.hasAttribute("alt") };
      }),
    );
    for (const image of images) {
      expect(image.loaded, `${image.src} failed to load`).toBe(true);
      expect(image.hasAlt, `${image.src} has no alt attribute`).toBe(true);
    }
  });
}
