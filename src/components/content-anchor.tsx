import type { ContentLink } from "@/content/site";

type ContentAnchorProps = {
  link: ContentLink;
  className?: string;
};

export function ContentAnchor({ link, className }: ContentAnchorProps) {
  return (
    <a
      href={link.href}
      {...(link.external
        ? { target: "_blank", rel: "noreferrer" }
        : undefined)}
      className={className}
    >
      {link.label}
    </a>
  );
}
