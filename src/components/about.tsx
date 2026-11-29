"use client";

import { useEffect, useState, type ReactNode } from "react";
import { ContentAnchor } from "@/components/content-anchor";
import { ArrowIcon, ClockIcon } from "@/components/icons";
import {
  about,
  findProjectsBySkill,
  labels,
  type Project,
} from "@/content/site";

type AboutProps = {
  activeSkill: string | null;
  onSelectSkill: (skill: string) => void;
  onInspectProject: (project: Project) => void;
};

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
      className={`border-t border-ink/10 py-6 lg:border-t-0 lg:py-14 ${
        first ? "border-t-0 max-lg:pt-0 lg:pl-0" : "lg:pl-8"
      } ${last ? "max-lg:pb-0 lg:pr-0" : "lg:pr-8"}`}
    >
      <dt className="font-mono text-label font-medium uppercase tracking-label text-muted">
        {label}
      </dt>
      <dd className="mt-3.5">{children}</dd>
    </div>
  );
}

export function About({
  activeSkill,
  onSelectSkill,
  onInspectProject,
}: AboutProps) {
  const [jakartaTime, setJakartaTime] = useState<string | null>(null);
  const [isDaylight, setIsDaylight] = useState(true);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const formatted = new Intl.DateTimeFormat("en-GB", {
        timeZone: about.clock.timeZone,
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(now);
      const hour = Number(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: about.clock.timeZone,
          hour: "numeric",
          hour12: false,
        }).format(now),
      );
      setJakartaTime(formatted);
      setIsDaylight(hour >= 6 && hour < 18);
    };

    updateClock();
    const id = window.setInterval(updateClock, 30_000);
    return () => window.clearInterval(id);
  }, []);

  const matchedProjects = activeSkill ? findProjectsBySkill(activeSkill) : [];

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="scroll-mt-16 border-t border-ink/10 bg-paper pt-20 lg:pt-28"
    >
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <h2
              id="about-title"
              className="font-display text-h2 font-bold tracking-h2 text-ink"
            >
              {about.heading}
            </h2>

            <div className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-ink/12 bg-paper-lifted px-4 py-2 font-mono text-meta text-ink">
              <span
                aria-hidden="true"
                className={`size-2 rounded-full ${
                  isDaylight ? "bg-ochre" : "bg-sky"
                }`}
              />
              <ClockIcon className="size-3.5 text-muted" />
              <span>{about.clock.cityLabel}</span>
              <span aria-hidden="true" className="text-muted">
                ·
              </span>
              <span className="font-bold tabular-nums">
                {jakartaTime
                  ? `${jakartaTime} ${about.clock.fallbackTime}`
                  : about.clock.fallbackTime}
              </span>
              <span aria-hidden="true" className="text-muted">
                ·
              </span>
              <span className="text-muted">
                {isDaylight ? about.clock.dayLabel : about.clock.eveningLabel}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <p className="max-w-copy text-body-lg text-ink/85">{about.bio}</p>
            <ContentAnchor
              link={about.action}
              className="text-link mt-7 text-ink"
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
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => {
                    const selected = activeSkill === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => onSelectSkill(item)}
                        className={`min-h-8 cursor-pointer rounded-full border px-3 py-1 font-mono text-meta transition-colors ${
                          selected
                            ? "border-ink bg-ink text-cream"
                            : "border-ink/12 bg-paper-lifted text-ink hover:border-ink/35"
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </ToolkitIndexColumn>
            ))}

            <ToolkitIndexColumn label={labels.now} last>
              <span className="block text-ui font-medium text-ink">
                {about.now.organisation}
              </span>
              <span className="mt-0.5 block text-ui text-muted">
                {about.now.role}
              </span>
              <span className="mt-1 block font-mono text-meta text-muted">
                {about.now.period}
              </span>
            </ToolkitIndexColumn>
          </dl>

          {activeSkill ? (
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 py-4 text-ui">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-meta text-muted">
                  {activeSkill}:
                </span>
                {matchedProjects.length > 0 ? (
                  <>
                    <span className="text-ink/80">{labels.usedIn}</span>
                    {matchedProjects.map((project) => (
                      <button
                        key={project.slug}
                        type="button"
                        onClick={() => onInspectProject(project)}
                        className="inline-flex min-h-8 cursor-pointer items-center gap-1 rounded-full border border-ink/15 bg-paper-lifted px-3 py-0.5 text-meta font-medium text-ink transition-colors hover:border-ink/45"
                      >
                        <span>{project.title}</span>
                        <ArrowIcon className="size-3" />
                      </button>
                    ))}
                  </>
                ) : (
                  <span className="text-muted">
                    {labels.noMatchingProjects}
                  </span>
                )}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
