import { cn } from "@/lib/utils";

const variants = {
  primary:
    "bg-primary text-primary-foreground hover:bg-[#7ff0de] shadow-[0_0_0_1px_rgb(94_234_212/0.4),0_8px_30px_-8px_rgb(94_234_212/0.45)]",
  outline: "border border-border-strong bg-white/[0.03] text-foreground hover:bg-white/[0.07] hover:border-white/25",
  ghost: "text-muted-foreground hover:text-foreground hover:bg-white/[0.05]",
} as const;

const sizes = {
  sm: "h-9 px-3.5 text-sm gap-1.5",
  md: "h-11 px-5 text-sm gap-2",
  icon: "size-10",
} as const;

export type LinkButtonProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  external?: boolean;
};

/** An anchor styled as a button. External links open in a new tab safely. */
export function LinkButton({ variant = "outline", size = "md", external, className, children, ...props }: LinkButtonProps) {
  return (
    <a
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-lg font-medium whitespace-nowrap transition-all duration-200 active:translate-y-px [&_svg]:size-4 [&_svg]:shrink-0",
        variants[variant],
        sizes[size],
        className,
      )}
    >
      {children}
    </a>
  );
}
