import { Briefcase, GraduationCap, MapPin } from "lucide-react";
import type { SiteContent } from "@/content/schema";
import { AccentText } from "@/components/ui/accent-text";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

const marker =
  "absolute top-1 -left-[calc(2rem+1px)] grid size-8 -translate-x-1/2 place-items-center rounded-full border bg-background sm:-left-[calc(3rem+1px)]";

export function Experience({ data }: { data: SiteContent["experience"] }) {
  return (
    <section id="experience" aria-labelledby="experience-title" className="cv-auto [contain-intrinsic-size:auto_1800px] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="experience-title"
          index="03"
          eyebrow={data.eyebrow}
          title={<AccentText text={data.title} />}
          description={data.description}
        />

        <ol className="relative mt-14 space-y-10 border-l border-border pl-8 sm:pl-12">
          {data.jobs.map((job, i) => (
            <li key={`job-${i}`} className="relative">
              <span
                aria-hidden
                className={cn(marker, job.current ? "border-primary/50 text-primary" : "border-border-strong text-muted-foreground")}
              >
                <Briefcase className="size-3.5" />
              </span>
              <Reveal className="surface-card overflow-hidden">
                <div className="flex flex-col gap-4 border-b border-border p-6 sm:flex-row sm:items-start sm:justify-between sm:p-8">
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight text-foreground">{job.role}</h3>
                    <p className="mt-1 text-base text-primary">{job.company}</p>
                    {job.location ? (
                      <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
                        <MapPin className="size-3.5" aria-hidden />
                        {job.location}
                      </p>
                    ) : null}
                  </div>
                  {job.current ? (
                    <p className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-amber/30 bg-amber/10 px-3 py-1 font-mono text-xs text-amber">
                      <span className="size-1.5 rounded-full bg-amber motion-safe:animate-pulse-soft" aria-hidden />
                      {job.period}
                    </p>
                  ) : (
                    <p className="shrink-0 self-start rounded-full border border-border px-3 py-1 font-mono text-xs text-subtle">
                      {job.period}
                    </p>
                  )}
                </div>
                {job.summary ? (
                  <p className="px-6 pt-6 text-sm leading-relaxed text-muted-foreground sm:px-8">{job.summary}</p>
                ) : null}
                {job.groups.length ? (
                  <div className="grid gap-px p-6 sm:p-8 md:grid-cols-2 md:gap-8">
                    {job.groups.map((group, g) => (
                      <div key={g} className="py-3">
                        <h4 className="font-mono text-xs tracking-wide text-primary">{group.title}</h4>
                        <ul className="mt-3 space-y-2.5">
                          {group.points.map((point, p) => (
                            <li key={p} className="flex gap-3 text-sm leading-relaxed text-foreground/90">
                              <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-subtle" />
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="h-6" />
                )}
              </Reveal>
            </li>
          ))}

          {data.education.map((edu, i) => (
            <li key={`edu-${i}`} className="relative">
              <span aria-hidden className={cn(marker, "border-border-strong text-muted-foreground")}>
                <GraduationCap className="size-3.5" />
              </span>
              <Reveal className="surface-card p-6 sm:p-8">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-foreground">{edu.degree}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {[edu.school, edu.location].filter(Boolean).join(" · ")}
                    </p>
                  </div>
                  <p className="shrink-0 font-mono text-xs text-subtle">{edu.period}</p>
                </div>
                {edu.coursework.length ? (
                  <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Relevant coursework">
                    {edu.coursework.map((c, j) => (
                      <li key={j} className="rounded-md border border-border px-2.5 py-1 text-xs text-muted-foreground">
                        {c}
                      </li>
                    ))}
                  </ul>
                ) : null}
                {edu.extraRole || edu.extraDetail ? (
                  <div className="mt-5 border-t border-border pt-5">
                    <p className="text-sm font-medium text-foreground">{edu.extraRole}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{edu.extraDetail}</p>
                  </div>
                ) : null}
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
