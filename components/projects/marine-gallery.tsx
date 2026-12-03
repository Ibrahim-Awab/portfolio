"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { SiteContent } from "@/content/schema";
import { displayHost, isLocalUpload } from "@/lib/site";
import { TechList } from "@/components/ui/tech-badge";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";
import { ScreenshotViewer } from "./screenshot-viewer";
import { FeatureList, ProjectEyebrow, SubHeading } from "./project-parts";

/** One client engagement, three production sites: a site picker drives the gallery. */
export function MarineGallery({ data: marine, index }: { data: SiteContent["projects"]["marine"]; index: string }) {
  const [siteIndex, setSiteIndex] = useState(0);
  const site = marine.sites[Math.min(siteIndex, marine.sites.length - 1)];

  return (
    <Reveal as="article" aria-labelledby="marine-title" className="surface-card overflow-clip">
      <div className="grid lg:grid-cols-[1fr_1.5fr]">
        {/* Story */}
        <div className="flex flex-col gap-7 border-b border-border p-6 sm:p-8 lg:border-r lg:border-b-0">
          <div>
            <ProjectEyebrow index={index} category={marine.category} />
            <h3 id="marine-title" className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {marine.name}
            </h3>
            <p className="mt-1 text-muted-foreground">{marine.tagline}</p>
          </div>
          <p className="text-[15px] leading-relaxed text-muted-foreground">{marine.overview}</p>
          <div>
            <SubHeading>Key contributions</SubHeading>
            <FeatureList items={marine.contributions} label="Marine platform contributions" className="mt-3" />
          </div>
          <div>
            <SubHeading>Live sites</SubHeading>
            <ul className="mt-3 divide-y divide-border rounded-lg border border-border">
              {marine.sites.map((s, i) => (
                <li key={i}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 px-3.5 py-2.5 text-sm transition-colors hover:bg-white/[0.03]"
                  >
                    <span className="text-foreground">{s.name}</span>
                    <span className="flex items-center gap-1 font-mono text-[11px] text-subtle group-hover:text-primary">
                      {displayHost(s.url)}
                      <ArrowUpRight className="size-3.5" aria-hidden />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <TechList items={marine.stack} label="Marine platform technology stack" className="mt-auto" />
        </div>

        {/* Gallery */}
        <div className="bg-black/20 p-6 sm:p-8">
          <div className="flex flex-col gap-5 lg:sticky lg:top-24">
          <div role="radiogroup" aria-label="Choose a dealership website" className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {marine.sites.map((s, i) => {
              const selected = i === siteIndex;
              return (
                <button
                  key={i}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setSiteIndex(i)}
                  className={cn(
                    "group overflow-hidden rounded-lg border text-left transition-all",
                    selected ? "border-primary/50 ring-1 ring-primary/30" : "border-border opacity-70 hover:border-border-strong hover:opacity-100",
                  )}
                >
                  <span className="relative block aspect-[16/9] overflow-hidden bg-black/40">
                    {s.screenshots[0]?.src ? (
                      <Image
                        src={s.screenshots[0].src}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 200px, 30vw"
                        unoptimized={isLocalUpload(s.screenshots[0].src)}
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : null}
                  </span>
                  <span className="block px-2.5 py-2">
                    <span className="block truncate text-xs font-medium text-foreground">{s.name}</span>
                    <span className="block truncate font-mono text-[10px] text-subtle">{s.location}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <ScreenshotViewer
            key={siteIndex}
            screenshots={site.screenshots}
            label={`${site.name} pages`}
            sizes="(min-width: 1024px) 55vw, 100vw"
          />

          <a
            href={site.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 self-start text-sm text-primary underline-offset-4 hover:underline"
          >
            Visit {site.name}
            <ArrowUpRight className="size-4" aria-hidden />
          </a>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
