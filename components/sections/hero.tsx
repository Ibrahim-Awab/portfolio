import { ArrowDown, Download, Mail, MapPin } from "lucide-react";
import { profile } from "@/content/profile";
import { LinkButton } from "@/components/ui/link-button";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { ArchitectureDiagram } from "@/components/visuals/architecture-diagram";

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden pt-28 pb-20 sm:pt-36 lg:pb-28">
      {/* Backdrop: dot grid plus one soft glow */}
      <div aria-hidden className="bg-dot-grid pointer-events-none absolute inset-0 -z-10" />
      <div
        aria-hidden
        className="pointer-events-none absolute top-[-20%] left-1/2 -z-10 h-[620px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(94_234_212/0.12),transparent)]"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        {/* No entrance animation here: this text is the page's largest contentful paint. */}
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-white/[0.03] px-3 py-1.5 text-xs text-muted-foreground">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full rounded-full bg-primary opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            {profile.availability}
            <span aria-hidden className="text-subtle">·</span>
            <MapPin className="size-3" aria-hidden />
            {profile.location}
          </p>

          <h1 id="hero-title" className="mt-6 text-5xl leading-[1.02] font-semibold tracking-tight sm:text-6xl lg:text-7xl">
            <span className="text-gradient">{profile.name}</span>
          </h1>
          <p className="mt-4 flex flex-col gap-1 text-lg font-medium sm:text-xl">
            <span className="text-foreground">{profile.title}</span>
            <span className="font-mono text-sm font-normal text-primary sm:text-base">
              <span className="text-subtle" aria-hidden>
                {"> "}
              </span>
              {profile.subtitle}
            </span>
          </p>

          <div className="mt-6 max-w-xl space-y-3 text-base leading-relaxed text-muted-foreground">
            {profile.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <ul className="mt-7 flex flex-wrap gap-2" aria-label="Core focus areas">
            {profile.focusAreas.map((area, i) => (
              <li
                key={area}
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface/70 px-3 py-1.5 text-[13px] text-foreground"
              >
                <span className="font-mono text-[10px] text-primary">0{i + 1}</span>
                {area}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <LinkButton href="#projects" variant="primary">
              View My Work
              <ArrowDown aria-hidden />
            </LinkButton>
            <LinkButton href={profile.cv} download="Ibrahim_Awab_Resume.pdf">
              <Download aria-hidden />
              Download CV
            </LinkButton>
            <LinkButton href="#contact" variant="ghost">
              <Mail aria-hidden />
              Contact Me
            </LinkButton>
            <div className="flex gap-1">
              <LinkButton href={profile.github} external variant="ghost" size="icon" aria-label="GitHub profile">
                <GithubIcon />
              </LinkButton>
              <LinkButton href={profile.linkedin} external variant="ghost" size="icon" aria-label="LinkedIn profile">
                <LinkedinIcon />
              </LinkButton>
            </div>
          </div>
        </div>

        <div className="relative motion-safe:animate-in motion-safe:fade-in-0 motion-safe:zoom-in-95 motion-safe:duration-1000">
          <div className="surface-card p-3 sm:p-5">
            <div className="mb-3 flex items-center justify-between px-1 font-mono text-[11px] text-subtle">
              <span>system.architecture</span>
              <span className="text-primary/80">● live</span>
            </div>
            <ArchitectureDiagram />
          </div>
          {/* Floating code card */}
          <div className="absolute -bottom-20 -left-4 hidden w-64 rounded-xl border border-border-strong bg-[#0d0f13]/90 p-4 font-mono text-[11px] leading-relaxed shadow-2xl backdrop-blur-md sm:block lg:-left-10">
            <p className="text-subtle">{"// sync.job.ts"}</p>
            <p>
              <span className="text-[#c792ea]">cron</span>
              <span className="text-muted-foreground">.schedule(</span>
              <span className="text-amber">&quot;*/15 * * * *&quot;</span>
              <span className="text-muted-foreground">, </span>
            </p>
            <p className="pl-3">
              <span className="text-muted-foreground">() =&gt; </span>
              <span className="text-primary">syncProducts</span>
              <span className="text-muted-foreground">({"{"} </span>
              <span className="text-foreground">onlyChanged</span>
              <span className="text-muted-foreground">: </span>
              <span className="text-[#f78c6c]">true</span>
              <span className="text-muted-foreground"> {"}"}))</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
