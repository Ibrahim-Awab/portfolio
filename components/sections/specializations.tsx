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

const items = [
  {
    title: "Backend Engineering",
    body: "Maintainable, scalable backend applications and the business logic behind them.",
    tags: ["Node.js", "Express", "FastAPI"],
    Glyph: BackendGlyph,
  },
  {
    title: "System Design",
    body: "Modular architecture that stays easy to extend and maintain as products grow.",
    tags: ["Modules", "Boundaries", "Caching"],
    Glyph: SystemDesignGlyph,
  },
  {
    title: "API Development",
    body: "Reliable REST APIs and service integrations with clear contracts.",
    tags: ["REST", "Validation", "Auth"],
    Glyph: ApiGlyph,
  },
  {
    title: "Third-Party Integrations",
    body: "Connecting external platforms, APIs and business systems into one workflow.",
    tags: ["Shopify", "Dockmaster", "Stripe"],
    Glyph: IntegrationsGlyph,
  },
  {
    title: "Automation",
    body: "Background jobs, scheduled tasks and automated workflows that remove manual work.",
    tags: ["Cron", "Redis", "Sync"],
    Glyph: AutomationGlyph,
  },
  {
    title: "AI Engineering",
    body: "RAG applications, embedding pipelines, vector search and AI-powered features.",
    tags: ["RAG", "ChromaDB", "LLMs"],
    Glyph: AiGlyph,
  },
];

export function Specializations() {
  return (
    <section aria-labelledby="specialize-title" className="cv-auto relative py-24 sm:py-32">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border-strong to-transparent" />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="specialize-title"
          index="02"
          eyebrow="specialization"
          title="What I specialize in"
          description="The kinds of problems I'm usually brought in to solve, from the data layer up to the integrations around it."
        />

        <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ title, body, tags, Glyph }, i) => (
            <Reveal as="li" key={title} delay={(i % 3) * 80} className="group bg-background">
              <div className="flex h-full flex-col p-6 transition-colors duration-300 group-hover:bg-surface sm:p-7">
                <div className="flex items-start justify-between">
                  <div className="rounded-lg border border-border bg-surface-2/60 p-2 transition-colors group-hover:border-primary/25">
                    <Glyph />
                  </div>
                  <span className="font-mono text-[11px] text-subtle">0{i + 1}</span>
                </div>
                <h3 className="mt-6 text-lg font-semibold tracking-tight text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
                <p className="mt-auto pt-5 font-mono text-[11px] text-subtle">
                  {tags.map((t, j) => (
                    <span key={t}>
                      {j > 0 ? <span className="mx-1.5 text-border-strong">/</span> : null}
                      {t}
                    </span>
                  ))}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
