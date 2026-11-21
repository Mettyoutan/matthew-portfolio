import Link from "next/link";
import { ContentAnchor } from "@/components/content-anchor";
import {
  accessibility,
  hero,
  identity,
  navigation,
} from "@/content/site";

export function SiteHeader() {
  return (
    <header className="shell grid grid-cols-[1fr_auto] items-center gap-5 py-6 md:grid-cols-[1fr_auto_1fr] lg:py-8">
      <Link
        href="/"
        aria-label={accessibility.homeLink}
        className="flex items-center gap-2 justify-self-start font-display text-wordmark font-bold tracking-wordmark transition-opacity hover:opacity-70"
      >
        {identity.wordmark}
        <span aria-hidden="true" className="h-2 w-2 rounded-full bg-lime" />
      </Link>

      <nav
        aria-label={accessibility.navigationLabel}
        className="hidden items-center gap-7 justify-self-center text-ui font-medium text-muted md:flex"
      >
        {navigation.map((link) => (
          <ContentAnchor
            key={link.label}
            link={link}
            className="transition-colors hover:text-ink"
          />
        ))}
      </nav>

      <p className="flex items-center gap-2 justify-self-end rounded-full border border-ink/20 px-4 py-2 text-meta font-medium">
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full border border-ink/25 bg-lime-strong"
        />
        {hero.availability}
      </p>
    </header>
  );
}
