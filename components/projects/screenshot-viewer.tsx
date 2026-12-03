"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { useId, useState } from "react";
import { Expand } from "lucide-react";
import type { Screenshot } from "@/content/schema";
import { isLocalUpload } from "@/lib/site";
import { BrowserFrame } from "@/components/ui/browser-frame";
import { cn } from "@/lib/utils";

// The dialog code is only needed once someone enlarges a screenshot.
const ScreenshotLightbox = dynamic(() => import("./screenshot-lightbox"), { ssr: false });

type ScreenshotViewerProps = {
  screenshots: readonly Screenshot[];
  /** Accessible name for the tab list, e.g. "DocQA screens". */
  label: string;
  preload?: boolean;
  sizes?: string;
  className?: string;
  tabsPosition?: "top" | "bottom";
};

export function ScreenshotViewer({
  screenshots: all,
  label,
  preload = false,
  sizes = "(min-width: 1024px) 60vw, 100vw",
  className,
  tabsPosition = "bottom",
}: ScreenshotViewerProps) {
  // Entries without an image (e.g. a half-filled one in the admin) are skipped.
  const screenshots = all.filter((s) => s.src);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  // Keep the lightbox mounted after first use so its close animation can run.
  const [lightboxLoaded, setLightboxLoaded] = useState(false);
  const openLightbox = () => {
    setLightboxLoaded(true);
    setOpen(true);
  };
  const baseId = useId();
  const current = screenshots[Math.min(active, screenshots.length - 1)];
  if (!current) return null;

  const tabs =
    screenshots.length > 1 ? (
      <div role="tablist" aria-label={label} className="flex flex-wrap gap-1.5">
        {screenshots.map((shot, i) => {
          const selected = i === active;
          return (
            <button
              key={i}
              type="button"
              role="tab"
              id={`${baseId}-tab-${i}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => {
                if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
                e.preventDefault();
                const next = (i + (e.key === "ArrowRight" ? 1 : -1) + screenshots.length) % screenshots.length;
                setActive(next);
                document.getElementById(`${baseId}-tab-${next}`)?.focus();
              }}
              className={cn(
                "rounded-md border px-3 py-1.5 font-mono text-[11px] transition-colors",
                selected
                  ? "border-primary/40 bg-primary/10 text-primary"
                  : "border-border bg-white/[0.02] text-muted-foreground hover:border-border-strong hover:text-foreground",
              )}
            >
              {shot.label}
            </button>
          );
        })}
      </div>
    ) : null;

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      {tabsPosition === "top" ? tabs : null}

      <div
        id={`${baseId}-panel`}
        role={screenshots.length > 1 ? "tabpanel" : undefined}
        aria-labelledby={screenshots.length > 1 ? `${baseId}-tab-${active}` : undefined}
      >
        <BrowserFrame url={current.url}>
          <button
            type="button"
            onClick={openLightbox}
            className="group relative block aspect-[16/10] w-full overflow-hidden bg-black/40 text-left"
            aria-label={`Enlarge screenshot: ${current.alt}`}
          >
            <Image
              key={current.src}
              src={current.src}
              alt={current.alt}
              fill
              preload={preload}
              sizes={sizes}
              unoptimized={isLocalUpload(current.src)}
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02] motion-safe:animate-in motion-safe:fade-in-0"
            />
            <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-black/60 px-2.5 py-1.5 font-mono text-[11px] text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              <Expand className="size-3" aria-hidden />
              {current.fullSrc ? "View full page" : "Enlarge"}
            </span>
          </button>
        </BrowserFrame>
      </div>

      {tabsPosition === "bottom" ? tabs : null}

      {lightboxLoaded ? <ScreenshotLightbox shot={current} open={open} onOpenChange={setOpen} /> : null}
    </div>
  );
}
