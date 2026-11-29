"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect } from "react";
import { ContentAnchor } from "@/components/content-anchor";
import { CloseIcon, ExternalLinkIcon } from "@/components/icons";
import { accessibility, labels, type Project } from "@/content/site";

type ProjectDrawerProps = {
  project: Project | null;
  onClose: () => void;
};

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-project-title"
          className="fixed inset-0 z-50 flex justify-end"
        >
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-dusk/55 backdrop-blur-xs"
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            className="relative z-10 flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-ink/12 bg-paper-lifted p-6 text-ink sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-ink/10 pb-5">
              <div>
                <h3
                  id="drawer-project-title"
                  className="font-display text-h3 font-bold tracking-h3 text-ink"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-ui text-muted">{project.tagline}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={accessibility.closeDrawerLabel}
                className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-ink/15 bg-paper text-ink transition-colors hover:border-ink/40"
              >
                <CloseIcon className="size-5" />
              </button>
            </div>

            <div className="flex-1 space-y-6 py-6">
              <p className="text-body text-ink/85">{project.summary}</p>

              <dl className="space-y-5">
                <div>
                  <dt className="font-mono text-label uppercase tracking-label text-muted">
                    {labels.problem}
                  </dt>
                  <dd className="mt-1.5 text-body text-ink/85">
                    {project.problem}
                  </dd>
                </div>

                <div>
                  <dt className="font-mono text-label uppercase tracking-label text-muted">
                    {labels.outcome}
                  </dt>
                  <dd className="mt-1.5 text-body text-ink/85">
                    {project.outcome}
                  </dd>
                </div>
              </dl>

              <div className="border-t border-ink/10 pt-5">
                <h4 className="font-mono text-label uppercase tracking-label text-muted">
                  {labels.architectureNotes}
                </h4>
                <ul className="mt-3 space-y-3">
                  {project.architectureNotes.map((note) => (
                    <li
                      key={note}
                      className="flex items-start gap-3 text-ui leading-relaxed text-ink/85"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-ochre"
                      />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-ink/10 pt-5">
                <h4 className="font-mono text-label uppercase tracking-label text-muted">
                  {labels.stack}
                </h4>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-ink/12 bg-paper px-3 py-1 font-mono text-meta text-ink"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 border-t border-ink/10 pt-5">
              <ContentAnchor
                link={{
                  label: labels.repository,
                  href: project.repositoryUrl,
                  external: true,
                }}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-ui font-medium text-cream transition-colors hover:bg-dusk"
              >
                <span>{labels.repository}</span>
                <ExternalLinkIcon className="size-4" />
              </ContentAnchor>

              {project.demoUrl ? (
                <ContentAnchor
                  link={{
                    label: labels.liveDemo,
                    href: project.demoUrl,
                    external: true,
                  }}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/20 px-5 py-2.5 text-ui font-medium text-ink transition-colors hover:border-ink/45"
                >
                  <span>{labels.liveDemo}</span>
                  <ExternalLinkIcon className="size-4" />
                </ContentAnchor>
              ) : null}

              <button
                type="button"
                onClick={onClose}
                className="ml-auto inline-flex min-h-11 cursor-pointer items-center rounded-full px-4 text-ui text-muted transition-colors hover:text-ink"
              >
                {labels.close}
              </button>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
