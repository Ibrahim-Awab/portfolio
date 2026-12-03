import type { SiteContent } from "@/content/schema";
import { TechList } from "@/components/ui/tech-badge";
import { Reveal } from "@/components/ui/reveal";
import { Pipeline } from "@/components/visuals/pipeline";
import { FeatureList, ProjectEyebrow, SubHeading } from "./project-parts";

/**
 * Text-led panel: these stores aren't named publicly, so the process is the
 * visual rather than screenshots.
 */
export function ShopifyThemesPanel({ data: shopifyThemes, index }: { data: SiteContent["projects"]["shopifyThemes"]; index: string }) {
  return (
    <Reveal
      as="article"
      aria-labelledby="themes-title"
      className="relative overflow-hidden rounded-2xl border border-dashed border-border-strong p-6 sm:p-8"
    >
      <div aria-hidden className="bg-dot-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative grid gap-10 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <ProjectEyebrow index={index} category={shopifyThemes.category} />
          <h3 id="themes-title" className="mt-3 text-2xl font-semibold tracking-tight text-foreground">
            {shopifyThemes.name}
          </h3>
          <p className="mt-1 text-muted-foreground">{shopifyThemes.tagline}</p>
          <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground">{shopifyThemes.overview}</p>
          <TechList items={shopifyThemes.stack} label="Shopify theme technology stack" className="mt-6" />
        </div>
        <div className="flex flex-col gap-8">
          <div>
            <SubHeading>Workflow</SubHeading>
            <Pipeline steps={shopifyThemes.workflow} label="Figma to Shopify workflow" className="mt-5" />
          </div>
          <div>
            <SubHeading>Key contributions</SubHeading>
            <FeatureList items={shopifyThemes.contributions} label="Shopify theme contributions" columns={2} className="mt-3" />
          </div>
        </div>
      </div>
    </Reveal>
  );
}
