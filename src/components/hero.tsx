import Image from "next/image";
import { ContentAnchor } from "@/components/content-anchor";
import { ArrowIcon } from "@/components/icons";
import { SectionRail } from "@/components/section-rail";
import { hasWork, hero, links } from "@/content/site";

export function Hero() {
  const primaryAction = hasWork
    ? hero.primaryAction
    : {
        label: hero.primaryAction.label,
        href: links.github,
        external: true,
      };

  return (
    <section
      aria-labelledby="hero-title"
      className="relative flex min-h-svh flex-col bg-sky"
    >
      <div className="relative flex flex-1 flex-col lg:overflow-hidden">
        <div className="relative z-10 flex flex-1 flex-col bg-sky lg:bg-transparent">
          <div className="shell flex flex-1 flex-col justify-center pb-12 pt-28 sm:pt-32 lg:pb-20 lg:pt-36">
            <div className="max-w-hero-block">
              <h1
                id="hero-title"
                className="max-w-display text-balance font-display text-display font-bold tracking-display text-cream"
              >
                {hero.headline}
              </h1>

              <p className="mt-6 max-w-hero font-serif text-body-lg italic text-cream/90">
                {hero.introduction}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-1">
                <ContentAnchor
                  link={primaryAction}
                  className="text-link text-cream"
                >
                  <span>{primaryAction.label}</span>
                  <ArrowIcon className="size-4" />
                </ContentAnchor>
                <ContentAnchor
                  link={hero.secondaryAction}
                  className="text-link text-cream"
                >
                  <span>{hero.secondaryAction.label}</span>
                  <ArrowIcon className="size-4" />
                </ContentAnchor>
              </div>
            </div>
          </div>
        </div>

        <div className="relative aspect-[4/3] w-full overflow-hidden lg:absolute lg:inset-0 lg:z-0 lg:aspect-auto">
          <Image
            src={hero.illustration.src}
            alt={hero.illustration.alt}
            width={hero.illustration.width}
            height={hero.illustration.height}
            priority
            sizes="100vw"
            className="h-full w-full object-cover object-[80%_50%] lg:object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 hidden h-48 bg-linear-to-b from-dusk/60 to-transparent lg:block"
          />
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 hidden w-2/3 bg-linear-to-r from-dusk/90 via-sky/50 to-transparent lg:block"
          />
        </div>
      </div>

      <SectionRail />
    </section>
  );
}
