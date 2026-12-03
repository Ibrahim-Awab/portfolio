import type { Glyph, SiteContent } from "@/content/schema";
import { AccentText } from "@/components/ui/accent-text";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import {
  AiGlyph,
  ApiGlyph,
  AutomationGlyph,
  BackendGlyph,
  IntegrationsGlyph,
  SystemDesignGlyph,
} from "@/components/visuals/specialty-glyphs";

const glyphMap: Record<Glyph, () => React.JSX.Element> = {
  backend: BackendGlyph,
  "system-design": SystemDesignGlyph,
  api: ApiGlyph,
  integrations: IntegrationsGlyph,
  automation: AutomationGlyph,
  ai: AiGlyph,
};

export function Specializations({ data }: { data: SiteContent["specializations"] }) {
  return (
    <section aria-labelledby="specialize-title" className="cv-auto relative py-24 sm:py-32">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border-strong to-transparent" />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="specialize-title"
          index="02"
          eyebrow={data.eyebrow}
          title={<AccentText text={data.title} />}
          description={data.description}
        />

        <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map(({ title, body, tags, glyph }, i) => {
            const Glyph = glyphMap[glyph] ?? BackendGlyph;
            return (
            <Reveal as="li" key={i} delay={(i % 3) * 80} className="group bg-background">
              <div className="flex h-full flex-col p-6 transition-colors duration-300 group-hover:bg-surface sm:p-7">
                <div className="flex items-start justify-between">
                  <div className="rounded-lg border border-border bg-surface-2/60 p-2 transition-colors group-hover:border-primary/25">
                    <Glyph />
                  </div>
                  <span className="font-mono text-[11px] text-subtle">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-6 text-lg font-semibold tracking-tight text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
                <p className="mt-auto pt-5 font-mono text-[11px] text-subtle">
                  {tags.map((t, j) => (
                    <span key={j}>
                      {j > 0 ? <span className="mx-1.5 text-border-strong">/</span> : null}
                      {t}
                    </span>
                  ))}
                </p>
              </div>
            </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
