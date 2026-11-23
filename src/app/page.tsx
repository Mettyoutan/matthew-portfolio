import { Hero } from "@/components/hero";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { accessibility } from "@/content/site";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-paper"
      >
        {accessibility.skipLink}
      </a>

      <div className="flex min-h-svh flex-col">
        <SiteHeader />

        <main
          id="main"
          tabIndex={-1}
          className="shell flex flex-1 flex-col focus:outline-none"
        >
          <Hero />
        </main>
      </div>

      <SiteFooter />
    </>
  );
}
