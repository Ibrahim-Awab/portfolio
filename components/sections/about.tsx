import { Check } from "lucide-react";
import { about } from "@/content/profile";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="cv-auto py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="about-title"
          index="01"
          eyebrow="about"
          title={
            <>
              Backend engineer who ships <span className="text-primary">complete products</span>.
            </>
          }
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <Reveal className="space-y-5 text-base leading-relaxed text-muted-foreground sm:text-[17px]">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>

          <Reveal delay={120} className="flex flex-col gap-4">
            <dl className="grid grid-cols-2 gap-3">
              {about.highlights.map((h) => (
                <div key={h.label} className="surface-card p-4">
                  <dt className="font-mono text-[11px] text-subtle">{h.label}</dt>
                  <dd className="mt-1.5 text-lg font-semibold tracking-tight text-foreground">{h.value}</dd>
                </div>
              ))}
            </dl>
            <div className="surface-card p-5">
              <p className="font-mono text-[11px] text-subtle">what I bring</p>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {about.pillars.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm text-foreground">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
