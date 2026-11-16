export function ConstructionGrid({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`construction-grid pointer-events-none absolute inset-0 ${className}`}
    />
  );
}
