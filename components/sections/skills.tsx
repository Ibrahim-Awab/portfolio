import type { SiteContent } from "@/content/schema";
import { AccentText } from "@/components/ui/accent-text";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { TechBadge } from "@/components/ui/tech-badge";

export function Skills({ data }: { data: SiteContent["skills"] }) {
  return (
    <section id="skills" aria-labelledby="skills-title" className="cv-auto [contain-intrinsic-size:auto_1300px] relative py-24 sm:py-32">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border-strong to-transparent" />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="skills-title"
          index="05"
          eyebrow={data.eyebrow}
          title={<AccentText text={data.title} />}
          description={data.description}
        />

        {/* Core tier */}
        <h3 className="sr-only">Core technologies</h3>
        <ul className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {data.core.map((skill, i) => (
            <Reveal
              as="li"
              key={i}
              delay={i * 60}
              className="group surface-card p-5 transition-colors duration-300 hover:border-primary/30"
            >
              <span className="font-mono text-[10px] text-primary">core</span>
              <p className="mt-3 text-lg font-semibold tracking-tight text-foreground">{skill.name}</p>
              <p className="mt-1 text-xs leading-snug text-muted-foreground">{skill.note}</p>
              <span
                aria-hidden
                className="absolute inset-x-5 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100"
              />
            </Reveal>
          ))}
        </ul>

        {/* Grouped categories */}
        <div className="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {data.groups.map((group, i) => (
            <Reveal key={i} delay={(i % 3) * 80} className="surface-card p-5">
              <h3 className="text-sm font-medium text-foreground">{group.title}</h3>
              <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={group.title}>
                {group.items.map((item, j) => (
                  <li key={j}>
                    <TechBadge>{item}</TechBadge>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-6 flex flex-col gap-3 rounded-xl border border-border px-5 py-4 sm:flex-row sm:items-center">
          <h3 className="shrink-0 font-mono text-[11px] text-subtle uppercase">{data.practicesTitle}</h3>
          <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-muted-foreground">
            {data.practices.map((p, i) => (
              <li key={i} className="flex items-center gap-2">
                <span aria-hidden className="size-1 rounded-full bg-primary" />
                {p}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
