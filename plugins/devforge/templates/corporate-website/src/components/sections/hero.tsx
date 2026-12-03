import { Icon } from "@/components/ui/icon";
import { HeroVisual } from "@/components/sections/hero-visual";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site";

// SAMPLE headline. `accent` words are set in the signal colour: one emphasis per headline.
const headline = [
  { text: "We" }, { text: "build" }, { text: "the" }, { text: "digital" }, { text: "products" },
  { text: "ambitious" }, { text: "B2B" }, { text: "teams" }, { text: "are" }, { text: "known", accent: true }, { text: "for." },
] as const;

// Full-bleed dark hero. The headline rises in word by word with CSS only (transform), so it needs no JavaScript.
export function Hero() {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-brand text-on-brand">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-50"
        style={{
          backgroundImage: "linear-gradient(var(--color-brand-line) 1px, transparent 1px), linear-gradient(90deg, var(--color-brand-line) 1px, transparent 1px)",
          backgroundSize: "4rem 4rem",
          maskImage: "radial-gradient(ellipse 70% 80% at 25% 15%, black, transparent 75%)",
        }}
      />
      <Container className="pb-16 pt-12 md:pb-24 md:pt-16">
        <p className="inline-flex items-center gap-2 rounded-full border border-brand-line px-4 py-1.5 text-sm text-brand-muted">
          <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
          Booking projects for next quarter
        </p>
        <h1 className="mt-8 max-w-7xl font-display text-mega font-semibold tracking-tight">
          {headline.map((word, index) => (
            <span key={`${word.text}-${index}`}>
              <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
                <span
                  className={`inline-block animate-rise ${"accent" in word ? "text-accent" : ""}`}
                  style={{ animationDelay: `${index * 60}ms` }}
                >
                  {word.text}
                </span>
              </span>{" "}
            </span>
          ))}
        </h1>

        <div className="mt-10 grid items-start gap-12 lg:grid-cols-[5fr_6fr]">
          <div>
            <p className="max-w-lg text-subheading text-brand-muted">{siteConfig.tagline}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <ButtonLink href="/contact" variant="accent">
                Start a project
                <Icon name="arrow-up-right" className="size-5 transition-transform duration-150 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
              </ButtonLink>
              <ButtonLink href="/services" variant="ghost">
                See our services
              </ButtonLink>
            </div>
          </div>
          <HeroVisual />
        </div>
      </Container>
    </section>
  );
}
