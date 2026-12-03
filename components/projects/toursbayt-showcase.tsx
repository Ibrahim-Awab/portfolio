import { ExternalLink, Info } from "lucide-react";
import { toursbayt } from "@/content/projects";
import { LinkButton } from "@/components/ui/link-button";
import { TechList } from "@/components/ui/tech-badge";
import { Reveal } from "@/components/ui/reveal";
import { ScreenshotViewer } from "./screenshot-viewer";
import { FeatureList, ProjectEyebrow, SubHeading } from "./project-parts";

/** Reversed split: product imagery leads, ERP details follow. */
export function ToursbaytShowcase() {
  return (
    <Reveal as="article" aria-labelledby="toursbayt-title" className="grid items-start gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
      <ScreenshotViewer
        screenshots={toursbayt.screenshots}
        label="ToursBayt pages"
        sizes="(min-width: 1024px) 55vw, 100vw"
        className="order-2 lg:sticky lg:top-24 lg:order-1"
      />

      <div className="order-1 flex flex-col gap-6 lg:order-2 lg:pt-2">
        <div>
          <ProjectEyebrow index="04" category="ERP & website · United Arab Emirates" />
          <h3 id="toursbayt-title" className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {toursbayt.name}
          </h3>
          <p className="mt-1 text-muted-foreground">{toursbayt.tagline}</p>
        </div>
        <p className="text-[15px] leading-relaxed text-muted-foreground">{toursbayt.overview}</p>
        <div>
          <SubHeading>Key contributions</SubHeading>
          <FeatureList items={toursbayt.contributions} label="ToursBayt contributions" className="mt-3" />
        </div>
        <p className="flex gap-2.5 rounded-lg border border-border bg-white/[0.02] p-3.5 text-sm text-muted-foreground">
          <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
          {toursbayt.note}
        </p>
        <TechList items={toursbayt.stack} label="ToursBayt technology stack" />
        <LinkButton href={toursbayt.liveUrl} external size="sm" className="self-start">
          Visit Website
          <ExternalLink aria-hidden />
        </LinkButton>
      </div>
    </Reveal>
  );
}
