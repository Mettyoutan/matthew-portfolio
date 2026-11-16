import { ConstructionGrid } from "@/components/construction-grid";
import { ContactLinks } from "@/components/contact-links";
import { DetailCallout } from "@/components/detail-callout";
import { DimensionLine } from "@/components/dimension-line";
import { SheetIndex } from "@/components/sheet-index";
import { TitleBlock } from "@/components/title-block";
import {
  about,
  aboutTitleBlock,
  facts,
  footer,
  hero,
  identity,
  sheets,
  titleBlock,
} from "@/content/site";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-graphite focus:px-4 focus:py-2 focus:text-sm focus:text-vellum"
      >
        Skip to content
      </a>

      <SheetIndex sheets={sheets} />

      <main id="main">
        <section
          id="top"
          aria-labelledby="hero-title"
          className="sheet relative flex min-h-svh flex-col border border-graphite/30"
        >
          <ConstructionGrid />

          <div className="relative mx-auto flex w-full max-w-[1680px] flex-1 flex-col px-5 pb-3 pt-3 sm:px-8 sm:pb-5 lg:px-10 lg:pr-24">
            <header className="flex items-center justify-between border-b border-graphite/30 pb-2.5">
              <span className="mono-label text-graphite-soft">
                {identity.eyebrow}
              </span>
              <span className="mono-label text-graphite-soft lg:hidden">
                <span className="bg-highlight px-1 text-graphite">01</span> / 09
              </span>
              <span className="mono-label text-graphite-soft">
                {identity.location}
              </span>
            </header>

            <div className="grid flex-1 grid-cols-1 gap-8 pt-6 lg:grid-cols-12 lg:gap-8 lg:pt-9">
              <div className="flex flex-col justify-between lg:col-span-9">
                <DimensionLine label={hero.dimensionLabel} animate />

                <div className="py-7 lg:py-9">
                  <h1
                    id="hero-title"
                    className="settle text-[clamp(4.2rem,13.4vw,11.5rem)] font-extrabold leading-[0.82] tracking-[-0.04em]"
                  >
                    {hero.titleLines[0]}
                    <span className="block">
                      {hero.titleLines[1]}
                      <span className="text-revision" aria-hidden="true">
                        .
                      </span>
                    </span>
                  </h1>

                  <p className="settle mt-7 max-w-[46ch] text-pretty text-sm leading-relaxed text-graphite-soft [animation-delay:120ms] sm:text-base">
                    {identity.summary}
                  </p>
                </div>

                <div className="flex items-baseline justify-between gap-4 border-t border-graphite/25 pt-2.5">
                  <span className="mono-label text-graphite-soft">
                    {hero.titleNote}
                  </span>
                  <span className="mono-label text-graphite-soft">
                    {hero.sheetCount}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-[7.5rem_minmax(0,1fr)] items-start gap-4 lg:col-span-3 lg:flex lg:flex-col lg:items-stretch lg:justify-between lg:gap-8">
                <DetailCallout
                  src="/portrait.jpg"
                  alt={`Portrait of ${identity.name}`}
                  label={hero.portraitLabel}
                  shortLabel={hero.portraitShortLabel}
                  caption={hero.portraitCaption}
                  priority
                />

                <TitleBlock
                  heading={titleBlock.heading}
                  rows={titleBlock.rows}
                  revision={identity.revision}
                />
              </div>
            </div>

            <footer className="mt-8 flex flex-col items-start gap-1.5 border-t border-graphite/30 pt-2.5 sm:flex-row sm:items-end sm:justify-between sm:gap-3">
              <a
                href="#about"
                className="mono-label group inline-flex items-center gap-2 text-graphite-soft transition-colors hover:text-graphite"
              >
                {footer.scroll}
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-y-0.5"
                >
                  <path
                    d="M6 1v9M2.5 6.5 6 10l3.5-3.5"
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                </svg>
              </a>
              <ContactLinks />
              <span className="mono-label text-graphite-soft">
                {footer.note}
              </span>
            </footer>
          </div>
        </section>

        <section
          id="about"
          aria-labelledby="about-title"
          className="sheet relative flex min-h-svh flex-col border-x border-b border-graphite/30"
        >
          <ConstructionGrid />

          <div className="relative mx-auto flex w-full max-w-[1680px] flex-1 flex-col px-5 pb-3 pt-3 sm:px-8 sm:pb-5 lg:px-10 lg:pr-24">
            <header className="flex items-center justify-between border-b border-graphite/30 pb-2.5">
              <span className="mono-label text-graphite-soft">
                {identity.eyebrow}
              </span>
              <span className="mono-label text-graphite-soft lg:hidden">
                <span className="bg-highlight px-1 text-graphite">
                  {about.number}
                </span>{" "}
                / 09
              </span>
              <span className="mono-label text-graphite-soft">
                {identity.location}
              </span>
            </header>

            <div className="grid flex-1 grid-cols-1 gap-8 pt-6 lg:grid-cols-12 lg:gap-8 lg:pt-9">
              <div className="lg:col-span-8">
                <h2
                  id="about-title"
                  className="settle text-[clamp(2.8rem,6.4vw,6rem)] font-extrabold leading-[0.9] tracking-[-0.04em]"
                >
                  {about.headingLead}{" "}
                  <span className="text-revision">{about.headingAccent}</span>
                </h2>

                <div className="mt-7 max-w-[58ch] space-y-4 text-sm leading-relaxed text-graphite-soft sm:text-base">
                  {about.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="space-y-6 lg:col-span-3 lg:col-start-10">
                <dl>
                  {facts.map((fact) => (
                    <div
                      key={fact.label}
                      className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-3 border-b border-graphite/20 py-2.5 first:border-t first:border-graphite/30"
                    >
                      <dt className="mono-label text-graphite-soft">
                        {fact.label}
                      </dt>
                      <dd className="text-right text-xs text-graphite">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <TitleBlock
                  heading={aboutTitleBlock.heading}
                  rows={aboutTitleBlock.rows}
                  revision={identity.revision}
                />
              </div>
            </div>

            <footer className="mt-8 flex flex-col items-start gap-1.5 border-t border-graphite/30 pt-2.5 sm:flex-row sm:items-end sm:justify-between sm:gap-3">
              <a
                href="#top"
                className="mono-label group inline-flex items-center gap-2 text-graphite-soft transition-colors hover:text-graphite"
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-y-0.5"
                >
                  <path
                    d="M6 11V2M2.5 5.5 6 2l3.5 3.5"
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                </svg>
                {about.footer}
              </a>
              <ContactLinks />
              <span className="mono-label text-graphite-soft">
                {footer.note}
              </span>
            </footer>
          </div>
        </section>
      </main>
    </>
  );
}
