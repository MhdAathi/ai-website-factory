import { CountUp } from "@/components/motion/count-up";
import { Section } from "@/components/ui/section";
import { proofPoints } from "@/content/services";

export function StatsBand() {
  return (
    <Section tone="brand" className="bg-brand-strong">
      <dl className="grid gap-px overflow-hidden rounded-panel border border-brand-line bg-brand-line sm:grid-cols-2 lg:grid-cols-4">
        {proofPoints.map((point) => (
          <div key={point.label} className="bg-brand-strong p-8 md:p-10">
            <dd className="font-display text-display font-semibold tracking-tight text-accent">
              <CountUp value={Number(point.value)} decimals={point.value.includes(".") ? 1 : 0} />
              {point.suffix}
            </dd>
            <dt className="mt-3 text-brand-muted">{point.label}</dt>
          </div>
        ))}
      </dl>
    </Section>
  );
}
