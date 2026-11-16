import Image from "next/image";

type DetailCalloutProps = {
  src: string;
  alt: string;
  label: string;
  shortLabel: string;
  caption: string;
  priority?: boolean;
};

export function DetailCallout({
  src,
  alt,
  label,
  shortLabel,
  caption,
  priority = false,
}: DetailCalloutProps) {
  return (
    <figure className="w-full">
      <div className="flex items-center justify-end gap-3 pb-0">
        <span className="mono-label text-graphite-soft">
          <span className="whitespace-nowrap lg:hidden">{shortLabel}</span>
          <span className="hidden whitespace-nowrap lg:inline">{label}</span>
        </span>
        <span className="h-px w-8 bg-graphite" aria-hidden="true" />
        <span className="h-1.5 w-1.5 bg-revision" aria-hidden="true" />
      </div>
      <div className="ml-auto h-4 w-px bg-graphite" aria-hidden="true" />
      <div className="border border-graphite/40 bg-vellum-deep p-2">
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src={src}
            alt={alt}
            width={800}
            height={1000}
            priority={priority}
            sizes="(min-width: 1024px) 24vw, 30vw"
            className="h-full w-full object-cover grayscale contrast-[1.06]"
          />
        </div>
      </div>
      <figcaption className="mono-label pt-2 text-graphite-soft">
        {caption}
      </figcaption>
    </figure>
  );
}
