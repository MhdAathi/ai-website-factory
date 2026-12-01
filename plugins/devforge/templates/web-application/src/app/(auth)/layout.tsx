import Link from "next/link";
import { Container } from "@/components/ui/container";
import { appConfig } from "@/lib/app-config";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main id="main" className="py-12">
      <Container size="prose">
        <Link href="/" className="font-serif text-xl font-semibold text-brand">{appConfig.name}</Link>
        <div className="mt-8 rounded-panel border border-line bg-surface p-6 shadow-raised sm:p-8">{children}</div>
      </Container>
    </main>
  );
}
