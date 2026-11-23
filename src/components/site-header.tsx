import Link from "next/link";
import { CloseIcon, MenuIcon } from "@/components/icons";
import { accessibility, hasWork, identity, navigation } from "@/content/site";

export function SiteHeader() {
  const links = navigation.filter(
    (link) => link.href !== "#work" || hasWork,
  );

  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="shell relative flex min-h-11 items-center justify-between py-6 lg:py-8">
        <Link
          href="/"
          aria-label={accessibility.homeLink}
          className="flex min-h-11 items-center gap-2 font-display text-wordmark font-bold tracking-wordmark text-cream transition-opacity hover:opacity-80"
        >
          {identity.wordmark}
          <span aria-hidden="true" className="size-2 rounded-full bg-ochre" />
        </Link>

        <nav
          aria-label={accessibility.navigationLabel}
          className="hidden md:block"
        >
          <ul className="flex items-center gap-8">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="nav-link text-cream hover:underline">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <details className="group md:hidden">
          <summary className="absolute right-6 top-6 flex size-11 cursor-pointer list-none items-center justify-center rounded-full border border-cream/30 text-cream transition-colors hover:border-cream/60 [&::-webkit-details-marker]:hidden">
            <span className="sr-only">{accessibility.menuLabel}</span>
            <MenuIcon className="size-5 group-open:hidden" />
            <CloseIcon className="hidden size-5 group-open:block" />
          </summary>

          <nav
            aria-label={accessibility.navigationLabel}
            className="absolute right-6 top-20 w-80 max-w-[calc(100vw-3rem)] rounded-2xl border border-ink/10 bg-rail p-2 text-ink"
          >
            <ul className="flex flex-col">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="flex min-h-11 items-center rounded-xl px-3 text-ui font-medium transition-colors hover:bg-paper"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </details>
      </div>
    </header>
  );
}
