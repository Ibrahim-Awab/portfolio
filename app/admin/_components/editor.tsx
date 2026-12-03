"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import {
  AlertTriangle,
  Briefcase,
  CheckCircle2,
  Code2,
  ExternalLink,
  FolderKanban,
  Globe,
  Loader2,
  LogOut,
  Mail,
  RotateCcw,
  Save,
  Sparkles,
  Undo2,
  User,
  UserRound,
} from "lucide-react";
import type { SiteContent } from "@/content/schema";
import { cn } from "@/lib/utils";
import { logoutAction, restoreDefaultsAction, saveContentAction } from "../actions";
import { buttonClass } from "../ui";
import { ObjectFields } from "./fields";
import { labelFor, type Path } from "./field-meta";

type Json = string | number | boolean | null | Json[] | { [k: string]: Json };

const SECTIONS = [
  { key: "profile", label: "Hero & profile", icon: User, hint: "Name, titles, intro, focus areas, contact details and your CV." },
  { key: "about", label: "About", icon: UserRound, hint: "Section 01: bio paragraphs, fact cards and checklist." },
  { key: "specializations", label: "Specializations", icon: Sparkles, hint: "Section 02: the six “What I specialize in” cards." },
  { key: "experience", label: "Experience", icon: Briefcase, hint: "Section 03: jobs and education timeline." },
  { key: "projects", label: "Projects", icon: FolderKanban, hint: "Section 04: every project, its text, links and screenshots." },
  { key: "skills", label: "Skills", icon: Code2, hint: "Section 05: core skills, groups and practices." },
  { key: "contact", label: "Contact", icon: Mail, hint: "Section 06: heading and text. Email, phone and links live in Hero & profile." },
  { key: "seo", label: "Search & sharing", icon: Globe, hint: "Page title, description and keywords for Google and link previews." },
] as const;

type SectionKey = (typeof SECTIONS)[number]["key"];

function setAt(root: SiteContent, path: Path, value: Json): SiteContent {
  const [head, ...rest] = path;
  const clone = (Array.isArray(root) ? root.slice() : { ...root }) as Record<string | number, unknown>;
  clone[head] = rest.length ? setAt(clone[head] as SiteContent, rest, value) : value;
  return clone as unknown as SiteContent;
}

function readablePath(path: string) {
  const parts: Path = path.split(".").map((p) => (/^\d+$/.test(p) ? Number(p) : p));
  return parts.map((_, i) => labelFor(parts.slice(0, i + 1))).join(" › ");
}

type Props = { initial: SiteContent; storage: "blob" | "local"; storageWarning: boolean };

export function AdminEditor({ initial, storage, storageWarning }: Props) {
  const [saved, setSaved] = useState(initial);
  const [draft, setDraft] = useState(initial);
  const [section, setSection] = useState<SectionKey>("profile");
  const [status, setStatus] = useState<
    { kind: "ok"; message: string } | { kind: "error"; message: string; issues?: { path: string; message: string }[] } | null
  >(null);
  const [pending, startTransition] = useTransition();

  const dirty = useMemo(() => JSON.stringify(draft) !== JSON.stringify(saved), [draft, saved]);

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const onChange = (path: Path, value: Json) => {
    setDraft((d) => setAt(d, path, value));
    if (status?.kind === "ok") setStatus(null);
  };

  const save = () =>
    startTransition(async () => {
      const res = await saveContentAction(draft);
      if (res.ok) {
        setSaved(res.content);
        setDraft(res.content);
        setStatus({ kind: "ok", message: "Saved. Your changes are live on the site." });
      } else {
        setStatus({ kind: "error", message: res.error, issues: res.issues });
      }
    });

  const restore = () => {
    if (!window.confirm("Replace ALL content with the original defaults? This can't be undone.")) return;
    startTransition(async () => {
      const res = await restoreDefaultsAction();
      if (res.ok) {
        setSaved(res.content);
        setDraft(res.content);
        setStatus({ kind: "ok", message: "Original content restored and live." });
      } else {
        setStatus({ kind: "error", message: res.error });
      }
    });
  };

  // Ctrl/Cmd + S saves.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        if (dirty && !pending) save();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const current = SECTIONS.find((s) => s.key === section)!;

  return (
    <div className="flex min-h-dvh flex-col">
      {/* Top bar */}
      <header className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-primary/40 bg-primary/10 font-mono text-xs font-semibold text-primary">
              {saved.profile.initials}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-foreground">Portfolio admin</p>
              <p className="truncate font-mono text-[10px] text-subtle">
                storage: {storage === "blob" ? "Vercel Blob" : "local file (.data/)"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2">
            {dirty ? (
              <span className="hidden items-center gap-1.5 font-mono text-[11px] text-amber md:inline-flex">
                <span className="size-1.5 rounded-full bg-amber" aria-hidden />
                unsaved changes
              </span>
            ) : null}
            <a href="/" target="_blank" rel="noopener" className={buttonClass.ghost}>
              <ExternalLink aria-hidden />
              <span className="hidden sm:inline">View site</span>
            </a>
            <button type="button" className={buttonClass.outline} disabled={!dirty || pending} onClick={() => setDraft(saved)}>
              <Undo2 aria-hidden />
              <span className="hidden sm:inline">Discard</span>
            </button>
            <button type="button" className={buttonClass.primary} disabled={!dirty || pending} onClick={save}>
              {pending ? <Loader2 className="animate-spin" aria-hidden /> : <Save aria-hidden />}
              {pending ? "Saving…" : "Save"}
            </button>
            <form action={logoutAction}>
              <button type="submit" className={buttonClass.icon} aria-label="Log out" title="Log out">
                <LogOut aria-hidden />
              </button>
            </form>
          </div>
        </div>
      </header>

      <div className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-[minmax(0,1fr)] gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-10 lg:py-10">
        {/* Section nav */}
        <nav aria-label="Sections" className="min-w-0 lg:sticky lg:top-26 lg:self-start">
          <ul className="-mx-1 flex gap-1 overflow-x-auto px-1 pb-1 lg:flex-col lg:overflow-visible">
            {SECTIONS.map(({ key, label, icon: Icon }) => (
              <li key={key} className="shrink-0">
                <button
                  type="button"
                  onClick={() => setSection(key)}
                  aria-current={section === key ? "page" : undefined}
                  className={cn(
                    "flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm whitespace-nowrap transition-colors",
                    section === key
                      ? "bg-primary/10 text-primary ring-1 ring-primary/25"
                      : "text-muted-foreground hover:bg-white/[0.04] hover:text-foreground",
                  )}
                >
                  <Icon className="size-4 shrink-0" aria-hidden />
                  {label}
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-6 hidden border-t border-border pt-6 lg:block">
            <button type="button" className={cn(buttonClass.ghost, "w-full justify-start")} onClick={restore} disabled={pending}>
              <RotateCcw aria-hidden />
              Restore defaults
            </button>
            <p className="mt-3 px-3 text-xs leading-relaxed text-subtle">Tip: Ctrl + S saves. Wrap title words in *asterisks* to highlight them.</p>
          </div>
        </nav>

        {/* Editor */}
        <main id="main" className="min-w-0">
          {storageWarning ? (
            <p role="alert" className="mb-6 flex gap-2.5 rounded-xl border border-amber/30 bg-amber/[0.06] p-4 text-sm text-amber">
              <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden />
              This deployment has no Vercel Blob store, so saves and uploads can&apos;t be stored. In Vercel, open the project
              → Storage → create a Blob store and connect it, then redeploy.
            </p>
          ) : null}

          {status ? (
            <div
              role={status.kind === "error" ? "alert" : "status"}
              className={cn(
                "mb-6 rounded-xl border p-4 text-sm",
                status.kind === "ok" ? "border-primary/30 bg-primary/[0.06] text-primary" : "border-[#f87171]/30 bg-[#f87171]/[0.06] text-[#fca5a5]",
              )}
            >
              <p className="flex items-center gap-2">
                {status.kind === "ok" ? <CheckCircle2 className="size-4" aria-hidden /> : <AlertTriangle className="size-4" aria-hidden />}
                {status.message}
                {status.kind === "ok" ? (
                  <a href="/" target="_blank" rel="noopener" className="ml-auto underline underline-offset-4">
                    View site
                  </a>
                ) : null}
              </p>
              {status.kind === "error" && status.issues?.length ? (
                <ul className="mt-2 list-disc space-y-1 pl-6 text-xs">
                  {status.issues.map((i) => (
                    <li key={i.path}>
                      <span className="text-foreground">{readablePath(i.path)}</span>: {i.message}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ) : null}

          <div className="mb-6">
            <p className="font-mono text-xs text-primary">
              <span className="text-subtle">{"// "}</span>
              {current.key}
            </p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">{current.label}</h1>
            <p className="mt-1.5 text-sm text-muted-foreground">{current.hint}</p>
          </div>

          <div className="surface-card p-5 sm:p-7">
            <ObjectFields
              key={section}
              path={[section]}
              value={draft[section] as unknown as { [k: string]: Json }}
              onChange={onChange}
            />
          </div>

          <div className="mt-8 border-t border-border pt-6 lg:hidden">
            <button type="button" className={buttonClass.ghost} onClick={restore} disabled={pending}>
              <RotateCcw aria-hidden />
              Restore defaults
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}
