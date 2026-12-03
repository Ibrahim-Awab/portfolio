import { Briefcase, GraduationCap, MapPin } from "lucide-react";
import { education, experience } from "@/content/experience";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="cv-auto [contain-intrinsic-size:auto_1800px] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading id="experience-title" index="03" eyebrow="experience" title="Where I've been building" />

        <ol className="relative mt-14 space-y-10 border-l border-border pl-8 sm:pl-12">
          {/* Current role */}
          <li className="relative">
            <span
              aria-hidden
              className="absolute top-1 -left-[calc(2rem+1px)] grid size-8 -translate-x-1/2 place-items-center rounded-full border border-primary/50 bg-background text-primary sm:-left-[calc(3rem+1px)]"
            >
              <Briefcase className="size-3.5" />
            </span>
            <Reveal className="surface-card overflow-hidden">
              <div className="flex flex-col gap-4 border-b border-border p-6 sm:flex-row sm:items-start sm:justify-between sm:p-8">
                <div>
                  <h3 className="text-xl font-semibold tracking-tight text-foreground">{experience.role}</h3>
                  <p className="mt-1 text-base text-primary">{experience.company}</p>
                  <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
                    <MapPin className="size-3.5" aria-hidden />
                    {experience.location}
                  </p>
                </div>
                <p className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-amber/30 bg-amber/10 px-3 py-1 font-mono text-xs text-amber">
                  <span className="size-1.5 rounded-full bg-amber motion-safe:animate-pulse-soft" aria-hidden />
                  {experience.period}
                </p>
              </div>
              <p className="px-6 pt-6 text-sm leading-relaxed text-muted-foreground sm:px-8">{experience.summary}</p>
              <div className="grid gap-px p-6 sm:p-8 md:grid-cols-2 md:gap-8">
                {experience.groups.map((group) => (
                  <div key={group.title} className="py-3">
                    <h4 className="font-mono text-xs tracking-wide text-primary">{group.title}</h4>
                    <ul className="mt-3 space-y-2.5">
                      {group.points.map((point) => (
                        <li key={point} className="flex gap-3 text-sm leading-relaxed text-foreground/90">
                          <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-subtle" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Reveal>
          </li>

          {/* Education */}
          <li className="relative">
            <span
              aria-hidden
              className="absolute top-1 -left-[calc(2rem+1px)] grid size-8 -translate-x-1/2 place-items-center rounded-full border border-border-strong bg-background text-muted-foreground sm:-left-[calc(3rem+1px)]"
            >
              <GraduationCap className="size-3.5" />
            </span>
            <Reveal className="surface-card p-6 sm:p-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-foreground">{education.degree}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {education.school} · {education.location}
                  </p>
                </div>
                <p className="shrink-0 font-mono text-xs text-subtle">{education.period}</p>
              </div>
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Relevant coursework">
                {education.coursework.map((c) => (
                  <li key={c} className="rounded-md border border-border px-2.5 py-1 text-xs text-muted-foreground">
                    {c}
                  </li>
                ))}
              </ul>
              <div className="mt-5 border-t border-border pt-5">
                <p className="text-sm font-medium text-foreground">{education.leadership.role}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{education.leadership.detail}</p>
              </div>
            </Reveal>
          </li>
        </ol>
      </div>
    </section>
  );
}
