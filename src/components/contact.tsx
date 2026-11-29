"use client";

import { useState } from "react";
import { ContentAnchor } from "@/components/content-anchor";
import { CheckIcon, CopyIcon, SocialIcon } from "@/components/icons";
import { accessibility, contact, labels } from "@/content/site";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts; mailto link remains active.
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="dusk-atmosphere scroll-mt-16 text-cream"
    >
      <div className="shell py-24 lg:py-32">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <h2
              id="contact-title"
              className="max-w-contact font-display text-h2 font-bold tracking-h2 text-cream"
            >
              {contact.heading}
            </h2>
            <p className="mt-6 max-w-copy text-body-lg text-dusk-muted">
              {contact.body}
            </p>
          </div>

          <div className="lg:col-span-5">
            <p className="font-mono text-label font-medium uppercase tracking-label text-dusk-muted">
              {labels.email}
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-3">
              <a
                href={contact.emailHref}
                className="on-dusk-link inline-flex min-h-11 items-center font-display text-h3 font-bold tracking-h3 text-cream underline decoration-ochre/80 decoration-1 underline-offset-4 transition-colors hover:text-ochre"
              >
                {contact.email}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={accessibility.copyEmailLabel}
                className="on-dusk-link inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-cream/25 bg-dusk-elevated px-4 py-1.5 text-meta font-medium text-cream transition-colors hover:border-ochre hover:text-ochre"
              >
                {copied ? (
                  <>
                    <CheckIcon className="size-3.5 text-status-ok-dark" />
                    <span className="text-status-ok-dark">{labels.copied}</span>
                  </>
                ) : (
                  <>
                    <CopyIcon className="size-3.5" />
                    <span>{labels.copyEmail}</span>
                  </>
                )}
              </button>
            </div>

            <span role="status" aria-live="polite" className="sr-only">
              {copied ? accessibility.copiedAnnouncement : ""}
            </span>

            <ul className="mt-8 flex flex-wrap gap-3">
              {contact.links.map((link) => (
                <li key={link.href}>
                  <ContentAnchor
                    link={link}
                    className="on-dusk-link inline-flex min-h-11 items-center gap-2 rounded-full border border-cream/20 bg-dusk-elevated/70 px-4 py-2 text-ui font-medium text-cream transition-colors hover:border-ochre hover:text-ochre"
                  >
                    <SocialIcon icon={link.icon} className="size-4" />
                    <span>{link.label}</span>
                  </ContentAnchor>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
