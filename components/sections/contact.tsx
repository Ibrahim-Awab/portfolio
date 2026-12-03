import { ArrowUpRight, Download, Mail, Phone } from "lucide-react";
import type { SiteContent } from "@/content/schema";
import { cvFileName, displayHost, phoneHref } from "@/lib/site";
import { LinkButton } from "@/components/ui/link-button";
import { CopyButton } from "@/components/ui/copy-button";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";

/** "https://www.linkedin.com/in/ibrahim-awab/" -> "in/ibrahim-awab" */
function profilePath(url: string) {
  try {
    return new URL(url).pathname.replace(/^\/|\/$/g, "") || displayHost(url);
  } catch {
    return url;
  }
}

type ContactProps = { profile: SiteContent["profile"]; contact: SiteContent["contact"] };

export function Contact({ profile, contact }: ContactProps) {
  const channels = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: Mail, copy: true, external: false },
    { label: "Phone", value: profile.phone, href: phoneHref(profile.phone), icon: Phone, copy: true, external: false },
    { label: "LinkedIn", value: profilePath(profile.linkedin), href: profile.linkedin, icon: LinkedinIcon, copy: false, external: true },
    { label: "GitHub", value: profilePath(profile.github), href: profile.github, icon: GithubIcon, copy: false, external: true },
  ].filter((c) => c.value && c.href);

  return (
    <section id="contact" aria-labelledby="contact-title" className="cv-auto relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[-30%] left-1/2 -z-10 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(94_234_212/0.10),transparent)]"
      />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-xs text-primary">
            <span className="text-subtle">{"// "}</span>06 — {contact.eyebrow}
          </p>
          <h2 id="contact-title" className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
            <span className="text-gradient block">{contact.headingLine1}</span>
            <span className="block text-foreground">{contact.headingLine2}</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
            {contact.text}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <LinkButton href={`mailto:${profile.email}`} variant="primary">
              <Mail aria-hidden />
              Email Me
            </LinkButton>
            <LinkButton href={profile.cv} download={cvFileName(profile.name)}>
              <Download aria-hidden />
              Download CV
            </LinkButton>
          </div>
        </Reveal>

        <ul className="mx-auto mt-14 grid max-w-4xl gap-3 sm:grid-cols-2">
          {channels.map(({ label, value, href, icon: Icon, copy, external }, i) => (
            <Reveal as="li" key={label} delay={i * 70} className="surface-card group flex items-center gap-2 p-2 pr-3 transition-colors hover:border-primary/30">
              <a
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="flex min-w-0 flex-1 items-center gap-4 rounded-lg p-3"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-lg border border-border bg-surface-2 text-primary">
                  <Icon className="size-5" aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-[11px] text-subtle">{label}</span>
                  <span className="block truncate text-[15px] text-foreground">{value}</span>
                </span>
                <ArrowUpRight
                  className="ml-auto size-4 shrink-0 text-subtle transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                  aria-hidden
                />
              </a>
              {copy ? <CopyButton value={value} label={label.toLowerCase()} /> : null}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
