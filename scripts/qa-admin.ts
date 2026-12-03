/**
 * End-to-end check of the /admin CMS against a LOCAL production server.
 * WARNING: it edits content and finishes with "Restore defaults". Never run it against the live site.
 *   ADMIN_USERNAME=... ADMIN_PASSWORD=... npx tsx scripts/qa-admin.ts http://localhost:3100
 */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const BASE = process.argv[2] ?? "http://localhost:3100";
const USER = process.env.ADMIN_USERNAME ?? "";
const PASS = process.env.ADMIN_PASSWORD ?? "";
if (!USER || !PASS) throw new Error("Set ADMIN_USERNAME and ADMIN_PASSWORD");
const OUT = path.join(process.cwd(), ".screenshots", "admin");
mkdirSync(OUT, { recursive: true });

const results: { name: string; ok: boolean; info?: string }[] = [];
const check = (name: string, ok: boolean, info?: string) => {
  results.push({ name, ok, info });
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${info ? `  (${info})` : ""}`);
};

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));

  // 1. Unauthenticated access is redirected
  const r = await page.goto(`${BASE}/admin`);
  check("unauthenticated /admin redirects to login", page.url().endsWith("/admin/login"), page.url());
  check("login page responds 200", r?.status() === 200);

  const api = await page.request.post(`${BASE}/admin/api/upload`, { multipart: { kind: "image" } });
  check("upload API rejects anonymous requests", api.status() === 401, String(api.status()));

  // 2. Wrong password
  await page.fill("#username", USER);
  await page.fill("#password", PASS + "-wrong");
  await page.click("button[type=submit]");
  await page.getByText("Incorrect username or password.").waitFor({ timeout: 10000 });
  check("wrong password shows error", true);

  // 3. Correct login
  await page.fill("#password", PASS);
  await page.click("button[type=submit]");
  await page.waitForURL(`${BASE}/admin`, { timeout: 15000, waitUntil: "commit" });
  await page.getByRole("heading", { name: "Hero & profile" }).waitFor();
  check("login succeeds and editor loads", true);
  await page.screenshot({ path: path.join(OUT, "editor-profile.png"), fullPage: false });

  const cookies = await page.context().cookies();
  const session = cookies.find((c) => c.name === "admin_session");
  check("session cookie is httpOnly", Boolean(session?.httpOnly));

  // 4. Edit hero availability + about title, save
  const stamp = `QA ${Date.now().toString().slice(-5)}`;
  const avail = page.getByLabel("Availability badge");
  const originalAvail = await avail.inputValue();
  await avail.fill(`${originalAvail} ${stamp}`);
  await page.getByRole("button", { name: "About" }).click();
  await page.getByRole("heading", { name: "About", exact: true }).waitFor();
  await page.screenshot({ path: path.join(OUT, "editor-about.png") });
  await page.getByRole("button", { name: "Save" }).click();
  await page.getByText("Saved. Your changes are live on the site.").waitFor({ timeout: 15000 });
  check("save succeeds", true);

  // 5. Frontend reflects the change immediately
  const front = await browser.newPage();
  await front.goto(BASE);
  const shown = await front.getByText(stamp).count();
  check("frontend shows saved change", shown > 0);
  await front.close();

  // 6. Validation error path: invalid email
  await page.getByRole("button", { name: "Hero & profile" }).click();
  const email = page.getByLabel("Email");
  const originalEmail = await email.inputValue();
  await email.fill("not-an-email");
  await page.getByRole("button", { name: "Save" }).click();
  await page.getByText("Some fields need attention.").waitFor({ timeout: 10000 });
  check("invalid email is rejected with a message", true);
  await email.fill(originalEmail);

  // 7. Upload an image into a DocQA screenshot
  await page.getByRole("button", { name: "Projects" }).click();
  await page.locator("summary", { hasText: "DocQA" }).first().click();
  const fileInput = page.locator('input[type=file][accept*="image"]').first();
  await fileInput.setInputFiles(path.join(process.cwd(), "public", "projects", "docqa", "chat.webp"));
  await page.waitForFunction(() => [...document.querySelectorAll("input")].some((i) => i.value.startsWith("/uploads/") || i.value.includes("blob.vercel-storage.com")), null, { timeout: 20000 });
  const uploaded = await page.evaluate(() => [...document.querySelectorAll("input")].map((i) => i.value).find((v) => v.startsWith("/uploads/")));
  check("image upload returns a URL", Boolean(uploaded), uploaded);
  if (uploaded) {
    const res = await page.request.get(`${BASE}${uploaded}`);
    check("uploaded file is served", res.status() === 200 && (res.headers()["content-type"] ?? "").includes("image/webp"));
  }
  await page.screenshot({ path: path.join(OUT, "editor-projects.png"), fullPage: false });

  // 8. Hide a project, save, check frontend; then restore everything
  await page.getByRole("switch").first().click(); // DocQA "Show on the site"
  await page.getByRole("button", { name: "Save" }).click();
  await page.getByText("Saved. Your changes are live on the site.").waitFor({ timeout: 15000 });
  const front2 = await browser.newPage();
  await front2.goto(BASE);
  check("hidden project disappears from frontend", (await front2.locator("#docqa-title").count()) === 0);
  const eyebrow = await front2.locator("#marine-title").locator("xpath=preceding-sibling::*[1]").textContent() ?? "";
  check("next project renumbered to 01", eyebrow.trim().startsWith("01"), JSON.stringify(eyebrow));
  await front2.close();

  page.once("dialog", (d) => d.accept());
  await page.getByRole("button", { name: "Restore defaults" }).first().click();
  await page.getByText("Original content restored and live.").waitFor({ timeout: 15000 });
  const front3 = await browser.newPage();
  await front3.goto(BASE);
  check("restore defaults brings DocQA back", (await front3.locator("#docqa-title").count()) === 1);
  check("restore removes test stamp", (await front3.getByText(stamp).count()) === 0);
  await front3.close();

  // 9. Logout
  await page.getByRole("button", { name: "Log out" }).click();
  await page.waitForURL(`${BASE}/admin/login`, { waitUntil: "commit" });
  const again = await page.goto(`${BASE}/admin`);
  check("logout ends the session", page.url().endsWith("/admin/login"), String(again?.status()));

  // 10. Mobile layout of the editor
  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await mobile.goto(`${BASE}/admin/login`);
  await mobile.fill("#username", USER);
  await mobile.fill("#password", PASS);
  await mobile.click("button[type=submit]");
  await mobile.waitForURL(`${BASE}/admin`, { waitUntil: "commit" });
  await mobile.getByRole("heading", { name: "Hero & profile" }).waitFor();
  const overflow = await mobile.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  check("mobile editor has no horizontal overflow", overflow <= 0, `${overflow}px`);
  await mobile.screenshot({ path: path.join(OUT, "editor-mobile.png") });

  check("no console errors", errors.length === 0, errors.slice(0, 3).join(" | "));
  await browser.close();
  writeFileSync(path.join(OUT, "results.json"), JSON.stringify(results, null, 2));
  const failed = results.filter((r) => !r.ok).length;
  console.log(`\n${results.length - failed}/${results.length} passed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
