// Pages that need a signed-in user. Default deny: anything under these prefixes is protected.
// This list drives the proxy's optimistic redirect only; each page still checks on the server.
export const protectedPrefixes = ["/dashboard", "/notes", "/admin", "/update-password"] as const;

export function isProtectedPath(pathname: string): boolean {
  return protectedPrefixes.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}

// Only same-site paths are allowed after sign-in or email confirmation. Blocks open redirects
// such as "//evil.example" or "https://evil.example".
export function safeNextPath(value: string | null | undefined, fallback = "/dashboard"): string {
  // Browsers strip tabs and newlines inside URLs, so "/\t/evil.com" would become "//evil.com".
  // Reject control characters, then parse and require the same origin.
  if (!value || !value.startsWith("/") || /[\u0000-\u001f\\]/.test(value)) return fallback;
  const base = "http://same-site.invalid";
  const parsed = new URL(value, base);
  return parsed.origin === base ? parsed.pathname + parsed.search : fallback;
}
