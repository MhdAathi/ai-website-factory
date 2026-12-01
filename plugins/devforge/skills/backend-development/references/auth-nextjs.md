# Supabase Auth with Next.js

Based on the Supabase SSR guides and the `supabase-js` auth docs (Apache-2.0 and MIT). `@supabase/ssr` is labelled beta upstream. Pin the installed version, and check its README when upgrading.

## Clients
- **Browser:** `createBrowserClient(url, publishableKey)` for Client Components only.
- **Server:** `createServerClient(url, publishableKey, { cookies: { getAll, setAll } })`, built per request from `cookies()` (async on Next.js 15+). Server Components can't write cookies, so `setAll` may be a no-op there. The interceptor handles refresh.
- **Admin:** a separate server-only module, using the secret key (legacy: service-role key). Mark it `import 'server-only'`. It bypasses RLS, so use it only for work that must, and never import it from shared code.
- **Environment names:** use the names the project already has. New projects use `NEXT_PUBLIC_SUPABASE_URL`, a `NEXT_PUBLIC_` publishable key, and a server-only secret key with no `NEXT_PUBLIC_` prefix.

## Session refresh (interceptor)
| Next.js | File | Export |
|---|---|---|
| 16+ | `proxy.ts` | `proxy` |
| ≤ 15 | `middleware.ts` | `middleware` |

The interceptor creates a server client, refreshes the token, and writes the refreshed cookies to the response. On 15 and earlier a `proxy.ts` is never called, so sessions silently stop refreshing. Exclude static assets with the `matcher`. Use the interceptor only for refresh and optimistic redirects; never treat it as the authorisation check.

## Authorising server code
```ts
'use server'
export async function cancelBooking(input: unknown) {
  const parsed = CancelSchema.safeParse(input)
  if (!parsed.success) return { ok: false, errors: parsed.error.flatten() }

  const supabase = await createClient()
  const { data, error } = await supabase.auth.getClaims()   // verified JWT
  if (error || !data?.claims) return { ok: false, errors: { auth: 'Sign in again' } }
  const userId = data.claims.sub

  const { error: dbError } = await supabase.from('bookings')
    .update({ status: 'cancelled' })
    .eq('id', parsed.data.id).eq('patient_id', userId)        // RLS also enforces this
  if (dbError) { console.error(dbError); return { ok: false, errors: { form: 'Could not cancel' } } }
  revalidatePath('/account/bookings')
  return { ok: true }
}
```
When to use `getClaims()`, `getUser()` and `getSession()` is set in `security-rules.md`. Supabase-specific detail: `getClaims()` verifies locally against cached public keys on projects with asymmetric signing keys (the default for new projects) and calls the Auth server otherwise. `getUser()` always makes a network call.

## Roles and route protection
- Each page or layout that needs a role checks it on the server and calls `redirect()` or `notFound()`. A client-side check is UX only.
- Role and ownership checks happen in the action as well as in RLS. Defence in depth, because either layer can have a bug.

## Auth settings to record in `architecture.md`
Auth providers, email confirmation, redirect URLs per environment, custom SMTP for production, MFA for staff or admin roles, and rate limits.
