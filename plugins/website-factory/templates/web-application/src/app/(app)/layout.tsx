import type { Metadata } from "next";
import Link from "next/link";
import { signOut } from "@/app/(app)/actions";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { appConfig } from "@/lib/app-config";
import { getRole, requireUser } from "@/server/auth";

// Signed-in pages depend on the request's cookies, so they must never be prerendered.
export const dynamic = "force-dynamic";

// The signed-in area is never indexed.
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  // Checked here on the server for every page below, not only in the proxy.
  const user = await requireUser();
  const isAdmin = (await getRole(user.id)) === "admin";
  const navLink = "inline-flex min-h-11 items-center px-2 font-medium underline-offset-8 hover:underline";

  return (
    <>
      <header className="border-b border-line bg-surface">
        <Container className="flex min-h-16 flex-wrap items-center justify-between gap-4">
          <Link href="/dashboard" className="font-serif text-xl font-semibold text-brand">{appConfig.name}</Link>
          <nav aria-label="Main" className="flex flex-wrap items-center gap-2">
            <Link href="/dashboard" className={navLink}>Dashboard</Link>
            <Link href="/notes" className={navLink}>Notes</Link>
            {isAdmin && <Link href="/admin" className={navLink}>Admin</Link>}
            <form action={signOut}><Button type="submit" variant="secondary">Sign out</Button></form>
          </nav>
        </Container>
      </header>
      <main id="main" className="py-10">
        <Container>{children}</Container>
      </main>
    </>
  );
}
