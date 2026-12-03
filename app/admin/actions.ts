"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { updateTag } from "next/cache";
import { checkCredentials, createSessionToken, isAuthConfigured, SESSION_COOKIE, sessionCookieOptions } from "@/lib/auth";
import { isAdmin } from "@/lib/admin-session";
import { CONTENT_TAG, writeContent } from "@/lib/content-store";
import { defaultContent } from "@/content/defaults";
import { siteSchema, type SiteContent } from "@/content/schema";

/* ---------- Login ---------- */

export type LoginState = { error?: string; username?: string };

// Simple in-memory brake on password guessing (per server instance).
const failures = new Map<string, { count: number; first: number }>();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILURES = 8;

async function clientKey() {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "local";
}

export async function loginAction(_prev: LoginState, formData: FormData): Promise<LoginState> {
  if (!isAuthConfigured()) {
    return { error: "Admin login isn't configured. Set ADMIN_USERNAME, ADMIN_PASSWORD and ADMIN_SESSION_SECRET." };
  }
  const key = await clientKey();
  const now = Date.now();
  const entry = failures.get(key);
  if (entry && now - entry.first < WINDOW_MS && entry.count >= MAX_FAILURES) {
    return { error: "Too many attempts. Try again in a few minutes.", username: String(formData.get("username") ?? "").slice(0, 200) };
  }

  const username = String(formData.get("username") ?? "").slice(0, 200);
  const password = String(formData.get("password") ?? "").slice(0, 200);

  if (!checkCredentials(username, password)) {
    const fresh = !entry || now - entry.first >= WINDOW_MS;
    failures.set(key, fresh ? { count: 1, first: now } : { count: entry.count + 1, first: entry.first });
    await new Promise((r) => setTimeout(r, 500));
    return { error: "Incorrect username or password.", username };
  }

  failures.delete(key);
  (await cookies()).set(SESSION_COOKIE, createSessionToken(), sessionCookieOptions);
  redirect("/admin");
}

export async function logoutAction() {
  (await cookies()).delete({ name: SESSION_COOKIE, path: "/" });
  redirect("/admin/login");
}

/* ---------- Content ---------- */

export type SaveResult =
  | { ok: true; content: SiteContent }
  | { ok: false; error: string; issues?: { path: string; message: string }[] };

export async function saveContentAction(data: unknown): Promise<SaveResult> {
  if (!(await isAdmin())) return { ok: false, error: "Your session has expired. Log in again." };

  const parsed = siteSchema.safeParse(data);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Some fields need attention.",
      issues: parsed.error.issues.slice(0, 20).map((i) => ({ path: i.path.join("."), message: i.message })),
    };
  }
  try {
    await writeContent(parsed.data);
  } catch (err) {
    console.error("[admin] save failed", err);
    return { ok: false, error: storageHint() };
  }
  updateTag(CONTENT_TAG);
  return { ok: true, content: parsed.data };
}

export async function restoreDefaultsAction(): Promise<SaveResult> {
  if (!(await isAdmin())) return { ok: false, error: "Your session has expired. Log in again." };
  try {
    await writeContent(defaultContent);
  } catch (err) {
    console.error("[admin] restore failed", err);
    return { ok: false, error: storageHint() };
  }
  updateTag(CONTENT_TAG);
  return { ok: true, content: defaultContent };
}

function storageHint() {
  return process.env.VERCEL && !process.env.BLOB_READ_WRITE_TOKEN
    ? "Couldn't save: connect a Vercel Blob store to this project (it sets BLOB_READ_WRITE_TOKEN), then redeploy."
    : "Couldn't save the content. Check the server logs and try again.";
}
