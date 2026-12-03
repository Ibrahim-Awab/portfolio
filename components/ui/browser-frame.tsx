import { Lock } from "lucide-react";
import { cn } from "@/lib/utils";

type BrowserFrameProps = {
  url: string;
  children: React.ReactNode;
  className?: string;
};

/** Minimal browser chrome around a real screenshot, showing the page's actual address. */
export function BrowserFrame({ url, children, className }: BrowserFrameProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-border-strong bg-surface-2 shadow-[0_30px_80px_-30px_rgb(0_0_0/0.8)]",
        className,
      )}
    >
      <div className="flex items-center gap-3 border-b border-border bg-[#14171c] px-3.5 py-2.5">
        <div className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-[#ff5f57]/80" />
          <span className="size-2.5 rounded-full bg-[#febc2e]/80" />
          <span className="size-2.5 rounded-full bg-[#28c840]/80" />
        </div>
        <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-md bg-black/30 px-2.5 py-1 font-mono text-[11px] text-subtle">
          <Lock className="size-3 shrink-0" aria-hidden />
          <span className="truncate">{url}</span>
        </div>
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}
