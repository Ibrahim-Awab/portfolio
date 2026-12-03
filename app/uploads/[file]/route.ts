import { promises as fs } from "node:fs";
import path from "node:path";
import { LOCAL_UPLOAD_DIR } from "@/lib/content-store";

const MIME: Record<string, string> = {
  pdf: "application/pdf",
  png: "image/png",
  jpg: "image/jpeg",
  webp: "image/webp",
};

/** Serves files uploaded from /admin when no Vercel Blob store is connected (local / self-hosted). */
export async function GET(_request: Request, ctx: RouteContext<"/uploads/[file]">) {
  const { file } = await ctx.params;
  // Only names the upload route generates: no slashes, dots limited to the extension.
  const match = /^[a-f0-9]{8}-[a-zA-Z0-9_-]+\.(pdf|png|jpg|webp)$/.exec(file);
  if (!match) return new Response("Not found", { status: 404 });
  try {
    const data = await fs.readFile(path.join(LOCAL_UPLOAD_DIR, file));
    return new Response(new Uint8Array(data), {
      headers: {
        "Content-Type": MIME[match[1]],
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
