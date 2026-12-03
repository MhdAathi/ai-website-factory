import { Icon } from "@/components/ui/icon";

// SAMPLE product visual: a pipeline chart built in CSS, so it is real UI and not a stock graphic.
// Bars grow with `scaleY` (transform) and the chips float. Replace the numbers per client.
const bars = [32, 41, 38, 52, 49, 61, 58, 72, 69, 84, 91, 100] as const;

export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-xl pb-8 lg:mx-0 lg:justify-self-end">
      <div className="rounded-panel border border-brand-line bg-brand-raised p-6 shadow-raised md:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-brand-muted">Qualified pipeline, last 12 months</p>
            <p className="mt-2 font-display text-display font-semibold tracking-tight">£4.8m</p>
          </div>
          <p className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-sm font-semibold text-on-accent">
            <Icon name="trending-up" className="size-4" />
            +38%
          </p>
        </div>
        <div role="img" aria-label="Bar chart: pipeline grows each month from 32 to 100 percent of target" className="mt-8 flex h-40 items-end gap-2">
          {bars.map((height, index) => (
            <div
              key={index}
              className={`w-full origin-bottom animate-grow rounded-t-control ${index === bars.length - 1 ? "bg-accent" : "bg-brand-line"}`}
              style={{ height: `${height}%`, animationDelay: `${600 + index * 50}ms` }}
            />
          ))}
        </div>
      </div>
      <p className="absolute -bottom-0 left-4 flex animate-float items-center gap-2 rounded-control bg-on-brand px-4 py-3 text-sm font-semibold text-brand shadow-raised md:-left-6">
        <Icon name="gauge" className="size-5 text-accent-ink" />
        Largest paint 1.1s
      </p>
      <p className="absolute left-1/2 -top-5 hidden animate-float items-center gap-2 rounded-control border border-brand-line bg-brand px-4 py-3 text-sm font-semibold shadow-raised [animation-delay:-3s] sm:flex ">
        <Icon name="shield-check" className="size-5 text-accent" />
        WCAG 2.2 AA
      </p>
    </div>
  );
}
