import Image from "next/image";
import { ContentAnchor } from "@/components/content-anchor";
import { ArrowIcon } from "@/components/icons";
import { labels, work } from "@/content/site";

export function Work() {
  if (work.projects.length === 0) {
    return null;
  }

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="relative z-10 scroll-mt-6 rounded-t-3xl bg-paper pt-20 pb-24 lg:pt-24 lg:pb-32"
    >
      <div className="shell">
        <div className="grid gap-6 lg:grid-cols-12">
          <h2
            id="work-title"
            className="text-balance font-display text-h2 font-bold tracking-h2 lg:col-span-5"
          >
            {work.heading}
          </h2>
          <p className="max-w-copy text-body-lg text-muted lg:col-span-6 lg:col-start-7">
            {work.intro}
          </p>
        </div>

        <div className="mt-14 lg:mt-20">
          {work.projects.map((project) => (
            <article
              key={project.slug}
              className="grid gap-8 border-t border-ink/10 py-10 lg:grid-cols-12 lg:gap-10 lg:py-14"
            >
              <div className="lg:col-span-7">
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-rail">
                  <Image
                    src={project.image.src}
                    alt={project.image.alt}
                    width={project.image.width}
                    height={project.image.height}
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    unoptimized
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-5">
                <h3 className="font-display text-h3 font-bold tracking-h3">
                  {project.title}
                </h3>
                <p className="mt-4 text-body text-ink/80">{project.summary}</p>

                <dl className="mt-6 space-y-5">
                  <div>
                    <dt className="text-label font-medium uppercase tracking-label text-muted">
                      {labels.problem}
                    </dt>
                    <dd className="mt-1.5 text-ui leading-relaxed text-ink/80">
                      {project.problem}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-label font-medium uppercase tracking-label text-muted">
                      {labels.outcome}
                    </dt>
                    <dd className="mt-1.5 text-ui leading-relaxed text-ink/80">
                      {project.outcome}
                    </dd>
                  </div>
                </dl>

                <p className="mt-6 text-meta leading-relaxed text-muted">
                  {project.stack.join(" · ")}
                </p>

                <div className="mt-4 flex flex-wrap gap-x-6">
                  <ContentAnchor
                    link={{
                      label: labels.repository,
                      href: project.repositoryUrl,
                      external: true,
                    }}
                    className="text-link text-ink"
                  >
                    <span>{labels.repository}</span>
                    <ArrowIcon className="size-3.5" />
                  </ContentAnchor>
                  {project.demoUrl ? (
                    <ContentAnchor
                      link={{
                        label: labels.liveDemo,
                        href: project.demoUrl,
                        external: true,
                      }}
                      className="text-link text-ink"
                    >
                      <span>{labels.liveDemo}</span>
                      <ArrowIcon className="size-3.5" />
                    </ContentAnchor>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
