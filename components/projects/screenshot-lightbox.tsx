"use client";

import Image from "next/image";
import type { Screenshot } from "@/content/schema";
import { isLocalUpload } from "@/lib/site";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

type ScreenshotLightboxProps = {
  shot: Screenshot;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

/** Enlarged screenshot; shows the full-page capture when one exists. Loaded on first open. */
export default function ScreenshotLightbox({ shot, open, onOpenChange }: ScreenshotLightboxProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] gap-3 border-border-strong bg-surface p-3 sm:max-w-6xl">
        <div className="flex items-center justify-between gap-4 pr-10">
          <DialogTitle className="truncate font-mono text-xs text-muted-foreground">{shot.url}</DialogTitle>
          <DialogDescription className="sr-only">{shot.alt}</DialogDescription>
        </div>
        <div className="max-h-[calc(92vh-4rem)] overflow-y-auto rounded-lg border border-border">
          <Image
            src={shot.fullSrc || shot.src}
            unoptimized={isLocalUpload(shot.fullSrc || shot.src)}
            alt={shot.alt}
            width={2400}
            height={0}
            // The dialog only mounts when opened, so load at once (lazy loading never fires for a 0-height box).
            loading="eager"
            sizes="(min-width: 1200px) 1150px, 95vw"
            className="h-auto w-full"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
