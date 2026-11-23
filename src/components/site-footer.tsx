import { ContentAnchor } from "@/components/content-anchor";
import { footer, identity } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="bg-dusk text-cream">
      <div className="shell">
        <div className="flex flex-col gap-5 border-t border-cream/15 py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2 font-display text-wordmark-sm font-bold tracking-wordmark">
            {identity.wordmark}
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-ochre"
            />
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-meta text-dusk-muted">
            <span>{footer.location}</span>
            {footer.links.map((link) => (
              <ContentAnchor
                key={link.label}
                link={link}
                className="on-dusk-link inline-flex min-h-11 items-center transition-colors hover:text-cream"
              />
            ))}
            <span>{footer.copyright}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
