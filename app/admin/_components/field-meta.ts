import { defaultContent } from "@/content/defaults";

export type Path = (string | number)[];
type Json = string | number | boolean | null | Json[] | { [k: string]: Json };

/** Friendly labels; anything not listed is derived from the key name. */
const LABELS: Record<string, string> = {
  seo: "Search & sharing",
  cv: "CV / résumé (PDF)",
  src: "Screenshot",
  fullSrc: "Full-page image (optional)",
  alt: "Image description (alt text)",
  url: "Address shown in the browser bar",
  liveUrl: "Live URL",
  linkedin: "LinkedIn URL",
  github: "GitHub URL",
  intro: "Intro paragraphs",
  focusAreas: "Focus areas",
  pillarsTitle: "Checklist heading",
  pillars: "Checklist items",
  highlights: "Fact cards",
  docqa: "DocQA",
  marine: "Marine & yacht platforms",
  buywakeworks: "BuyWakeWorks",
  toursbayt: "ToursBayt",
  shopifyThemes: "Shopify theme development",
  visible: "Show on the site",
  current: "Current role",
  username: "Demo username",
  password: "Demo password",
  quality: "Quality badges",
  pipeline: "Pipeline steps",
  flow: "Sync pipeline steps",
  workflow: "Workflow steps",
  scheduleLabel: "Schedule badge",
  core: "Core skills",
  groups: "Groups",
  practicesTitle: "Practices heading",
  headingLine1: "Heading, line 1 (gradient)",
  headingLine2: "Heading, line 2",
  text: "Paragraph",
  extraRole: "Extra role (e.g. Teaching Assistant)",
  extraDetail: "Extra role details",
  glyph: "Illustration",
  eyebrow: "Small label above the title",
  jobs: "Jobs",
  education: "Education",
  items: "Cards",
  sites: "Websites",
  points: "Bullet points",
  coursework: "Coursework",
  tags: "Tags",
  stack: "Tech stack",
  contributions: "Key contributions",
  features: "Key features",
  paragraphs: "Paragraphs",
  keywords: "Keywords",
  initials: "Initials (logo)",
  subtitle: "Subtitle",
  availability: "Availability badge",
  step: "Step",
  detail: "Detail",
};

const HELP: Record<string, string> = {
  title: "",
  "seo.title": "Browser tab and search result title.",
  "seo.description": "Shown under the title in search results and link previews (about 150 characters).",
  cv: "Upload a new PDF to replace the CV behind every “Download CV” button.",
  fullSrc: "A tall full-page capture shown when the screenshot is enlarged. Leave empty to reuse the screenshot.",
  src: "Upload a PNG, JPG or WebP (max 4 MB). Landscape 16:10 screenshots look best.",
  glyph: "Small technical illustration shown on the card.",
  visible: "Turn off to hide this project without deleting it.",
  current: "Highlights the dates in amber as an ongoing role.",
  label: "",
};

function humanize(key: string) {
  return key
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[-_]/g, " ")
    .replace(/^\w/, (c) => c.toUpperCase());
}

export function labelFor(path: Path) {
  const key = path[path.length - 1];
  if (typeof key === "number") return `#${key + 1}`;
  return LABELS[key] ?? humanize(key);
}

export function describe(path: Path) {
  const key = String(path[path.length - 1]);
  const dotted = path.filter((p) => typeof p === "string").join(".");
  if (HELP[dotted] !== undefined) return HELP[dotted];
  if (key === "title" && path.length === 2 && path[0] !== "profile" && path[0] !== "seo") return "Wrap words in *asterisks* to show them in the accent color.";
  return HELP[key] ?? "";
}

/** A readable name for an object in a list: its name, title, role… */
export function itemTitle(obj: { [k: string]: Json }) {
  for (const k of ["name", "title", "role", "degree", "label", "step", "value"]) {
    const v = obj[k];
    if (typeof v === "string" && v.trim()) return v;
  }
  return "";
}

/** The shape of a list item at this path, taken from the default content. */
export function templateAt(path: Path): Json | undefined {
  let node: unknown = defaultContent;
  for (const p of path) {
    if (node == null) return undefined;
    node = Array.isArray(node) ? node[typeof p === "number" ? p : 0] ?? node[0] : (node as Record<string, unknown>)[p];
  }
  return Array.isArray(node) ? (node[0] as Json) : undefined;
}

/** An empty copy with the same shape: strings cleared, lists emptied, flags kept. */
export function blankLike(value: Json | undefined): Json {
  if (typeof value === "string") return "";
  if (typeof value === "boolean") return value;
  if (Array.isArray(value)) return [];
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, k === "glyph" ? v : blankLike(v)]));
  }
  return "";
}
