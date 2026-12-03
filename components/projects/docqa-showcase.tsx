import { ExternalLink, KeyRound } from "lucide-react";
import type { SiteContent } from "@/content/schema";
import { LinkButton } from "@/components/ui/link-button";
import { CopyButton } from "@/components/ui/copy-button";
import { TechList } from "@/components/ui/tech-badge";
import { Reveal } from "@/components/ui/reveal";
import { Pipeline } from "@/components/visuals/pipeline";
import { ScreenshotViewer } from "./screenshot-viewer";
import { FeatureList, ProjectEyebrow, SubHeading } from "./project-parts";

/** Flagship showcase: full-width, multi-screen viewer, pipeline and quality signals. */
export function DocqaShowcase({ data: docqa, index }: { data: SiteContent["projects"]["docqa"]; index: string }) {
  const hasLogin = Boolean(docqa.username || docqa.password);
  return (
    <Reveal as="article" aria-labelledby="docqa-title" className="surface-card overflow-clip">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-0 h-80 w-[36rem] rounded-full bg-[radial-gradient(closest-side,rgb(94_234_212/0.10),transparent)]"
      />

      {/* Header */}
      <div className="relative flex flex-col gap-6 border-b border-border p-6 sm:p-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-3">
            <ProjectEyebrow index={index} category={docqa.category} />
            <span className="rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 font-mono text-[10px] text-primary">
              Featured
            </span>
          </div>
          <h3 id="docqa-title" className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {docqa.name}
          </h3>
          <p className="mt-1 text-lg text-muted-foreground">{docqa.tagline}</p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          {hasLogin ? (
          <div className="rounded-lg border border-border bg-black/30 px-3 py-2">
            <p className="flex items-center gap-1.5 font-mono text-[10px] text-subtle">
              <KeyRound className="size-3" aria-hidden />
              demo login · browser prompt
            </p>
            <dl className="mt-1 grid grid-cols-[auto_1fr] items-center gap-x-3 font-mono text-xs">
              <dt className="text-subtle">user</dt>
              <dd className="flex items-center justify-between gap-2 text-foreground">
                {docqa.username}
                <CopyButton value={docqa.username} label="demo username" className="size-6" />
              </dd>
              <dt className="text-subtle">pass</dt>
              <dd className="flex items-center justify-between gap-2 text-foreground">
                {docqa.password}
                <CopyButton value={docqa.password} label="demo password" className="size-6" />
              </dd>
            </dl>
          </div>
          ) : null}
          {docqa.liveUrl ? (
            <LinkButton href={docqa.liveUrl} external variant="primary" className="self-start sm:self-center">
              Live Demo
              <ExternalLink aria-hidden />
            </LinkButton>
          ) : null}
        </div>
      </div>

      {/* Body */}
      <div className="relative grid gap-10 p-6 sm:p-8 lg:grid-cols-[1.45fr_1fr]">
        <ScreenshotViewer
          screenshots={docqa.screenshots}
          label="DocQA application screens"
          tabsPosition="top"
          preload
          className="lg:sticky lg:top-24 lg:self-start"
        />

        <div className="flex flex-col gap-7">
          <p className="text-[15px] leading-relaxed text-muted-foreground">{docqa.overview}</p>
          <div>
            <SubHeading>My role</SubHeading>
            <p className="mt-2 text-sm leading-relaxed text-foreground/90">{docqa.role}</p>
          </div>
          <div>
            <SubHeading>Key features</SubHeading>
            <FeatureList items={docqa.features} label="DocQA key features" className="mt-3" />
          </div>
          <dl className="grid grid-cols-3 gap-2" aria-label="Quality and testing">
            {docqa.quality.map((q, i) => (
              <div key={i} className="rounded-lg border border-border bg-white/[0.02] p-3">
                <dt className="sr-only">{q.label}</dt>
                <dd className="text-xl font-semibold tracking-tight text-primary">{q.value}</dd>
                <dd className="mt-0.5 text-[11px] leading-tight text-muted-foreground">{q.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Pipeline + stack */}
      <div className="relative border-t border-border bg-black/20 p-6 sm:p-8">
        <SubHeading>Retrieval-Augmented Generation pipeline</SubHeading>
        <Pipeline steps={docqa.pipeline} label="DocQA RAG pipeline" className="mt-5" />
        <TechList items={docqa.stack} label="DocQA technology stack" className="mt-8" />
      </div>
    </Reveal>
  );
}
