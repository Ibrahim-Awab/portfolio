import { ExternalLink, Timer } from "lucide-react";
import type { SiteContent } from "@/content/schema";
import { LinkButton } from "@/components/ui/link-button";
import { TechList } from "@/components/ui/tech-badge";
import { Reveal } from "@/components/ui/reveal";
import { Pipeline } from "@/components/visuals/pipeline";
import { ScreenshotViewer } from "./screenshot-viewer";
import { FeatureList, ProjectEyebrow, SubHeading } from "./project-parts";

/** Engineering-first layout: the sync pipeline leads, the storefront supports. */
export function BuywakeworksShowcase({ data: buywakeworks, index }: { data: SiteContent["projects"]["buywakeworks"]; index: string }) {
  return (
    <Reveal as="article" aria-labelledby="bww-title" className="surface-card overflow-hidden">
      <div className="grid lg:grid-cols-[1fr_1.2fr]">
        <div className="flex flex-col gap-7 p-6 sm:p-8">
          <div>
            <ProjectEyebrow index={index} category={buywakeworks.category} />
            <h3 id="bww-title" className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {buywakeworks.name}
            </h3>
            <p className="mt-1 text-muted-foreground">{buywakeworks.tagline}</p>
          </div>
          <p className="text-[15px] leading-relaxed text-muted-foreground">{buywakeworks.overview}</p>

          <div className="rounded-xl border border-amber/20 bg-amber/[0.04] p-5">
            <div className="flex items-center justify-between gap-3">
              <SubHeading>Product sync pipeline</SubHeading>
              {buywakeworks.scheduleLabel ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber/30 px-2 py-0.5 font-mono text-[10px] text-amber">
                  <Timer className="size-3" aria-hidden />
                  {buywakeworks.scheduleLabel}
                </span>
              ) : null}
            </div>
            <Pipeline steps={buywakeworks.flow} label="Dockmaster to Shopify sync pipeline" tone="amber" orientation="vertical" className="mt-5" />
          </div>
        </div>

        <div className="flex flex-col gap-7 border-t border-border bg-black/20 p-6 sm:p-8 lg:border-t-0 lg:border-l">
          {buywakeworks.screenshots.length ? <ScreenshotViewer screenshots={buywakeworks.screenshots} label="BuyWakeWorks pages" sizes="(min-width: 1024px) 50vw, 100vw" /> : null}
          <div>
            <SubHeading>Key contributions</SubHeading>
            <FeatureList items={buywakeworks.contributions} label="BuyWakeWorks contributions" columns={2} className="mt-3" />
          </div>
          <div className="mt-auto flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <TechList items={buywakeworks.stack} label="BuyWakeWorks technology stack" />
            {buywakeworks.liveUrl ? (
              <LinkButton href={buywakeworks.liveUrl} external size="sm" className="self-start">
                Live Store
                <ExternalLink aria-hidden />
              </LinkButton>
            ) : null}
          </div>
        </div>
      </div>
    </Reveal>
  );
}
