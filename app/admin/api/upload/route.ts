import { randomBytes } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";
import { put } from "@vercel/blob";
import { isAdmin } from "@/lib/admin-session";
import { LOCAL_UPLOAD_DIR, blobEnabled } from "@/lib/content-store";

/** Vercel functions accept request bodies up to 4.5 MB. */
const MAX_BYTES = 4 * 1024 * 1024;

/** Allowed types, identified by their leading bytes rather than the browser's claim. */
const TYPES = [
  { ext: "pdf", mime: "application/pdf", kind: "pdf", test: (b: Buffer) => b.subarray(0, 5).toString("latin1") === "%PDF-" },
  { ext: "png", mime: "image/png", kind: "image", test: (b: Buffer) => b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) },
  { ext: "jpg", mime: "image/jpeg", kind: "image", test: (b: Buffer) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff },
  {
    ext: "webp",
    mime: "image/webp",
    kind: "image",
    test: (b: Buffer) => b.subarray(0, 4).toString("latin1") === "RIFF" && b.subarray(8, 12).toString("latin1") === "WEBP",
  },
] as const;

function safeBaseName(name: string) {
  const base = path.basename(name).replace(/\.[^.]*$/, "");
  return base.replace(/[^a-zA-Z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "file";
}

export async function POST(request: Request) {
  if (!(await isAdmin())) return Response.json({ error: "Unauthorized" }, { status: 401 });

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return Response.json({ error: "Invalid upload." }, { status: 400 });
  }
  const file = form.get("file");
  const want = form.get("kind") === "pdf" ? "pdf" : "image";
  if (!(file instanceof File)) return Response.json({ error: "No file received." }, { status: 400 });
  if (file.size > MAX_BYTES) return Response.json({ error: "File is larger than 4 MB." }, { status: 413 });

  const bytes = Buffer.from(await file.arrayBuffer());
  const type = TYPES.find((t) => t.test(bytes));
  if (!type || type.kind !== want) {
    return Response.json(
      { error: want === "pdf" ? "Please choose a PDF file." : "Please choose a PNG, JPG or WebP image." },
      { status: 415 },
    );
  }

  const name = `${safeBaseName(file.name)}.${type.ext}`;

  try {
    if (blobEnabled()) {
      const blob = await put(`uploads/${name}`, bytes, {
        access: "public",
        addRandomSuffix: true,
        contentType: type.mime,
      });
      return Response.json({ url: blob.url });
    }
    if (process.env.VERCEL) {
      return Response.json(
        { error: "Uploads need a Vercel Blob store connected to this project (BLOB_READ_WRITE_TOKEN)." },
        { status: 503 },
      );
    }
    const stored = `${randomBytes(4).toString("hex")}-${name}`;
    await fs.mkdir(LOCAL_UPLOAD_DIR, { recursive: true });
    await fs.writeFile(path.join(LOCAL_UPLOAD_DIR, stored), bytes);
    return Response.json({ url: `/uploads/${stored}` });
  } catch (err) {
    console.error("[admin] upload failed", err);
    return Response.json({ error: "Upload failed. Try again." }, { status: 500 });
  }
}
