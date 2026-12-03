import { Suspense } from "react";
import { redirect } from "next/navigation";
import { Loader2 } from "lucide-react";
import { isAdmin } from "@/lib/admin-session";
import { readContent, blobEnabled } from "@/lib/content-store";
import { AdminEditor } from "./_components/editor";

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="grid min-h-dvh place-items-center text-sm text-muted-foreground">
          <Loader2 className="size-5 animate-spin text-primary" aria-label="Loading editor" />
        </div>
      }
    >
      <AdminGate />
    </Suspense>
  );
}

/** Checks the session again (the proxy is only a first filter), then loads the latest content. */
async function AdminGate() {
  if (!(await isAdmin())) redirect("/admin/login");
  const content = await readContent();
  const blob = blobEnabled();
  return <AdminEditor initial={content} storage={blob ? "blob" : "local"} storageWarning={Boolean(process.env.VERCEL) && !blob} />;
}
