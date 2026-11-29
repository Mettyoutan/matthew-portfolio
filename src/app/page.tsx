import { Contact } from "@/components/contact";
import { Hero } from "@/components/hero";
import { PortfolioSections } from "@/components/portfolio-sections";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { accessibility } from "@/content/site";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:flex focus:min-h-11 focus:items-center focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-paper"
      >
        {accessibility.skipLink}
      </a>

      <div className="relative">
        <SiteHeader />

        <main id="main" tabIndex={-1} className="focus:outline-none">
          <Hero />
          <PortfolioSections />
          <Contact />
        </main>

        <SiteFooter />
      </div>
    </>
  );
}
