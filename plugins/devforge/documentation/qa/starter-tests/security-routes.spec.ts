import { expect, test } from "@playwright/test";
import { authApiRoutes, protectedRoutes, redirectParamRoutes } from "./project-routes";

// Covers SEC-A1, SEC-P1, SEC-C2. Request-only: needs no browser. These requests carry no cookies.

const redirects = [301, 302, 303, 307, 308];

for (const path of protectedRoutes) {
  test(`SEC-A1 ${path} gives nothing to an unauthenticated visitor`, async ({ request }) => {
    const response = await request.get(path, { maxRedirects: 0 });
    expect([...redirects, 401, 403, 404], `status ${response.status()}`).toContain(response.status());
    if (redirects.includes(response.status())) {
      const location = new URL(response.headers()["location"] ?? "", response.url());
      expect(location.origin, "redirect stays on this site").toBe(new URL(response.url()).origin);
    }
  });
}

for (const path of authApiRoutes) {
  test(`SEC-A1 GET ${path} requires authentication`, async ({ request }) => {
    const response = await request.get(path);
    expect([401, 403]).toContain(response.status());
  });

  test(`SEC-P1 ${path} rejects methods it does not offer`, async ({ request }) => {
    for (const method of ["POST", "PUT", "PATCH", "DELETE"] as const) {
      const response = await request.fetch(path, { method, maxRedirects: 0 });
      expect([401, 403, 405], `${method} ${path} gave ${response.status()}`).toContain(response.status());
    }
  });
}

// Open redirects, including the control-character forms browsers silently normalise.
const payloads = [
  "//evil.example",
  "https://evil.example",
  "/\\evil.example",
  "/%09/evil.example",
  "/%0a/evil.example",
  "/%0d/evil.example",
  "javascript:alert(1)",
];

for (const route of redirectParamRoutes) {
  for (const payload of payloads) {
    test(`SEC-C2 ${route} does not redirect to ${JSON.stringify(payload)}`, async ({ request, baseURL }) => {
      const response = await request.get(`${route}${payload}`, { maxRedirects: 0 });
      const location = response.headers()["location"];
      if (!location) return; // no redirect, nothing can escape
      const target = new URL(location, baseURL);
      expect(target.origin, `redirected to ${location}`).toBe(new URL(baseURL ?? response.url()).origin);
    });
  }
}
