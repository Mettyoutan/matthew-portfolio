import type { ReactNode } from "react";
import type { ContentLink } from "@/content/site";

type ContentAnchorProps = {
  link: ContentLink;
  className?: string;
  children?: ReactNode;
};

export function ContentAnchor({
  link,
  className,
  children,
}: ContentAnchorProps) {
  return (
    <a
      href={link.href}
      {...(link.external
        ? { target: "_blank", rel: "noreferrer" }
        : undefined)}
      className={className}
    >
      {children ?? link.label}
    </a>
  );
}
