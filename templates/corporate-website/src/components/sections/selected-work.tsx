import { work } from "@/content/services";

// Rows are not links until the client has case-study pages to link to.
export function SelectedWork() {
  return (
    <div>
      <h2 className="font-display text-heading font-semibold tracking-tight text-brand">Selected work</h2>
      <ul className="mt-12 border-t border-ink">
        {work.map((project) => (
          <li key={project.slug} className="reveal grid items-center gap-6 border-b border-line py-10 md:grid-cols-[1fr_2fr_12rem] md:gap-12">
            <p className="font-display text-subheading font-semibold">{project.client}</p>
            <div>
              <h3 className="max-w-xl font-display text-subheading font-medium">{project.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li key={tag} className="rounded-full border border-line px-3 py-1 text-sm text-ink-muted">{tag}</li>
                ))}
              </ul>
            </div>
            <p className="md:text-right">
              <span className="block font-display text-display font-semibold tracking-tight text-brand">{project.metric}</span>
              <span className="text-ink-muted">{project.metricLabel}</span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
