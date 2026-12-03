"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { buttonClasses } from "@/components/ui/button";
import type { NavItem } from "@/lib/site";

// Small client island: needs the current path and the open state of the mobile menu.
export function SiteNav({ items }: { items: readonly NavItem[] }) {
  const pathname = usePathname();
  // The menu is open only for the path it was opened on, so navigating closes it without an effect.
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  const isOpen = openedAt === pathname;
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpenedAt(null);
      toggleRef.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const linkClass = (href: string) =>
    `inline-flex min-h-11 items-center px-2 font-medium underline-offset-8 hover:text-accent hover:underline ${
      pathname === href ? "text-accent underline decoration-2" : ""
    }`;

  return (
    <nav aria-label="Main">
      <ul className="hidden items-center gap-4 md:flex">
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className={linkClass(item.href)} aria-current={pathname === item.href ? "page" : undefined}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>

      <button
        ref={toggleRef}
        type="button"
        className="inline-flex min-h-11 items-center rounded-control border border-brand-line px-4 font-semibold active:scale-[0.97] md:hidden"
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        onClick={() => setOpenedAt(isOpen ? null : pathname)}
      >
        {isOpen ? "Close" : "Menu"}
      </button>

      {isOpen && (
        <ul id="mobile-menu" className="absolute inset-x-0 top-full flex origin-top animate-menu flex-col gap-1 border-t border-brand-line bg-brand px-4 py-4 shadow-raised md:hidden">
          {items.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className={`${linkClass(item.href)} w-full`} aria-current={pathname === item.href ? "page" : undefined}>
                {item.label}
              </Link>
            </li>
          ))}
          <li className="pt-2">
            <Link href="/contact" className={buttonClasses("accent", "w-full")}>
              Get in touch
            </Link>
          </li>
        </ul>
      )}
    </nav>
  );
}
