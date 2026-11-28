import Image from "next/image";
import { ContentAnchor } from "@/components/content-anchor";
import { ArrowIcon } from "@/components/icons";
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
          <div className="shell flex flex-1 flex-col justify-center pb-12 pt-28 sm:pt-32 lg:pb-32 lg:pt-30">
            <div className="max-w-hero-block">
              <h1
                id="hero-title"
                className="hero-title max-w-display text-cream"
              >
                {hero.headline.map((line, index) => (
                  <span key={line} className="block">
                    {line}
                    {index < hero.headline.length - 1 ? " " : null}
                  </span>
                ))}
              </h1>

              <p className="whisper mt-6 max-w-hero lg:mt-8 lg:min-h-15 lg:max-w-whisper">
                {hero.whisper}
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-1 lg:mt-12">
                <ContentAnchor
                  link={primaryAction}
                  className="text-link text-label uppercase tracking-label text-cream"
                >
                  <span>{primaryAction.label}</span>
                  <ArrowIcon className="size-3.5" />
                </ContentAnchor>
                <ContentAnchor
                  link={hero.secondaryAction}
                  className="text-link text-label uppercase tracking-label text-cream"
                >
                  <span>{hero.secondaryAction.label}</span>
                  <ArrowIcon className="size-3.5" />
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
            quality={90}
            sizes="100vw"
            className="h-full w-full object-cover object-[80%_50%] lg:object-center"
          />
          <video
            aria-hidden="true"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={hero.video.poster}
            className="pointer-events-none absolute inset-0 hidden h-full w-full object-cover object-center lg:motion-safe:block"
          >
            {hero.video.sources.map((source) => (
              <source
                key={source.src}
                src={source.src}
                type={source.type}
                media="(min-width: 1024px) and (prefers-reduced-motion: no-preference)"
              />
            ))}
          </video>
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 hidden h-48 bg-linear-to-b from-dusk/40 to-dusk/0 lg:block"
          />
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 hidden w-2/3 bg-linear-to-r from-haze/40 via-sky/30 to-sky/0 lg:block"
          />
        </div>
      </div>
    </section>
  );
}
