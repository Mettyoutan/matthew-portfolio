import { ContentAnchor } from "@/components/content-anchor";
import { footer, identity } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="shell pt-14">
      <div className="flex flex-col gap-5 border-t border-ink/10 py-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2 font-display text-wordmark-sm font-bold tracking-wordmark">
          {identity.wordmark}
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-lime"
          />
        </p>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-meta text-muted">
          <span>{footer.location}</span>
          {footer.links.map((link) => (
            <ContentAnchor
              key={link.label}
              link={link}
              className="transition-colors hover:text-ink"
            />
          ))}
          <span>{footer.copyright}</span>
        </div>
      </div>
    </footer>
  );
}
