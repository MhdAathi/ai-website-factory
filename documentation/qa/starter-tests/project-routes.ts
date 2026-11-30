// Per-project settings for the starter specs. Edit this one file after copying the specs to tests/e2e/.
// Paths only, relative to the base URL. Keep it in step with docs/plan/sitemap.md.

/** Public pages that must load, carry security headers and have no console errors. */
export const routes: string[] = ["/", "/services", "/about", "/contact", "/privacy"];

/** Pages that need a signed-in user. Unauthenticated requests must not get their content. Leave empty for a site with no accounts. */
export const protectedRoutes: string[] = [];

/** API endpoints that require authentication: GET without cookies must answer 401 (or 403). */
export const authApiRoutes: string[] = [];

/** Routes that redirect to a `next`-style parameter. Each entry is the path plus the parameter, ending with "=". */
export const redirectParamRoutes: string[] = [];

/** Responses that are expected to be 4xx or 5xx while loading a page (rare). */
export const allowedFailedRequests: string[] = [];
