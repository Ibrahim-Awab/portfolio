"use client";

import { useId, useRef, useState } from "react";
import { ArrowDown, ArrowUp, ChevronRight, Copy, FileText, ImageUp, Loader2, Plus, Trash2, Upload } from "lucide-react";
import { glyphs } from "@/content/schema";
import { cn } from "@/lib/utils";
import { buttonClass, inputClass } from "../ui";
import { blankLike, describe, itemTitle, labelFor, templateAt, type Path } from "./field-meta";

type Json = string | number | boolean | null | Json[] | { [k: string]: Json };
type OnChange = (path: Path, value: Json) => void;

type FieldProps = { path: Path; value: Json; onChange: OnChange; depth?: number };

/** Picks the right input for a value based on its shape and key. */
export function Field({ path, value, onChange, depth = 0 }: FieldProps) {
  const key = String(path[path.length - 1] ?? "");
  if (typeof value === "boolean") return <ToggleField path={path} value={value} onChange={onChange} />;
  if (typeof value === "string") {
    if (key === "glyph") return <SelectField path={path} value={value} onChange={onChange} options={glyphs} />;
    if (key === "cv") return <AssetField path={path} value={value} onChange={onChange} kind="pdf" />;
    if (key === "src" || key === "fullSrc") return <AssetField path={path} value={value} onChange={onChange} kind="image" />;
    return <TextField path={path} value={value} onChange={onChange} />;
  }
  if (Array.isArray(value)) {
    const sample = value[0] ?? templateAt(path);
    return typeof sample === "object" && sample !== null ? (
      <ObjectListField path={path} value={value} onChange={onChange} depth={depth} />
    ) : (
      <StringListField path={path} value={value as string[]} onChange={onChange} />
    );
  }
  if (value && typeof value === "object") return <ObjectFields path={path} value={value} onChange={onChange} depth={depth} />;
  return null;
}

/** Renders each key of an object; nested objects become collapsible cards. */
export function ObjectFields({ path, value, onChange, depth = 0 }: FieldProps & { value: { [k: string]: Json } }) {
  return (
    <div className="flex flex-col gap-5">
      {Object.entries(value).map(([k, v]) => {
        const childPath = [...path, k];
        if (v && typeof v === "object" && !Array.isArray(v)) {
          return (
            <Collapsible key={k} title={itemTitle(v) || labelFor(childPath)} subtitle={itemTitle(v) && itemTitle(v) !== labelFor(childPath) ? labelFor(childPath) : undefined} hidden={v.visible === false}>
              <ObjectFields path={childPath} value={v} onChange={onChange} depth={depth + 1} />
            </Collapsible>
          );
        }
        return <Field key={k} path={childPath} value={v} onChange={onChange} depth={depth + 1} />;
      })}
    </div>
  );
}

function Collapsible({
  title,
  subtitle,
  hidden,
  children,
  actions,
  defaultOpen = false,
}: {
  title: string;
  subtitle?: string;
  hidden?: boolean;
  children: React.ReactNode;
  actions?: React.ReactNode;
  defaultOpen?: boolean;
}) {
  return (
    <details open={defaultOpen} className="group/c rounded-xl border border-border bg-white/[0.015] open:bg-white/[0.025]">
      <summary className="flex cursor-pointer list-none items-center gap-3 rounded-xl px-4 py-3 select-none hover:bg-white/[0.03] [&::-webkit-details-marker]:hidden">
        <ChevronRight className="size-4 shrink-0 text-subtle transition-transform group-open/c:rotate-90" aria-hidden />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-medium text-foreground">{title || "Untitled"}</span>
          {subtitle ? <span className="block truncate font-mono text-[11px] text-subtle">{subtitle}</span> : null}
        </span>
        {hidden ? <span className="rounded-full border border-border px-2 py-0.5 font-mono text-[10px] text-subtle">hidden</span> : null}
        {actions}
      </summary>
      <div className="border-t border-border p-4">{children}</div>
    </details>
  );
}

function FieldShell({ id, path, children }: { id: string; path: Path; children: React.ReactNode }) {
  const help = describe(path);
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-[13px] font-medium text-foreground">
        {labelFor(path)}
      </label>
      {children}
      {help ? <p className="text-xs text-subtle">{help}</p> : null}
    </div>
  );
}

const LONG_KEYS = new Set(["overview", "summary", "body", "role", "text", "description", "note", "extraDetail", "alt"]);

function isLong(path: Path, value: string) {
  const key = String(path[path.length - 1]);
  const parent = String(path[path.length - 2] ?? "");
  return LONG_KEYS.has(key) || ["paragraphs", "intro", "points"].includes(parent) || value.length > 110;
}

function TextField({ path, value, onChange }: { path: Path; value: string; onChange: OnChange }) {
  const id = useId();
  const long = isLong(path, value);
  return (
    <FieldShell id={id} path={path}>
      {long ? (
        <textarea
          id={id}
          value={value}
          rows={Math.min(8, Math.max(3, Math.ceil(value.length / 90)))}
          onChange={(e) => onChange(path, e.target.value)}
          className={cn(inputClass, "resize-y leading-relaxed")}
        />
      ) : (
        <input id={id} value={value} onChange={(e) => onChange(path, e.target.value)} className={inputClass} />
      )}
    </FieldShell>
  );
}

function ToggleField({ path, value, onChange }: { path: Path; value: boolean; onChange: OnChange }) {
  const id = useId();
  return (
    <div className="flex items-center justify-between gap-4 rounded-lg border border-border bg-black/20 px-3 py-2.5">
      <label htmlFor={id} className="text-[13px] font-medium text-foreground">
        {labelFor(path)}
        {describe(path) ? <span className="block text-xs font-normal text-subtle">{describe(path)}</span> : null}
      </label>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={value}
        onClick={() => onChange(path, !value)}
        className={cn(
          "relative h-6 w-11 shrink-0 rounded-full border transition-colors",
          value ? "border-primary/50 bg-primary/30" : "border-border-strong bg-white/[0.05]",
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 left-0.5 size-4.5 rounded-full transition-transform",
            value ? "translate-x-5 bg-primary" : "bg-muted-foreground",
          )}
        />
      </button>
    </div>
  );
}

function SelectField({ path, value, onChange, options }: { path: Path; value: string; onChange: OnChange; options: readonly string[] }) {
  const id = useId();
  return (
    <FieldShell id={id} path={path}>
      <select id={id} value={value} onChange={(e) => onChange(path, e.target.value)} className={cn(inputClass, "bg-surface")}>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </FieldShell>
  );
}

/** Upload or paste a file location; shows a preview. */
function AssetField({ path, value, onChange, kind }: { path: Path; value: string; onChange: OnChange; kind: "image" | "pdf" }) {
  const id = useId();
  const fileRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function upload(file: File) {
    setBusy(true);
    setError(null);
    try {
      const body = new FormData();
      body.set("file", file);
      body.set("kind", kind);
      const res = await fetch("/admin/api/upload", { method: "POST", body });
      const data = (await res.json().catch(() => ({}))) as { url?: string; error?: string };
      if (!res.ok || !data.url) throw new Error(data.error ?? "Upload failed.");
      onChange(path, data.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  return (
    <FieldShell id={id} path={path}>
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-start">
        {kind === "image" ? (
          <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-lg border border-border bg-black/40 sm:w-40">
            {value ? (
              // Plain img: previews any location instantly, including fresh uploads.
              // eslint-disable-next-line @next/next/no-img-element
              <img src={value} alt="" className="size-full object-cover object-top" />
            ) : (
              <span className="grid size-full place-items-center font-mono text-[10px] text-subtle">no image</span>
            )}
          </div>
        ) : null}
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <input
            id={id}
            value={value}
            onChange={(e) => onChange(path, e.target.value)}
            placeholder={kind === "pdf" ? "/Your_Resume.pdf" : "/projects/site/home.webp"}
            className={cn(inputClass, "font-mono text-xs")}
          />
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={fileRef}
              type="file"
              accept={kind === "pdf" ? "application/pdf" : "image/png,image/jpeg,image/webp"}
              className="sr-only"
              tabIndex={-1}
              aria-hidden
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) void upload(f);
              }}
            />
            <button type="button" className={buttonClass.outline} disabled={busy} onClick={() => fileRef.current?.click()}>
              {busy ? <Loader2 className="animate-spin" aria-hidden /> : kind === "pdf" ? <Upload aria-hidden /> : <ImageUp aria-hidden />}
              {busy ? "Uploading…" : kind === "pdf" ? "Upload new PDF" : "Upload image"}
            </button>
            {kind === "pdf" && value ? (
              <a href={value} target="_blank" rel="noopener noreferrer" className={buttonClass.ghost}>
                <FileText aria-hidden />
                Open current
              </a>
            ) : null}
            {kind === "image" && value && path[path.length - 1] === "fullSrc" ? (
              <button type="button" className={buttonClass.ghost} onClick={() => onChange(path, "")}>
                Clear
              </button>
            ) : null}
          </div>
          {error ? (
            <p role="alert" className="text-xs text-[#f87171]">
              {error}
            </p>
          ) : null}
        </div>
      </div>
    </FieldShell>
  );
}

function RowControls({
  index,
  count,
  onMove,
  onRemove,
  onDuplicate,
  label,
}: {
  index: number;
  count: number;
  onMove: (to: number) => void;
  onRemove: () => void;
  onDuplicate?: () => void;
  label: string;
}) {
  const stop = (fn: () => void) => (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    fn();
  };
  return (
    <span className="flex shrink-0 items-center">
      <button type="button" className={buttonClass.icon} disabled={index === 0} onClick={stop(() => onMove(index - 1))} aria-label={`Move ${label} up`}>
        <ArrowUp aria-hidden />
      </button>
      <button type="button" className={buttonClass.icon} disabled={index === count - 1} onClick={stop(() => onMove(index + 1))} aria-label={`Move ${label} down`}>
        <ArrowDown aria-hidden />
      </button>
      {onDuplicate ? (
        <button type="button" className={buttonClass.icon} onClick={stop(onDuplicate)} aria-label={`Duplicate ${label}`}>
          <Copy aria-hidden />
        </button>
      ) : null}
      <button
        type="button"
        className={cn(buttonClass.icon, "hover:bg-[#f87171]/10 hover:text-[#f87171]")}
        onClick={stop(onRemove)}
        aria-label={`Remove ${label}`}
      >
        <Trash2 aria-hidden />
      </button>
    </span>
  );
}

function move<T>(list: T[], from: number, to: number) {
  const next = list.slice();
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

function StringListField({ path, value, onChange }: { path: Path; value: string[]; onChange: OnChange }) {
  const label = labelFor(path);
  const help = describe(path);
  const long = value.some((v) => isLong([...path, 0], v)) || ["paragraphs", "intro", "points"].includes(String(path[path.length - 1]));
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-1.5 text-[13px] font-medium text-foreground">
        {label} <span className="font-mono text-[11px] font-normal text-subtle">({value.length})</span>
      </legend>
      {help ? <p className="-mt-1 mb-1 text-xs text-subtle">{help}</p> : null}
      <ol className="flex flex-col gap-1.5">
        {value.map((item, i) => (
          <li key={i} className="flex items-start gap-1.5">
            <span className="w-6 shrink-0 pt-2.5 text-right font-mono text-[10px] text-subtle">{i + 1}</span>
            {long ? (
              <textarea
                aria-label={`${label} ${i + 1}`}
                value={item}
                rows={Math.min(6, Math.max(2, Math.ceil(item.length / 90)))}
                onChange={(e) => onChange(path, value.map((v, j) => (j === i ? e.target.value : v)))}
                className={cn(inputClass, "resize-y leading-relaxed")}
              />
            ) : (
              <input
                aria-label={`${label} ${i + 1}`}
                value={item}
                onChange={(e) => onChange(path, value.map((v, j) => (j === i ? e.target.value : v)))}
                className={inputClass}
              />
            )}
            <span className="pt-0.5">
              <RowControls
                index={i}
                count={value.length}
                label={`item ${i + 1}`}
                onMove={(to) => onChange(path, move(value, i, to))}
                onRemove={() => onChange(path, value.filter((_, j) => j !== i))}
              />
            </span>
          </li>
        ))}
      </ol>
      <button type="button" className={cn(buttonClass.ghost, "self-start")} onClick={() => onChange(path, [...value, ""])}>
        <Plus aria-hidden />
        Add {singular(label)}
      </button>
    </fieldset>
  );
}

function ObjectListField({ path, value, onChange, depth = 0 }: FieldProps & { value: Json[] }) {
  const label = labelFor(path);
  const help = describe(path);
  const template = templateAt(path);
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-1.5 text-[13px] font-medium text-foreground">
        {label} <span className="font-mono text-[11px] font-normal text-subtle">({value.length})</span>
      </legend>
      {help ? <p className="-mt-1 mb-1 text-xs text-subtle">{help}</p> : null}
      {value.map((item, i) => {
        const obj = item as { [k: string]: Json };
        const title = itemTitle(obj);
        return (
          <Collapsible
            key={i}
            title={title || `${singular(label)} ${i + 1}`}
            subtitle={`#${i + 1}`}
            actions={
              <RowControls
                index={i}
                count={value.length}
                label={title || `${singular(label)} ${i + 1}`}
                onMove={(to) => onChange(path, move(value, i, to))}
                onRemove={() => {
                  if (window.confirm(`Remove "${title || `${singular(label)} ${i + 1}`}"?`)) {
                    onChange(path, value.filter((_, j) => j !== i));
                  }
                }}
                onDuplicate={() => onChange(path, [...value.slice(0, i + 1), structuredClone(obj), ...value.slice(i + 1)])}
              />
            }
          >
            <ObjectFields path={[...path, i]} value={obj} onChange={onChange} depth={depth + 1} />
          </Collapsible>
        );
      })}
      <button
        type="button"
        className={cn(buttonClass.ghost, "self-start")}
        onClick={() => onChange(path, [...value, blankLike((value[0] as Json) ?? template)])}
      >
        <Plus aria-hidden />
        Add {singular(label)}
      </button>
    </fieldset>
  );
}

function singular(label: string) {
  const l = label.toLowerCase();
  if (l.endsWith("ies")) return l.slice(0, -3) + "y";
  if (l.endsWith("ses")) return l.slice(0, -2);
  if (l.endsWith("s") && !l.endsWith("ss")) return l.slice(0, -1);
  return l;
}
