"use client";

import { MessageSquare } from "lucide-react";
import { navLinks } from "@/lib/site";
import { LinkButton } from "@/components/ui/link-button";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

type MobileMenuProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  active: string;
  github: string;
  linkedin: string;
};

/** Slide-over navigation for small screens. Loaded on first open. */
export default function MobileMenu({ open, onOpenChange, active, github, linkedin }: MobileMenuProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-[82%] max-w-xs border-border bg-surface p-6">
        <SheetTitle className="font-mono text-xs text-primary">{"// navigation"}</SheetTitle>
        <SheetDescription className="sr-only">Jump to a section of the page</SheetDescription>
        <ul className="mt-6 flex flex-col gap-1">
          {navLinks.map((link) => (
            <li key={link.id}>
              <SheetClose
                render={
                  <a
                    href={`#${link.id}`}
                    aria-current={active === link.id ? "location" : undefined}
                    className={cn(
                      "block rounded-lg px-3 py-3 text-base transition-colors",
                      active === link.id ? "bg-white/5 text-foreground" : "text-muted-foreground hover:text-foreground",
                    )}
                  />
                }
              >
                {link.label}
              </SheetClose>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-col gap-3">
          <SheetClose render={<LinkButton href="#contact" variant="primary" />}>
            <MessageSquare aria-hidden />
            Let&apos;s Talk
          </SheetClose>
          <div className="flex gap-2">
            <LinkButton href={github} external size="icon" aria-label="GitHub profile">
              <GithubIcon />
            </LinkButton>
            <LinkButton href={linkedin} external size="icon" aria-label="LinkedIn profile">
              <LinkedinIcon />
            </LinkButton>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
