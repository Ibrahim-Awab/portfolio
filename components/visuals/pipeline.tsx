import { cn } from "@/lib/utils";

type Step = { step: string; detail: string };

type PipelineProps = {
  steps: readonly Step[];
  label: string;
  tone?: "accent" | "amber";
  /** "responsive" runs left-to-right from the lg breakpoint; "vertical" always stacks. */
  orientation?: "responsive" | "vertical";
  className?: string;
};

/** A flow of processing steps joined by dashed connectors. */
export function Pipeline({ steps, label, tone = "accent", orientation = "responsive", className }: PipelineProps) {
  const h = orientation === "responsive";
  const color = tone === "amber" ? "text-amber" : "text-primary";
  return (
    <ol aria-label={label} className={cn("relative grid gap-3", h && "lg:auto-cols-fr lg:grid-flow-col lg:gap-0", className)}>
      {steps.map((s, i) => (
        <li key={s.step} className={cn("relative flex items-stretch", h && "lg:flex-col")}>
          {i < steps.length - 1 ? (
            <span
              aria-hidden
              className={cn(
                "pointer-events-none absolute top-10 left-5 h-3 border-l border-dashed opacity-50",
                h && "lg:top-5 lg:left-[calc(50%+1.25rem)] lg:h-0 lg:w-[calc(100%-2.5rem)] lg:border-t lg:border-l-0",
                tone === "amber" ? "border-amber" : "border-primary",
              )}
            />
          ) : null}
          <div className={cn("flex items-center gap-3", h && "lg:flex-col lg:items-center lg:gap-2 lg:px-1 lg:text-center")}>
            <span
              className={cn(
                "relative z-10 grid size-10 shrink-0 place-items-center rounded-lg border bg-surface-2 font-mono text-[11px]",
                tone === "amber" ? "border-amber/30" : "border-primary/30",
                color,
              )}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="min-w-0">
              <p className="text-sm font-medium text-foreground">{s.step}</p>
              <p className="font-mono text-[11px] leading-snug text-subtle">{s.detail}</p>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
