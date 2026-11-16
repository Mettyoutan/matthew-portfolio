import { links } from "@/content/site";

export function ContactLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-x-4 gap-y-1 ${className}`}>
      <a
        href={links.github}
        target="_blank"
        rel="noreferrer"
        className="mono-label inline-flex items-center gap-1 text-graphite-soft transition-colors hover:text-graphite"
      >
        {links.githubLabel}
        <svg
          width="10"
          height="10"
          viewBox="0 0 10 10"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M3 7 7 3M4 3h3v3"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>
      </a>
      <a
        href={links.email}
        className="mono-label normal-case text-graphite-soft underline decoration-graphite-soft/40 decoration-1 underline-offset-4 transition-colors hover:text-graphite hover:decoration-revision"
      >
        {links.emailLabel}
      </a>
    </div>
  );
}
