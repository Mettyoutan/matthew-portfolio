import { ContentAnchor } from "@/components/content-anchor";
import { SocialIcon } from "@/components/icons";
import { contact, labels } from "@/content/site";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="scroll-mt-6 bg-dusk text-cream"
    >
      <div className="shell py-24 lg:py-32">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <h2
              id="contact-title"
              className="max-w-contact text-balance font-display text-h2 font-bold tracking-h2"
            >
              {contact.heading}
            </h2>
            <p className="mt-6 max-w-copy text-body-lg text-dusk-muted">
              {contact.body}
            </p>
          </div>

          <div className="lg:col-span-5">
            <p className="text-label font-medium uppercase tracking-label text-dusk-muted">
              {labels.email}
            </p>
            <a
              href={contact.emailHref}
              className="mt-3 inline-flex min-h-11 items-center font-display text-h3 font-bold tracking-h3 text-cream underline decoration-ochre/70 decoration-1 underline-offset-4 transition-colors hover:text-ochre"
            >
              {contact.email}
            </a>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-1">
              {contact.links.map((link) => (
                <li key={link.href}>
                  <ContentAnchor
                    link={link}
                    className="inline-flex min-h-11 items-center gap-2 text-ui font-medium text-cream transition-colors hover:text-ochre"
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
