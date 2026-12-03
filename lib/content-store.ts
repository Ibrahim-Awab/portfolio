import "server-only";

import { promises as fs } from "node:fs";
import path from "node:path";
import { cacheLife, cacheTag } from "next/cache";
import { get, put } from "@vercel/blob";
import { defaultContent } from "@/content/defaults";
import { siteSchema, type SiteContent } from "@/content/schema";

/**
 * Where the edited site content lives:
 * - With BLOB_READ_WRITE_TOKEN set (Vercel Blob connected): one JSON blob.
 * - Otherwise: .data/content.json on the local disk (dev / self-hosting).
 * Until the first save, the built-in defaults are used.
 */
export const CONTENT_TAG = "site-content";
const BLOB_PATH = "cms/content.json";
const DATA_DIR = path.join(process.cwd(), ".data");
const LOCAL_FILE = path.join(DATA_DIR, "content.json");

export const blobEnabled = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN);

/** Validate stored data; anything unreadable falls back to the defaults. */
function normalize(raw: unknown): SiteContent {
  const parsed = siteSchema.safeParse(raw);
  if (parsed.success) return parsed.data;
  console.error("[content] stored content failed validation, using defaults", parsed.error.issues.slice(0, 5));
  return defaultContent;
}

async function readRaw(): Promise<unknown | null> {
  if (blobEnabled()) {
    const res = await get(BLOB_PATH, { access: "public", useCache: false });
    if (!res || res.statusCode !== 200) return null;
    return JSON.parse(await new Response(res.stream).text());
  }
  try {
    return JSON.parse(await fs.readFile(LOCAL_FILE, "utf8"));
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw err;
  }
}

/** Fresh, uncached read: used by the admin so it always edits the latest version. */
export async function readContent(): Promise<SiteContent> {
  try {
    const raw = await readRaw();
    return raw ? normalize(raw) : defaultContent;
  } catch (err) {
    console.error("[content] read failed, using defaults", err);
    return defaultContent;
  }
}

/** Cached read for the public site. Invalidated immediately on save via the content tag. */
export async function getContent(): Promise<SiteContent> {
  "use cache";
  cacheTag(CONTENT_TAG);
  // Safety net if several server instances hold their own cache.
  cacheLife({ stale: 300, revalidate: 300, expire: 86400 });
  return readContent();
}

/** Validates and stores the whole document. Throws on invalid data. */
export async function writeContent(data: SiteContent): Promise<void> {
  const valid = siteSchema.parse(data);
  const json = JSON.stringify(valid, null, 2);
  if (blobEnabled()) {
    await put(BLOB_PATH, json, {
      access: "public",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "application/json",
      cacheControlMaxAge: 60,
    });
    return;
  }
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tmp = `${LOCAL_FILE}.${process.pid}.tmp`;
  await fs.writeFile(tmp, json, "utf8");
  await fs.rename(tmp, LOCAL_FILE);
}

export const LOCAL_UPLOAD_DIR = path.join(DATA_DIR, "uploads");
