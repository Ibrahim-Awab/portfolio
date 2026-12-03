import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

/** Small mono label above a project title: "01 · AI Engineering". */
export function ProjectEyebrow({ index, category, className }: { index: string; category: string; className?: string }) {
  return (
    <p className={cn("font-mono text-xs text-subtle", className)}>
      <span className="text-primary">{index}</span>
      <span className="mx-2" aria-hidden>
        ·
      </span>
      {category}
    </p>
  );
}

export function FeatureList({
  items,
  label,
  columns = 1,
  className,
}: {
  items: readonly string[];
  label: string;
  columns?: 1 | 2;
  className?: string;
}) {
  return (
    <ul aria-label={label} className={cn("grid gap-2.5", columns === 2 && "sm:grid-cols-2 sm:gap-x-6", className)}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/90">
          <Check className="mt-1 size-3.5 shrink-0 text-primary" aria-hidden />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function SubHeading({ children }: { children: React.ReactNode }) {
  return <h4 className="font-mono text-[11px] tracking-wide text-subtle uppercase">{children}</h4>;
}
