import type { SiteContent } from "@/content/schema";
import { AccentText } from "@/components/ui/accent-text";
import { SectionHeading } from "@/components/ui/section-heading";
import { DocqaShowcase } from "@/components/projects/docqa-showcase";
import { MarineGallery } from "@/components/projects/marine-gallery";
import { BuywakeworksShowcase } from "@/components/projects/buywakeworks-showcase";
import { ToursbaytShowcase } from "@/components/projects/toursbayt-showcase";
import { ShopifyThemesPanel } from "@/components/projects/shopify-themes-panel";

export function Projects({ data }: { data: SiteContent["projects"] }) {
  // Number the visible projects in order, so hiding one never leaves a gap.
  const order = (["docqa", "marine", "buywakeworks", "toursbayt", "shopifyThemes"] as const).filter((k) => data[k].visible);
  const index = (k: (typeof order)[number]) => String(order.indexOf(k) + 1).padStart(2, "0");

  return (
    <section id="projects" aria-labelledby="projects-title" className="cv-auto [contain-intrinsic-size:auto_6000px] relative py-24 sm:py-32">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border-strong to-transparent" />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="projects-title"
          index="04"
          eyebrow={data.eyebrow}
          title={<AccentText text={data.title} />}
          description={data.description}
        />

        <div className="mt-14 flex flex-col gap-10 sm:gap-14">
          {data.docqa.visible ? <DocqaShowcase data={data.docqa} index={index("docqa")} /> : null}
          {data.marine.visible && data.marine.sites.length ? <MarineGallery data={data.marine} index={index("marine")} /> : null}
          {data.buywakeworks.visible ? <BuywakeworksShowcase data={data.buywakeworks} index={index("buywakeworks")} /> : null}
          {data.toursbayt.visible ? <ToursbaytShowcase data={data.toursbayt} index={index("toursbayt")} /> : null}
          {data.shopifyThemes.visible ? <ShopifyThemesPanel data={data.shopifyThemes} index={index("shopifyThemes")} /> : null}
        </div>
      </div>
    </section>
  );
}
