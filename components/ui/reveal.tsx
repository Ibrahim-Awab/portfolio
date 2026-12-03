"use client";

import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useInView } from "@/lib/use-in-view";

type RevealProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode;
  as?: ElementType;
  delay?: number;
};

/** Fades and lifts its content into place the first time it scrolls into view. */
export function Reveal({ children, as: Tag = "div", delay = 0, className, style, ...rest }: RevealProps) {
  const { ref, inView } = useInView<HTMLElement>();
  return (
    <Tag
      ref={ref}
      {...rest}
      data-visible={inView}
      style={{ ...style, "--reveal-delay": `${delay}ms` } as React.CSSProperties}
      className={cn("reveal", className)}
    >
      {children}
    </Tag>
  );
}
