"use client";

import { ContentAnchor } from "@/components/content-anchor";
import { RentaraDemo } from "@/components/demos/rentara-demo";
import { TechGadgetDemo } from "@/components/demos/techgadget-demo";
import { WassistDemo } from "@/components/demos/wassist-demo";
import { ArrowIcon, CloseIcon, ExternalLinkIcon } from "@/components/icons";
import {
  findProjectsBySkill,
  labels,
  work,
  type Project,
  type ProjectSlug,
} from "@/content/site";

type WorkProps = {
  activeSkill: string | null;
  onClearSkill: () => void;
  onInspectProject: (project: Project) => void;
};

function renderProjectDemo(slug: ProjectSlug) {
  switch (slug) {
    case "wassist":
      return <WassistDemo />;
    case "techgadget":
      return <TechGadgetDemo />;
    case "rentara":
      return <RentaraDemo />;
  }
}

export function Work({
  activeSkill,
  onClearSkill,
  onInspectProject,
}: WorkProps) {
  if (work.projects.length === 0) {
    return null;
  }

  const featured = work.projects.find((p) => p.slug === "wassist") ?? work.projects[0];
  const secondary = work.projects.filter((p) => p.slug !== featured.slug);
  const matchingSlugs = activeSkill
    ? new Set(findProjectsBySkill(activeSkill).map((p) => p.slug))
    : null;

  const isDimmed = (slug: ProjectSlug) =>
    matchingSlugs !== null && !matchingSlugs.has(slug);

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="studio-canvas relative z-10 -mt-6 scroll-mt-16 rounded-t-[28px] border-t border-ink/8 pt-16 pb-24 lg:pt-24 lg:pb-28"
    >
      <div className="shell">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2
            id="work-title"
            className="font-display text-h2 font-bold tracking-h2 text-ink lg:col-span-5"
          >
            {work.heading}
          </h2>
          <p className="max-w-copy text-body-lg text-muted lg:col-span-6 lg:col-start-7">
            {work.intro}
          </p>
        </div>

        {activeSkill ? (
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="text-ui text-muted">
              {labels.filteredBy}{" "}
              <strong className="font-mono text-ink">{activeSkill}</strong>
            </span>
            <button
              type="button"
              onClick={onClearSkill}
              className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border border-ink/15 bg-paper-lifted px-3 py-1 text-meta font-medium text-ink transition-colors hover:border-ink/40"
            >
              <span>{labels.clearFilter}</span>
              <CloseIcon className="size-3.5" />
            </button>
          </div>
        ) : null}

        <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-12">
          <article
            className={`rounded-2xl border border-ink/10 bg-paper-lifted p-6 transition-opacity duration-300 sm:p-8 lg:col-span-12 ${
              isDimmed(featured.slug) ? "opacity-45" : "opacity-100"
            }`}
          >
            <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <h3 className="font-display text-h3 font-bold tracking-h3 text-ink">
                    {featured.title}
                  </h3>
                  <p className="mt-1.5 text-ui text-muted">
                    {featured.tagline}
                  </p>
                  <p className="mt-4 text-body text-ink/85">
                    {featured.summary}
                  </p>

                  <p className="mt-5 text-ui leading-relaxed text-muted">
                    {featured.outcome}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {featured.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-ink/10 bg-paper px-2.5 py-0.5 font-mono text-meta text-ink/85"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onInspectProject(featured)}
                    className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-ui font-medium text-cream transition-colors hover:bg-dusk"
                  >
                    <span>{labels.inspectArchitecture}</span>
                    <ArrowIcon className="size-4" />
                  </button>

                  <ContentAnchor
                    link={{
                      label: labels.repository,
                      href: featured.repositoryUrl,
                      external: true,
                    }}
                    className="text-link text-ink"
                  >
                    <span>{labels.repository}</span>
                    <ExternalLinkIcon className="size-3.5" />
                  </ContentAnchor>
                </div>
              </div>

              <div className="lg:col-span-7">
                {renderProjectDemo(featured.slug)}
                <p className="mt-2.5 font-mono text-meta text-muted">
                  {featured.demoCaption}
                </p>
              </div>
            </div>
          </article>

          {secondary.map((project) => {
            const isDusk = project.slug === "techgadget";
            return (
              <article
                key={project.slug}
                className={`flex flex-col justify-between rounded-2xl p-6 transition-opacity duration-300 sm:p-8 lg:col-span-6 ${
                  isDusk
                    ? "bg-dusk text-cream"
                    : "border border-olive/20 bg-olive-tint text-ink"
                } ${isDimmed(project.slug) ? "opacity-45" : "opacity-100"}`}
              >
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-h3 font-bold tracking-h3">
                      {project.title}
                    </h3>
                    <span
                      className={`text-meta ${
                        isDusk ? "text-dusk-muted" : "text-muted"
                      }`}
                    >
                      {project.tagline}
                    </span>
                  </div>

                  <p
                    className={`mt-3 text-body ${
                      isDusk ? "text-cream/85" : "text-ink/85"
                    }`}
                  >
                    {project.summary}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className={`rounded-full px-2.5 py-0.5 font-mono text-meta ${
                          isDusk
                            ? "border border-cream/15 bg-dusk-elevated text-cream/90"
                            : "border border-olive/20 bg-paper-lifted text-ink/85"
                        }`}
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6">{renderProjectDemo(project.slug)}</div>
                  <p
                    className={`mt-2.5 font-mono text-meta ${
                      isDusk ? "text-dusk-muted" : "text-muted"
                    }`}
                  >
                    {project.demoCaption}
                  </p>
                </div>

                <div
                  className={`mt-6 flex flex-wrap items-center gap-4 border-t pt-5 ${
                    isDusk ? "border-cream/15" : "border-ink/10"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onInspectProject(project)}
                    className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-ui font-medium transition-colors ${
                      isDusk
                        ? "bg-cream text-ink hover:bg-paper-lifted"
                        : "bg-ink text-cream hover:bg-dusk"
                    }`}
                  >
                    <span>{labels.inspectArchitecture}</span>
                    <ArrowIcon className="size-4" />
                  </button>

                  <ContentAnchor
                    link={{
                      label: labels.repository,
                      href: project.repositoryUrl,
                      external: true,
                    }}
                    className={`text-link ${
                      isDusk ? "on-dusk-link text-cream" : "text-ink"
                    }`}
                  >
                    <span>{labels.repository}</span>
                    <ExternalLinkIcon className="size-3.5" />
                  </ContentAnchor>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
