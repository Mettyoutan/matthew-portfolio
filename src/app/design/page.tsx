import type { Metadata } from "next";
import Link from "next/link";
import { ConstructionGrid } from "@/components/construction-grid";
import { DimensionLine } from "@/components/dimension-line";
import { TitleBlock } from "@/components/title-block";
import { design } from "@/content/design";
import { identity, titleBlock } from "@/content/site";

export const metadata: Metadata = {
  title: "Design system — Matthew Tan",
  robots: { index: false, follow: false },
};

export default function DesignPage() {
  return (
    <main className="relative min-h-svh border-b border-graphite/30">
      <ConstructionGrid />

      <div className="relative mx-auto w-full max-w-[1680px] px-5 pb-9 pt-3 sm:px-8 lg:px-10">
        <header className="flex items-center justify-between border-b border-graphite/30 pb-2.5">
          <Link
            href="/"
            className="mono-label text-graphite-soft transition-colors hover:text-graphite"
          >
            ← Title sheet
          </Link>
          <span className="mono-label text-graphite-soft">
            {identity.name} / {identity.year}
          </span>
        </header>

        <section aria-labelledby="design-title" className="pt-9">
          <DimensionLine label="System width — 12 columns" />
          <h1
            id="design-title"
            className="mt-6 text-[clamp(2.8rem,7vw,6rem)] font-extrabold leading-[0.9] tracking-[-0.04em]"
          >
            {design.title}
            <span className="text-revision">.</span>
          </h1>
          <p className="mt-4 max-w-[62ch] text-sm leading-relaxed text-graphite-soft sm:text-base">
            {design.intro}
          </p>
          <p className="mono-label mt-3 text-graphite-soft">
            {design.subtitle}
          </p>
        </section>

        <section aria-labelledby="colors-title" className="pt-16">
          <h2
            id="colors-title"
            className="border-b border-graphite/30 pb-2 text-2xl font-semibold tracking-[-0.02em] sm:text-3xl"
          >
            Color
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
            {design.colors.map((color) => (
              <div key={color.token}>
                <div
                  className={`h-24 border border-graphite/25 ${color.className}`}
                />
                <div className="mt-2 flex items-baseline justify-between gap-3 border-b border-graphite/20 pb-1">
                  <span className="text-sm font-medium">{color.name}</span>
                  <span className="mono-label text-graphite-soft">
                    {color.value}
                  </span>
                </div>
                <p className="mono-label mt-1.5 text-graphite-soft">
                  {color.token}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-graphite-soft">
                  {color.role}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="type-title" className="pt-16">
          <h2
            id="type-title"
            className="border-b border-graphite/30 pb-2 text-2xl font-semibold tracking-[-0.02em] sm:text-3xl"
          >
            Type
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-[clamp(2.4rem,5vw,4.6rem)] font-extrabold leading-[0.9] tracking-[-0.04em]">
                {design.type.display.specimen}
              </p>
              <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-graphite-soft sm:text-base">
                Archivo sets display and body. The scale steps are deliberate:
                display for the sheet title, heading for section openings, body
                for reading, label for measurement.
              </p>
            </div>
            <dl className="lg:col-span-4">
              <div className="border-b border-graphite/20 py-2">
                <dt className="mono-label text-graphite-soft">Display</dt>
                <dd className="text-sm">{design.type.display.family}</dd>
              </div>
              <div className="border-b border-graphite/20 py-2">
                <dt className="mono-label text-graphite-soft">Mono</dt>
                <dd className="text-sm">{design.type.mono.family}</dd>
              </div>
              <div className="border-b border-graphite/20 py-2">
                <dt className="mono-label text-graphite-soft">Rule</dt>
                <dd className="text-sm">{design.type.mono.role}</dd>
              </div>
            </dl>
          </div>

          <p className="mono-label mt-8 border-y border-graphite/20 py-3 text-graphite-soft">
            {design.type.mono.specimen}
          </p>

          <dl className="mt-5">
            {design.type.scale.map((step) => (
              <div
                key={step.name}
                className="grid grid-cols-[8rem_1fr] gap-4 border-b border-graphite/20 py-2.5"
              >
                <dt className="text-sm font-medium">{step.name}</dt>
                <dd className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="mono-label text-graphite-soft">
                    {step.size}
                  </span>
                  <span className="text-xs text-graphite-soft">
                    {step.use}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="rules-title" className="pt-16">
          <h2
            id="rules-title"
            className="border-b border-graphite/30 pb-2 text-2xl font-semibold tracking-[-0.02em] sm:text-3xl"
          >
            Rules
          </h2>
          <ol className="mt-5 max-w-[72ch]">
            {design.rules.map((rule, index) => (
              <li
                key={rule}
                className="grid grid-cols-[2rem_1fr] gap-3 border-b border-graphite/20 py-3 text-sm leading-relaxed"
              >
                <span className="mono-label pt-0.5 text-revision">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{rule}</span>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="components-title" className="pt-16">
          <h2
            id="components-title"
            className="border-b border-graphite/30 pb-2 text-2xl font-semibold tracking-[-0.02em] sm:text-3xl"
          >
            Components
          </h2>

          <div className="mt-5 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <TitleBlock
                heading={titleBlock.heading}
                rows={titleBlock.rows}
                revision={identity.revision}
              />
            </div>

            <div className="lg:col-span-7">
              <div className="border-b border-graphite/20 pb-5">
                <p className="mono-label text-graphite-soft">Link</p>
                <p className="mt-2 max-w-[52ch] text-sm leading-relaxed">
                  Inline links use the ink colour and a 1px underline.{" "}
                  <Link
                    href="#colors-title"
                    className="underline decoration-revision decoration-1 underline-offset-4 transition-colors hover:text-revision"
                  >
                    Jump to color
                  </Link>
                  .
                </p>
              </div>

              <div className="border-b border-graphite/20 py-5">
                <p className="mono-label text-graphite-soft">Dimension line</p>
                <DimensionLine label="Real layout measurement" className="mt-3" />
              </div>

              <div className="py-5">
                <p className="mono-label text-graphite-soft">Revision stamp</p>
                <span className="mono-label mt-3 inline-block -rotate-2 border border-revision px-2 py-1 text-revision">
                  Rev {identity.revision} — issued
                </span>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="motion-title" className="pt-16">
          <h2
            id="motion-title"
            className="border-b border-graphite/30 pb-2 text-2xl font-semibold tracking-[-0.02em] sm:text-3xl"
          >
            Motion
          </h2>
          <p className="mt-4 max-w-[68ch] text-sm leading-relaxed text-graphite-soft">
            {design.motion}
          </p>
        </section>

        <footer className="mt-16 flex items-end justify-between border-t border-graphite/30 pt-2.5">
          <Link
            href="/"
            className="mono-label text-graphite-soft transition-colors hover:text-graphite"
          >
            ← Back to the title sheet
          </Link>
          <span className="mono-label text-graphite-soft">
            {identity.revision} / {identity.issued}
          </span>
        </footer>
      </div>
    </main>
  );
}
