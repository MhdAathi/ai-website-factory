import type { Metadata } from "next";
import { Alert } from "@/components/ui/alert";
import { Container } from "@/components/ui/container";
import { isSupabaseConfigured } from "@/lib/env";

export const metadata: Metadata = { title: "Setup" };

// Remove this page before launch. It exists so a fresh clone explains itself.
export default function SetupPage() {
  const configured = isSupabaseConfigured();
  return (
    <main id="main">
      <Container size="prose" className="py-16">
        <h1 className="font-serif text-display font-semibold text-brand">Setup</h1>
        <div className="mt-8">
          {configured ? (
            <Alert tone="success">Supabase environment variables are set.</Alert>
          ) : (
            <Alert tone="info">Supabase is not configured. The app runs, but sign-in and the database pages are switched off.</Alert>
          )}
        </div>
        <ol className="mt-8 list-decimal space-y-3 pl-6">
          <li>Create a Supabase project (use a separate project for development and production).</li>
          <li>Copy <code>.env.example</code> to <code>.env.local</code> and set the project URL and publishable key.</li>
          <li>Run the SQL in <code>supabase/migrations/</code> on a local or disposable project first, then check the verification queries in the file.</li>
          <li>Set the Auth site URL and redirect URLs, and update the email templates as described in the README.</li>
          <li>Restart the dev server, then sign up.</li>
        </ol>
        <p className="mt-8 text-ink-muted">Not using Supabase? Follow &quot;Remove Supabase&quot; in the README.</p>
      </Container>
    </main>
  );
}
