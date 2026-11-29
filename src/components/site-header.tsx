"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { CloseIcon, MenuIcon } from "@/components/icons";
import {
  accessibility,
  hasWork,
  identity,
  navigation,
  type SectionLink,
} from "@/content/site";

const NAV_LINKS = navigation.filter(
  (link) => link.href !== "#work" || hasWork,
);

const HERO_EXIT_CLEARANCE_PX = 72;
const HERO_REENTER_CLEARANCE_PX = 132;
const FALLBACK_ENTER_SCROLL_Y = 320;
const FALLBACK_EXIT_SCROLL_Y = 260;

/** Determine whether the floating header dock should be active, with hysteresis to prevent boundary flicker. */
export function shouldShowFloatingHeader(
  heroTitleBottom: number | null,
  scrollY: number,
  currentlyFloating: boolean,
): boolean {
  if (heroTitleBottom !== null) {
    return currentlyFloating
      ? heroTitleBottom < HERO_REENTER_CLEARANCE_PX
      : heroTitleBottom <= HERO_EXIT_CLEARANCE_PX;
  }

  return currentlyFloating
    ? scrollY > FALLBACK_EXIT_SCROLL_Y
    : scrollY >= FALLBACK_ENTER_SCROLL_Y;
}

interface MobileNavPanelProps {
  activeSection: SectionLink["sectionId"] | null;
  onSelectLink: () => void;
}

function MobileNavPanel({ activeSection, onSelectLink }: MobileNavPanelProps) {
  return (
    <motion.nav
      id="mobile-nav-panel"
      aria-label={accessibility.navigationLabel}
      initial={{ opacity: 0, y: -8, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -6, scale: 0.98 }}
      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      className="pointer-events-auto ml-auto mt-2 w-72 max-w-[calc(100vw-3rem)] rounded-2xl border border-ink/12 bg-paper-lifted p-2 text-ink"
    >
      <ul className="flex flex-col">
        {NAV_LINKS.map((link) => {
          const isActive = activeSection === link.sectionId;
          return (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={onSelectLink}
                className={`flex min-h-11 items-center justify-between rounded-xl px-3.5 text-ui font-medium transition-colors ${
                  isActive
                    ? "bg-rail text-ink"
                    : "text-ink/85 hover:bg-rail/55"
                }`}
              >
                <span>{link.label}</span>
                {isActive ? (
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-ochre"
                  />
                ) : null}
              </a>
            </li>
          );
        })}
      </ul>
    </motion.nav>
  );
}

export function SiteHeader() {
  const [showFloating, setShowFloating] = useState(false);
  const [activeSection, setActiveSection] = useState<
    SectionLink["sectionId"] | null
  >(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const floatingRef = useRef(false);

  useEffect(() => {
    let rafId = 0;

    const syncFloatingState = () => {
      rafId = 0;
      const heroBottom =
        document.getElementById("hero-title")?.getBoundingClientRect().bottom ??
        null;
      const next = shouldShowFloatingHeader(
        heroBottom,
        window.scrollY,
        floatingRef.current,
      );

      if (next !== floatingRef.current) {
        floatingRef.current = next;
        setShowFloating(next);
        setMobileOpen(false);
      }
    };

    const scheduleSync = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(syncFloatingState);
    };

    syncFloatingState();
    window.addEventListener("scroll", scheduleSync, { passive: true });
    window.addEventListener("resize", scheduleSync, { passive: true });

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", scheduleSync);
      window.removeEventListener("resize", scheduleSync);
    };
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) =>
      document.getElementById(link.sectionId),
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const ratios = new Map<SectionLink["sectionId"], number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(
            entry.target.id as SectionLink["sectionId"],
            entry.isIntersecting ? entry.intersectionRatio : 0,
          );
        }

        if (window.scrollY < 240) {
          setActiveSection(null);
          return;
        }

        let bestId: SectionLink["sectionId"] | null = null;
        let bestRatio = 0;

        for (const [id, ratio] of ratios) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }

        setActiveSection(bestId);
      },
      {
        rootMargin: "-25% 0px -50% 0px",
        threshold: [0.1, 0.3, 0.6],
      },
    );

    for (const section of sections) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const closeMobile = () => setMobileOpen(false);

  return (
    <header>
      <div
        aria-hidden={showFloating || undefined}
        inert={showFloating}
        className="pointer-events-none absolute inset-x-0 top-0 z-30"
      >
        <div className="shell pt-4 lg:pt-5">
          <div className="pointer-events-auto flex items-center justify-between px-0 py-2 text-cream lg:py-3">
            <Link
              href="/"
              aria-label={accessibility.homeLink}
              onClick={closeMobile}
              className="flex min-h-10 items-center gap-2 font-display text-wordmark font-bold tracking-wordmark text-cream"
            >
              {identity.wordmark}
              <span aria-hidden="true" className="size-2 rounded-full bg-ochre" />
            </Link>

            <nav
              aria-label={accessibility.navigationLabel}
              className="hidden md:block"
            >
              <ul className="flex items-center gap-1 rounded-full border border-cream/25 bg-dusk/25 p-1 backdrop-blur-md">
                {NAV_LINKS.map((link) => {
                  const isActive = activeSection === link.sectionId;
                  return (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className={`nav-link rounded-full px-4 transition-colors duration-200 ${
                          isActive
                            ? "bg-cream text-ink"
                            : "text-cream/90 hover:text-cream"
                        }`}
                      >
                        {link.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <button
              type="button"
              aria-expanded={mobileOpen && !showFloating}
              aria-controls="mobile-nav-panel"
              aria-label={
                mobileOpen ? accessibility.closeMenuLabel : accessibility.menuLabel
              }
              onClick={() => setMobileOpen((prev) => !prev)}
              className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-cream/35 bg-dusk/25 text-cream backdrop-blur-sm transition-colors hover:border-cream/65 md:hidden"
            >
              {mobileOpen && !showFloating ? (
                <CloseIcon className="size-5" />
              ) : (
                <MenuIcon className="size-5" />
              )}
            </button>
          </div>

          <AnimatePresence>
            {mobileOpen && !showFloating ? (
              <MobileNavPanel
                activeSection={activeSection}
                onSelectLink={closeMobile}
              />
            ) : null}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {showFloating ? (
          <motion.div
            key="floating-header"
            initial={{ opacity: 0, y: -14, scale: 0.98 }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              transition: { duration: 0.28, ease: [0.16, 1, 0.3, 1] },
            }}
            exit={{
              opacity: 0,
              y: -10,
              scale: 0.98,
              transition: { duration: 0.18, ease: [0.4, 0, 1, 1] },
            }}
            className="pointer-events-none fixed inset-x-0 top-0 z-40"
          >
            <div className="shell pt-3 lg:pt-4">
              <div className="pointer-events-auto mx-auto flex max-w-2xl items-center justify-between rounded-full border border-ink/12 bg-paper-lifted/92 px-5 py-2 text-ink backdrop-blur-md">
                <Link
                  href="/"
                  aria-label={accessibility.homeLink}
                  onClick={closeMobile}
                  className="flex min-h-10 items-center gap-2 font-display text-wordmark font-bold tracking-wordmark text-ink"
                >
                  {identity.wordmark}
                  <span
                    aria-hidden="true"
                    className="size-2 rounded-full bg-ochre"
                  />
                </Link>

                <nav
                  aria-label={accessibility.navigationLabel}
                  className="hidden md:block"
                >
                  <ul className="flex items-center gap-1 rounded-full border border-ink/8 bg-rail/70 p-1">
                    {NAV_LINKS.map((link) => {
                      const isActive = activeSection === link.sectionId;
                      return (
                        <li key={link.href} className="relative">
                          <a
                            href={link.href}
                            className={`nav-link relative z-10 rounded-full px-4 transition-colors duration-200 ${
                              isActive
                                ? "text-cream"
                                : "text-ink/80 hover:text-ink"
                            }`}
                          >
                            {isActive ? (
                              <motion.span
                                layoutId="active-nav-pill"
                                transition={{
                                  type: "spring",
                                  stiffness: 380,
                                  damping: 32,
                                }}
                                className="absolute inset-0 -z-10 rounded-full bg-ink"
                              />
                            ) : null}
                            {link.label}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </nav>

                <button
                  type="button"
                  aria-expanded={mobileOpen && showFloating}
                  aria-controls="mobile-nav-panel"
                  aria-label={
                    mobileOpen
                      ? accessibility.closeMenuLabel
                      : accessibility.menuLabel
                  }
                  onClick={() => setMobileOpen((prev) => !prev)}
                  className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-ink/15 bg-paper text-ink transition-colors hover:border-ink/35 md:hidden"
                >
                  {mobileOpen ? (
                    <CloseIcon className="size-5" />
                  ) : (
                    <MenuIcon className="size-5" />
                  )}
                </button>
              </div>

              <AnimatePresence>
                {mobileOpen ? (
                  <div className="mx-auto max-w-2xl">
                    <MobileNavPanel
                      activeSection={activeSection}
                      onSelectLink={closeMobile}
                    />
                  </div>
                ) : null}
              </AnimatePresence>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
