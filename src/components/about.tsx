import type { ReactNode } from "react";
import { ContentAnchor } from "@/components/content-anchor";
import { ArrowIcon } from "@/components/icons";
import { about, labels } from "@/content/site";

type ToolkitIndexColumnProps = {
  label: string;
  first?: boolean;
  last?: boolean;
  children: ReactNode;
};

function ToolkitIndexColumn({
  label,
  first = false,
  last = false,
  children,
}: ToolkitIndexColumnProps) {
  return (
    <div
      className={`border-t border-ink/10 py-6 lg:border-t-0 lg:py-16 ${
        first ? "border-t-0 max-lg:pt-0 lg:pl-0" : "lg:pl-8"
      } ${last ? "max-lg:pb-0 lg:pr-0" : "lg:pr-8"}`}
    >
      <dt className="text-label font-medium uppercase tracking-label text-muted">
        {label}
      </dt>
      <dd className="mt-3">{children}</dd>
    </div>
  );
}

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="scroll-mt-6 border-t border-ink/10 pt-24 lg:pt-32"
    >
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
          <h2
            id="about-title"
            className="text-balance font-display text-h2 font-bold tracking-h2 lg:col-span-6"
          >
            {about.heading}
          </h2>

          <div className="lg:col-span-5 lg:col-start-8">
            <p className="max-w-copy text-body-lg text-ink/80">{about.bio}</p>
            <ContentAnchor
              link={about.action}
              className="text-link mt-8 text-ink"
            >
              <span>{about.action.label}</span>
              <ArrowIcon className="size-3.5" />
            </ContentAnchor>
          </div>
        </div>
      </div>

      <div className="mt-16 border-y border-ink/10 bg-rail lg:mt-24">
        <div className="shell py-12 lg:py-0">
          <h3 id="toolkit-index-title" className="sr-only">
            {labels.toolkitIndex}
          </h3>
          <dl
            aria-labelledby="toolkit-index-title"
            className="grid lg:grid-cols-4 lg:divide-x lg:divide-ink/10"
          >
            {about.toolkits.map((group, index) => (
              <ToolkitIndexColumn
                key={group.label}
                label={group.label}
                first={index === 0}
              >
                <span className="text-ui text-ink/80">
                  {group.items.join(" · ")}
                </span>
              </ToolkitIndexColumn>
            ))}
            <ToolkitIndexColumn label={labels.now} last>
              <span className="block text-ui font-medium text-ink">
                {about.now.organisation}
              </span>
              <span className="mt-0.5 block text-ui text-muted">
                {about.now.role}
              </span>
              <span className="mt-1 block text-meta text-muted">
                {about.now.period}
              </span>
            </ToolkitIndexColumn>
          </dl>
        </div>
      </div>
    </section>
  );
}
