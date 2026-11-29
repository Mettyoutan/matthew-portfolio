"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ContentAnchor } from "@/components/content-anchor";
import { ArrowIcon } from "@/components/icons";
import { hasWork, hero, links } from "@/content/site";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);

  const primaryAction = hasWork
    ? hero.primaryAction
    : {
        label: hero.primaryAction.label,
        href: links.github,
        external: true,
      };

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, 42]);

  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section) return;

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const desktopQuery = window.matchMedia("(min-width: 1024px)");

    let isVisible = true;

    const syncPlayback = () => {
      if (reducedMotionQuery.matches || !desktopQuery.matches || !isVisible) {
        video.pause();
        return;
      }
      video.play().catch(() => {
        // Autoplay may be blocked by browser policy; static poster remains visible.
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
        syncPlayback();
      },
      { threshold: 0.05 },
    );

    observer.observe(section);
    reducedMotionQuery.addEventListener("change", syncPlayback);
    desktopQuery.addEventListener("change", syncPlayback);
    syncPlayback();

    return () => {
      observer.disconnect();
      reducedMotionQuery.removeEventListener("change", syncPlayback);
      desktopQuery.removeEventListener("change", syncPlayback);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="relative flex min-h-svh flex-col bg-sky"
    >
      <div className="relative flex flex-1 flex-col lg:overflow-hidden">
        <div className="relative z-10 flex flex-1 flex-col bg-sky lg:bg-transparent">
          <div className="shell flex flex-1 flex-col justify-center pb-8 pt-28 sm:pt-32 lg:pb-36 lg:pt-32">
            <motion.div
              style={{ y: textY }}
              initial={{ opacity: 0.01, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-hero-block"
            >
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

              <p className="whisper mt-5 max-w-hero lg:mt-6 lg:max-w-whisper">
                {hero.whisper}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5 lg:mt-10">
                <ContentAnchor
                  link={primaryAction}
                  className="inline-flex min-h-11 items-center gap-2.5 rounded-full bg-cream px-6 py-3 text-ui font-medium text-ink transition-colors hover:bg-paper-lifted"
                >
                  <span>{primaryAction.label}</span>
                  <ArrowIcon className="size-4" />
                </ContentAnchor>
                <ContentAnchor
                  link={hero.secondaryAction}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-cream/40 bg-dusk/25 px-6 py-3 text-ui font-medium text-cream backdrop-blur-sm transition-colors hover:border-cream/65 hover:bg-dusk/40"
                >
                  <span>{hero.secondaryAction.label}</span>
                </ContentAnchor>
              </div>
            </motion.div>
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
            ref={videoRef}
            aria-hidden="true"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={hero.video.poster}
            onCanPlay={() => setVideoReady(true)}
            className={`pointer-events-none absolute inset-0 hidden h-full w-full object-cover object-center transition-opacity duration-700 lg:motion-safe:block ${
              videoReady ? "opacity-100" : "opacity-0"
            }`}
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

          {/* Mobile sky-to-illustration feather so the sky panel merges cleanly */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-linear-to-b from-sky via-sky/75 to-transparent lg:hidden"
          />

          {/* Desktop subtle atmospheric scrims for legibility over the horizon */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 hidden h-44 bg-linear-to-b from-dusk/35 to-dusk/0 lg:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 hidden w-3/5 bg-linear-to-r from-haze/55 via-sky/25 to-sky/0 lg:block"
          />
        </div>
      </div>
    </section>
  );
}
