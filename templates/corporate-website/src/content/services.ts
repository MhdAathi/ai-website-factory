// SAMPLE content: shows the design with realistic copy. Replace with the client's real services,
// proof and process (from docs/plan/requirements.md) before launch.
export const services = [
  { slug: "strategy", title: "Strategy and research", summary: "Positioning, customer interviews and a roadmap tied to revenue, so the build starts with leverage and not guesses.", outcome: "A decision-ready plan in 3 weeks" },
  { slug: "design", title: "Brand and product design", summary: "Identity, design systems and interfaces with a point of view, specified for accessibility from the first frame.", outcome: "Launch-ready design system" },
  { slug: "engineering", title: "Web engineering", summary: "Fast, secure Next.js sites and applications with typed code, tests and clean handover.", outcome: "Core Web Vitals in the green" },
  { slug: "growth", title: "Growth and analytics", summary: "Measurement you can trust, search foundations and experiments that compound after launch.", outcome: "Pipeline you can attribute" },
  { slug: "partnership", title: "Ongoing partnership", summary: "A senior team on retainer for releases, audits and the next idea, without the agency overhead.", outcome: "Ship every two weeks" },
] as const;

export const proofPoints = [
  { value: "12", suffix: "yrs", label: "building for B2B teams" },
  { value: "140", suffix: "+", label: "products and sites launched" },
  { value: "94", suffix: "%", label: "of clients return" },
  { value: "3.2", suffix: "x", label: "average pipeline growth" },
] as const;

export const steps = [
  { title: "Discover", text: "Two weeks of interviews, audits and workshops. You get the problem, the audience and the plan in writing." },
  { title: "Design", text: "Direction, system and key screens, reviewed with you weekly. Nothing is built until you approve the design." },
  { title: "Build", text: "Fast, accessible, secure code in small releases you can see on a preview link every few days." },
  { title: "Grow", text: "Launch, measure, improve. We stay on to ship the next release and protect the results." },
] as const;

export const clients = ["Northfield Labs", "Halcyon Freight", "Orbital Health", "Brightwell Capital", "Kestrel Energy", "Lumen Logistics", "Quorum Legal", "Vantage Cloud"] as const;

export const work = [
  { slug: "halcyon", client: "Halcyon Freight", title: "A booking platform that cut quote time from 2 days to 4 minutes", tags: ["Product design", "Web app"], metric: "-92%", metricLabel: "quote time" },
  { slug: "orbital", client: "Orbital Health", title: "A trusted new brand and site for a regulated health-tech launch", tags: ["Brand", "Website"], metric: "+68%", metricLabel: "demo requests" },
  { slug: "kestrel", client: "Kestrel Energy", title: "A customer portal rebuilt for speed, clarity and WCAG AA", tags: ["Engineering", "Accessibility"], metric: "1.1s", metricLabel: "largest paint" },
] as const;

export const testimonial = {
  quote: "They found the one thing holding our growth back, fixed it, and handed us a site our team is proud to send to customers.",
  name: "Priya Raman", // SAMPLE
  role: "COO, Halcyon Freight", // SAMPLE
} as const;
