import "server-only";

import { cookies } from "next/headers";
import { io } from "next/cache";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/auth";

/** Re-checks the admin session inside every page, action and route handler. */
export async function isAdmin() {
  const store = await cookies();
  // The expiry check reads the clock: tell Next.js this is request-time work.
  await io();
  return verifySessionToken(store.get(SESSION_COOKIE)?.value);
}
