type DimensionLineProps = {
  label: string;
  animate?: boolean;
  className?: string;
};

export function DimensionLine({
  label,
  animate = false,
  className = "",
}: DimensionLineProps) {
  return (
    <div className={`relative ${className}`} aria-hidden="true">
      <div className="relative h-px w-full">
        <span
          className={`absolute inset-0 bg-graphite/70 ${animate ? "draw-x" : ""}`}
        />
        <span className="absolute -top-[5px] left-0 h-[11px] w-px bg-graphite" />
        <span className="absolute -top-[5px] right-0 h-[11px] w-px bg-graphite" />
      </div>
      <span className="mono-label absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap bg-vellum px-3 text-graphite-soft">
        {label}
      </span>
    </div>
  );
}
