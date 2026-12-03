"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { Menu, MessageSquare } from "lucide-react";
import { navLinks } from "@/lib/site";
import { LinkButton } from "@/components/ui/link-button";
import { cn } from "@/lib/utils";

// Only small screens use the slide-over menu, so its dialog code loads on first tap.
const MobileMenu = dynamic(() => import("./mobile-menu"), { ssr: false });

/** Tracks which section is currently in the middle band of the viewport. */
function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

const ids = navLinks.map((l) => l.id);

type NavbarProps = { name: string; initials: string; github: string; linkedin: string };

export function Navbar({ name, initials, github, linkedin }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuLoaded, setMenuLoaded] = useState(false);
  const active = useActiveSection(ids);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled ? "border-b border-border bg-background/70 backdrop-blur-xl" : "border-b border-transparent",
      )}
    >
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <a href="#home" className="group flex items-center gap-2.5">
          <span
            aria-hidden
            className="grid size-8 place-items-center rounded-lg border border-primary/40 bg-primary/10 font-mono text-xs font-semibold text-primary transition-colors group-hover:bg-primary/20"
          >
            {initials}
          </span>
          <span className="text-sm font-semibold tracking-tight text-foreground">{name}</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                aria-current={active === link.id ? "location" : undefined}
                className={cn(
                  "relative rounded-md px-3 py-2 text-sm transition-colors",
                  active === link.id ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {link.label}
                <span
                  aria-hidden
                  className={cn(
                    "absolute inset-x-3 -bottom-px h-px bg-primary transition-opacity",
                    active === link.id ? "opacity-100" : "opacity-0",
                  )}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <LinkButton href="#contact" variant="primary" size="sm" className="hidden sm:inline-flex">
            <MessageSquare aria-hidden />
            Let&apos;s Talk
          </LinkButton>

          <button
            type="button"
            onClick={() => {
              setMenuLoaded(true);
              setMenuOpen(true);
            }}
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            className="grid size-10 place-items-center rounded-lg border border-border text-foreground hover:bg-white/5 md:hidden"
          >
            <Menu className="size-5" aria-hidden />
          </button>
          {menuLoaded ? <MobileMenu open={menuOpen} onOpenChange={setMenuOpen} active={active} github={github} linkedin={linkedin} /> : null}
        </div>
      </nav>
    </header>
  );
}
