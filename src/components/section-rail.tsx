import { ArrowIcon, RailIcon } from "@/components/icons";
import { accessibility, hasWork, labels, rail } from "@/content/site";

export function SectionRail() {
  const items = rail.items.filter(
    (item) => item.href !== "#work" || hasWork,
  );
  const hasQuote = Boolean(rail.quote);
  const total = items.length + (hasQuote ? 1 : 0);
  const gridClass =
    total === 4
      ? "lg:grid-cols-4"
      : total === 3
        ? "lg:grid-cols-3"
        : "lg:grid-cols-2";
  const railClass = items.length === 3 ? "lg:col-span-3" : "lg:col-span-2";
  const listClass = items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2";

  return (
    <div className="relative z-20 -mt-4 rounded-t-3xl border-t border-ink/10 bg-rail">
      <div className="shell py-8 lg:py-9">
        <div className={`grid gap-8 ${gridClass} lg:gap-0`}>
          <div className={railClass}>
            <ul
              aria-label={accessibility.sectionIndexLabel}
              className={`grid gap-8 ${listClass} lg:gap-0`}
            >
              {items.map((item, index) => (
                <li
                  key={item.href}
                  className={
                    index === 0
                      ? "lg:pr-8"
                      : "lg:border-l lg:border-ink/10 lg:px-8"
                  }
                >
                  <a
                    href={item.href}
                    className="group flex h-full items-start gap-4"
                  >
                    <RailIcon
                      icon={item.icon}
                      className="mt-0.5 size-6 shrink-0 text-ochre"
                    />
                    <span className="flex h-full flex-1 flex-col">
                      <span className="block text-meta font-medium uppercase tracking-label text-muted transition-colors group-hover:text-ink">
                        {item.label}
                      </span>
                      <span className="mt-2 block min-h-12 text-ui leading-relaxed text-ink/80">
                        {item.description}
                      </span>
                      <span className="mt-3 inline-flex items-center gap-2 text-meta font-medium text-ink">
                        {labels.explore}
                        <ArrowIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {rail.quote ? (
            <blockquote className="border-t border-ink/10 pt-8 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <span
                aria-hidden="true"
                className="block font-serif text-4xl leading-none text-ochre"
              >
                “
              </span>
              <p className="mt-2 font-serif text-quote italic text-ink/80">
                {rail.quote.text}
              </p>
            </blockquote>
          ) : null}
        </div>
      </div>
    </div>
  );
}
