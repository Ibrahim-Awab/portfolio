/** Shared form styles for the admin, matching the site's dark tokens. */
export const inputClass =
  "w-full rounded-lg border border-border bg-black/30 px-3 py-2 text-sm text-foreground placeholder:text-subtle transition-colors hover:border-border-strong focus:border-primary/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring/40";

export const buttonClass = {
  primary:
    "inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-primary px-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-[#7ff0de] disabled:opacity-50 [&_svg]:size-4",
  outline:
    "inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-border-strong bg-white/[0.03] px-3.5 text-sm text-foreground transition-colors hover:bg-white/[0.07] disabled:opacity-50 [&_svg]:size-4",
  ghost:
    "inline-flex h-9 items-center justify-center gap-1.5 rounded-lg px-3 text-sm text-muted-foreground transition-colors hover:bg-white/[0.05] hover:text-foreground disabled:opacity-40 [&_svg]:size-4",
  icon: "grid size-8 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground disabled:pointer-events-none disabled:opacity-30 [&_svg]:size-4",
} as const;
