import { cn } from "@/lib/utils";

export function TechBadge({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-border bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] leading-none text-muted-foreground",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function TechList({ items, className, label = "Technology stack" }: { items: readonly string[]; className?: string; label?: string }) {
  return (
    <ul aria-label={label} className={cn("flex flex-wrap gap-1.5", className)}>
      {items.map((item, i) => (
        <li key={i}>
          <TechBadge>{item}</TechBadge>
        </li>
      ))}
    </ul>
  );
}
