import { expect, test } from "@playwright/test";
import { authApiRoutes, routes } from "./project-routes";

// Covers SEC-H1 to SEC-H4. Request-only: needs no browser.
// Run against a production build (`npm run build && npm start`): development mode relaxes the CSP.

for (const path of routes) {
  test(`SEC-H1 security headers on ${path}`, async ({ request, baseURL }) => {
    const response = await request.get(path);
    expect(response.status(), "page should load").toBeLessThan(400);
    const headers = response.headers();

    const csp = headers["content-security-policy"];
    expect(csp, "Content-Security-Policy").toBeTruthy();
    expect(csp, "frame-ancestors").toMatch(/frame-ancestors\s+('none'|'self'|https?:)/);
    expect(csp, "object-src").toContain("object-src 'none'");
    expect(csp, "base-uri").toContain("base-uri 'self'");

    expect(headers["x-content-type-options"], "nosniff").toBe("nosniff");
    expect(headers["referrer-policy"], "Referrer-Policy").toBeTruthy();
    expect(headers["permissions-policy"], "Permissions-Policy").toBeTruthy();
    expect(headers["x-frame-options"] ?? csp, "framing is restricted").toBeTruthy();
    expect(headers["x-powered-by"], "SEC-H3 no X-Powered-By").toBeUndefined();

    if (baseURL?.startsWith("https://")) {
      expect(headers["strict-transport-security"], "HSTS over HTTPS").toBeTruthy();
    }
  });
}

for (const path of authApiRoutes) {
  test(`SEC-H4 ${path} is never cacheable`, async ({ request }) => {
    const response = await request.get(path);
    expect(response.headers()["cache-control"] ?? "", "Cache-Control").toMatch(/no-store|private/);
  });
}
