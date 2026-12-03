import { Icon, type IconName } from "@/components/ui/icon";
import type { ReactNode } from "react";
import { BentoCard } from "@/components/ui/bento-card";
import { services } from "@/content/services";

// Bento layout: tiles of different sizes, one distinct (dark) tile. Visuals are small CSS or SVG
// illustrations keyed by service slug. Add a slug here when adding a service.
type Slug = (typeof services)[number]["slug"];

const icons: Record<Slug, IconName> = { strategy: "compass", design: "layers", engineering: "code", growth: "line-chart", partnership: "life-buoy" };
const spans: Record<Slug, string> = {
  strategy: "md:col-span-4",
  design: "md:col-span-2",
  engineering: "md:col-span-2",
  growth: "md:col-span-2",
  partnership: "md:col-span-2",
};

const visuals: Record<Slug, ReactNode> = {
  strategy: (
    <div aria-hidden="true" className="mt-8 space-y-3">
      {[["Discover", "w-1/4"], ["Design", "w-1/2 ml-[25%]"], ["Build", "w-2/5 ml-[50%]"], ["Grow", "w-1/3 ml-[66%]"]].map(([label, bar]) => (
        <div key={label} className="rounded-control bg-brand-raised">
          <div className={`min-w-fit rounded-control bg-accent px-3 py-1.5 text-sm font-semibold text-on-accent ${bar}`}>{label}</div>
        </div>
      ))}
    </div>
  ),
  design: (
    <div aria-hidden="true" className="mt-8 flex gap-2">
      {["bg-brand", "bg-accent", "bg-brand-muted", "bg-ink-muted", "bg-line"].map((swatch) => (
        <span key={swatch} className={`size-10 rounded-full border border-line ${swatch}`} />
      ))}
    </div>
  ),
  engineering: (
    <pre aria-hidden="true" className="mt-8 overflow-hidden rounded-control bg-brand p-4 font-mono text-sm leading-relaxed text-brand-muted">
      <span className="text-accent">export async function</span> getQuote() {"{"}
      {"\n  "}
      <span className="text-accent">return</span> validate(input)
      {"\n}"}
    </pre>
  ),
  growth: (
    <svg aria-hidden="true" viewBox="0 0 200 60" className="mt-8 h-16 w-full text-accent-ink">
      <polyline points="0,52 25,46 50,48 75,34 100,38 125,22 150,26 175,10 200,4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  partnership: (
    <ul aria-hidden="true" className="mt-8 flex gap-2">
      {["Sprint 1", "Sprint 2", "Sprint 3"].map((sprint, index) => (
        <li key={sprint} className={`rounded-full border px-3 py-1 text-sm ${index === 2 ? "border-ink bg-ink text-on-brand" : "border-line text-ink-muted"}`}>{sprint}</li>
      ))}
    </ul>
  ),
};

export function BentoServices() {
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="max-w-3xl font-display text-heading font-semibold tracking-tight text-brand">One senior team from first idea to the next release.</h2>
        <p className="max-w-sm text-ink-muted">Five practices that work as one, so nothing is lost between strategy, design and code.</p>
      </div>
      <div className="mt-14 grid gap-4 md:grid-cols-6">
        {services.map((service) => {
          const isDark = service.slug === "strategy";
          return (
            <BentoCard key={service.slug} tone={isDark ? "dark" : "light"} className={`reveal ${spans[service.slug]}`}>
              <div className="flex items-start justify-between">
                <span className={`inline-flex size-11 items-center justify-center rounded-control ${isDark ? "bg-accent text-on-accent" : "bg-paper text-ink"}`}>
                  <Icon name={icons[service.slug]} className="size-5" />
                </span>
                <Icon name="arrow-up-right" className="size-5 text-ink-muted transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
              <h3 className="mt-8 font-display text-subheading font-semibold">{service.title}</h3>
              <p className={`mt-2 max-w-md ${isDark ? "text-brand-muted" : "text-ink-muted"}`}>{service.summary}</p>
              {visuals[service.slug]}
              <p className={`mt-auto pt-8 text-sm font-semibold ${isDark ? "text-accent" : "text-accent-ink"}`}>{service.outcome}</p>
            </BentoCard>
          );
        })}
      </div>
    </div>
  );
}
