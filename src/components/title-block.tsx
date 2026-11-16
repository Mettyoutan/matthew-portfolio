import type { TitleRow } from "@/content/site";

type TitleBlockProps = {
  heading: string;
  rows: ReadonlyArray<TitleRow>;
  revision: string;
};

export function TitleBlock({ heading, rows, revision }: TitleBlockProps) {
  return (
    <aside
      aria-label={heading}
      className="border border-graphite/35 bg-vellum"
    >
      <div className="flex items-center justify-between border-b border-graphite/25 px-3 py-2">
        <span className="mono-label text-graphite-soft">{heading}</span>
        <span className="mono-label -rotate-2 border border-revision px-1.5 py-0.5 text-revision">
          Rev {revision}
        </span>
      </div>
      <dl>
        {rows.map((row) => (
          <div
            key={row.label}
            className="grid grid-cols-[4.5rem_minmax(0,1fr)] items-baseline gap-3 border-b border-graphite/15 px-3 py-2 last:border-b-0"
          >
            <dt className="mono-label text-graphite-soft">{row.label}</dt>
            <dd className="text-right text-xs leading-snug text-graphite">
              {row.shortValue ? (
                <>
                  <span className="lg:hidden">{row.shortValue}</span>
                  <span className="hidden lg:inline">{row.value}</span>
                </>
              ) : (
                row.value
              )}
            </dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}
