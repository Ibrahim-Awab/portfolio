import { SectionHeading } from "@/components/ui/section-heading";
import { DocqaShowcase } from "@/components/projects/docqa-showcase";
import { MarineGallery } from "@/components/projects/marine-gallery";
import { BuywakeworksShowcase } from "@/components/projects/buywakeworks-showcase";
import { ToursbaytShowcase } from "@/components/projects/toursbayt-showcase";
import { ShopifyThemesPanel } from "@/components/projects/shopify-themes-panel";

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="cv-auto [contain-intrinsic-size:auto_6000px] relative py-24 sm:py-32">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border-strong to-transparent" />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="projects-title"
          index="04"
          eyebrow="featured work"
          title="Real systems, in production"
          description="A RAG application, a multi-site dealership platform, an e-commerce sync engine and an ERP build. Every screenshot below is from the live product."
        />

        <div className="mt-14 flex flex-col gap-10 sm:gap-14">
          <DocqaShowcase />
          <MarineGallery />
          <BuywakeworksShowcase />
          <ToursbaytShowcase />
          <ShopifyThemesPanel />
        </div>
      </div>
    </section>
  );
}
