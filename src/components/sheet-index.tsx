"use client";

import { useEffect, useState } from "react";
import type { Sheet } from "@/content/site";

type SheetIndexProps = {
  sheets: Sheet[];
  initialActiveId?: string;
};

export function SheetIndex({
  sheets,
  initialActiveId = "top",
}: SheetIndexProps) {
  const [activeId, setActiveId] = useState(initialActiveId);

  useEffect(() => {
    const sections = sheets
      .filter((sheet) => sheet.live)
      .map((sheet) => document.getElementById(sheet.id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: "-35% 0px -35% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [sheets]);

  return (
    <nav
      aria-label="Sheet index"
      className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 lg:block"
    >
      <ol className="flex flex-col items-end gap-3">
        {sheets.map((sheet) => {
          const active = sheet.id === activeId;

          if (!sheet.live) {
            return (
              <li key={sheet.id}>
                <span className="mono-label flex items-center gap-2 text-graphite-soft">
                  <span>
                    {sheet.number}
                    <span className="sr-only">
                      {" "}
                      — {sheet.label}, not yet issued
                    </span>
                  </span>
                  <span className="block h-px w-4 bg-current" />
                </span>
              </li>
            );
          }

          return (
            <li key={sheet.id}>
              <a
                href={`#${sheet.id}`}
                aria-current={active ? "location" : undefined}
                className={`group flex items-center gap-2 transition-opacity ${
                  active ? "text-graphite" : "text-graphite-soft"
                }`}
              >
                <span className="mono-label max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-all duration-300 group-hover:max-w-40 group-hover:opacity-100 group-focus-visible:max-w-40 group-focus-visible:opacity-100">
                  {sheet.label}
                </span>
                <span
                  className={`mono-label ${
                    active ? "bg-highlight px-1 text-graphite" : ""
                  }`}
                >
                  {sheet.number}
                </span>
                <span
                  className={`block h-px bg-current transition-all ${
                    active ? "w-9" : "w-5 group-hover:w-7"
                  }`}
                />
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
