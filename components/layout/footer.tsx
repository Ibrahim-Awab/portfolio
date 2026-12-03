import { ArrowUp, Mail } from "lucide-react";
import type { SiteContent } from "@/content/schema";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";

/** The year is fixed when the page is built (Cache Components disallow uncached time reads). */
async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer({ profile }: { profile: SiteContent["profile"] }) {
  const year = await currentYear();
  const socials = [
    { href: profile.github, label: "GitHub", icon: GithubIcon, external: true },
    { href: profile.linkedin, label: "LinkedIn", icon: LinkedinIcon, external: true },
    { href: `mailto:${profile.email}`, label: "Email", icon: Mail, external: false },
  ].filter((s) => s.href);

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="text-sm font-semibold text-foreground">{profile.name}</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {profile.title} · {profile.subtitle}
          </p>
          <p className="mt-4 font-mono text-xs text-subtle">
            © {year} {profile.name}. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <ul className="flex items-center gap-1" aria-label="Social links">
            {socials.map(({ href, label, icon: Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="grid size-10 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
                >
                  <Icon className="size-4" />
                </a>
              </li>
            ))}
          </ul>
          <span aria-hidden className="mx-2 h-6 w-px bg-border" />
          <a
            href="#home"
            className="inline-flex items-center gap-2 rounded-lg border border-border px-3.5 py-2 text-sm text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
          >
            <ArrowUp className="size-4" aria-hidden />
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
