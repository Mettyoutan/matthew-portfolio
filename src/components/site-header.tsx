import Link from "next/link";
import { ContentAnchor } from "@/components/content-anchor";
import { CloseIcon, MenuIcon, SocialIcon } from "@/components/icons";
import { accessibility, identity, socials } from "@/content/site";

function SocialLinks({ variant }: { variant: "bar" | "panel" }) {
  const isBar = variant === "bar";

  return (
    <ul className={isBar ? "flex items-center gap-3" : "flex flex-col gap-1"}>
      {socials.map((link) => (
        <li key={link.href}>
          <ContentAnchor
            link={link}
            className={
              isBar
                ? "social-link"
                : "flex min-h-11 items-center gap-3 rounded-xl px-3 text-ui font-medium text-muted transition-colors hover:bg-surface hover:text-ink"
            }
          >
            <SocialIcon icon={link.icon} className="size-4.5" />
            <span>{link.label}</span>
          </ContentAnchor>
        </li>
      ))}
    </ul>
  );
}

export function SiteHeader() {
  return (
    <header className="shell relative py-6 lg:py-8">
      <div className="flex min-h-11 items-center justify-between">
        <Link
          href="/"
          aria-label={accessibility.homeLink}
          className="flex items-center gap-2 font-display text-wordmark font-bold tracking-wordmark transition-opacity hover:opacity-70"
        >
          {identity.wordmark}
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-lime" />
        </Link>

        <nav
          aria-label={accessibility.navigationLabel}
          className="hidden md:block"
        >
          <SocialLinks variant="bar" />
        </nav>
      </div>

      <details className="group md:hidden">
        <summary className="absolute right-6 top-6 flex size-11 cursor-pointer list-none items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:bg-surface [&::-webkit-details-marker]:hidden">
          <span className="sr-only">{accessibility.menuLabel}</span>
          <MenuIcon className="size-5 group-open:hidden" />
          <CloseIcon className="hidden size-5 group-open:block" />
        </summary>

        <nav
          aria-label={accessibility.navigationLabel}
          className="mt-4 rounded-2xl border border-ink/15 bg-paper p-2"
        >
          <SocialLinks variant="panel" />
        </nav>
      </details>
    </header>
  );
}
