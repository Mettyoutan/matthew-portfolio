import { about, labels } from "@/content/site";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="scroll-mt-6 border-t border-ink/10 py-24 lg:py-32"
    >
      <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <h2
            id="about-title"
            className="font-display text-h2 font-bold tracking-h2"
          >
            {about.heading}
          </h2>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <div className="space-y-5 text-body-lg text-ink/80">
            {about.bio.map((paragraph) => (
              <p key={paragraph} className="max-w-copy">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-12">
            <h3 className="text-label font-medium uppercase tracking-label text-muted">
              {labels.toolkit}
            </h3>
            <dl className="mt-5 grid gap-6 sm:grid-cols-3">
              {about.toolkits.map((group) => (
                <div key={group.label}>
                  <dt className="text-ui font-medium text-ink">
                    {group.label}
                  </dt>
                  <dd className="mt-2 text-ui leading-relaxed text-muted">
                    {group.items.join(", ")}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-12">
            <h3 className="text-label font-medium uppercase tracking-label text-muted">
              {labels.background}
            </h3>
            <ul className="mt-5 border-t border-ink/10">
              {about.background.map((item) => (
                <li
                  key={`${item.organisation}-${item.role}`}
                  className="grid gap-1 border-b border-ink/10 py-4 sm:grid-cols-3 sm:gap-6"
                >
                  <span className="text-meta text-muted">{item.period}</span>
                  <span className="sm:col-span-2">
                    <span className="block text-ui font-medium text-ink">
                      {item.organisation}
                    </span>
                    <span className="mt-0.5 block text-ui text-muted">
                      {item.role}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
