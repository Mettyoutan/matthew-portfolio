import Image from "next/image";
import { ContentAnchor } from "@/components/content-anchor";
import { hero } from "@/content/site";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="grid items-center gap-16 pt-8 sm:gap-20 sm:pt-12 lg:grid-cols-12 lg:gap-10 lg:pt-14"
    >
      <div className="relative lg:col-span-7">
        <div className="mb-5 flex sm:absolute sm:-left-6 sm:top-3 sm:mb-0">
          <svg
            className="h-6 w-6 text-lime sm:h-8 sm:w-8"
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M14 0c.8 8.4 5.6 13.2 14 14-8.4.8-13.2 5.6-14 14-.8-8.4-5.6-13.2-14-14C8.4 13.2 13.2 8.4 14 0Z"
              fill="currentColor"
            />
          </svg>
        </div>

        <h1
          id="hero-title"
          className="max-w-display text-pretty font-display text-display font-bold tracking-display"
        >
          {hero.headline}
        </h1>

        <p className="mt-7 max-w-copy text-body text-muted sm:text-body-lg">
          {hero.introduction}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <ContentAnchor
            link={hero.primaryAction}
            className="inline-flex items-center justify-center rounded-full bg-lime px-6 py-3.5 text-ui font-semibold text-ink transition-colors hover:bg-lime-strong"
          />
          <ContentAnchor
            link={hero.secondaryAction}
            className="inline-flex items-center justify-center rounded-full border border-ink/25 px-6 py-3.5 text-ui font-semibold transition-colors hover:border-ink"
          />
        </div>

        <svg
          className="absolute bottom-1 right-0 hidden h-5 w-5 text-blue lg:block"
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M16 4v24M4 16h24"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="relative mx-auto w-full max-w-portrait lg:col-span-5 lg:max-w-none">
        <div
          aria-hidden="true"
          className="absolute -right-6 -top-8 h-56 w-56 rounded-full bg-lime sm:-right-8 sm:h-72 sm:w-72"
        />

        <div
          aria-hidden="true"
          className="absolute -bottom-4 -left-4 h-12 w-12 rounded-full border-mark border-lilac"
        />

        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-surface">
          <Image
            src={hero.portrait.src}
            alt={hero.portrait.alt}
            width={hero.portrait.width}
            height={hero.portrait.height}
            priority
            sizes="(min-width: 1024px) 38vw, (min-width: 640px) 380px, 90vw"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
