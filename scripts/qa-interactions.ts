/**
 * Interaction QA against a running build:
 *   npx tsx scripts/qa-interactions.ts http://localhost:3100
 */
import { chromium, type Page } from "playwright";
import path from "node:path";

const base = process.argv[2] ?? "http://localhost:3100";
const OUT = path.resolve(__dirname, "..", ".screenshots", "qa");
const results: string[] = [];
const check = (name: string, ok: boolean, detail = "") => results.push(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? `  (${detail})` : ""}`);

async function sectionTop(page: Page, id: string) {
  return page.evaluate((i) => document.getElementById(i)!.getBoundingClientRect().top, id);
}

(async () => {
  const browser = await chromium.launch();

  // --- Desktop -------------------------------------------------------------
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(base, { waitUntil: "networkidle" });

  // Skip link is the first tab stop.
  await page.keyboard.press("Tab");
  check("skip link is first focus", (await page.evaluate(() => document.activeElement?.textContent)) === "Skip to content");

  // Nav link scrolls to section and marks it active.
  await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Experience" }).click();
  await page.waitForTimeout(1200);
  const expTop = await sectionTop(page, "experience");
  check("nav link scrolls to #experience", Math.abs(expTop) < 120, `top=${Math.round(expTop)}`);
  const current = await page.locator('nav[aria-label="Primary"] a[aria-current="location"]').textContent();
  check("active nav item follows scroll", current?.trim() === "Experience", `active=${current}`);

  // DocQA tabs switch the screenshot; arrow keys move between tabs.
  const docqaTabs = page.getByRole("tablist", { name: "DocQA application screens" });
  await docqaTabs.scrollIntoViewIfNeeded();
  await docqaTabs.getByRole("tab", { name: "Documents" }).click();
  const docSrc = await page.locator("#docqa-title").locator("xpath=ancestor::article").locator('[role="tabpanel"] img').getAttribute("src");
  check("DocQA tab switches screenshot", !!docSrc && docSrc.includes("documents"), docSrc ?? "");
  await page.keyboard.press("ArrowRight");
  const focused = await page.evaluate(() => document.activeElement?.textContent);
  check("DocQA tabs support arrow keys", focused === "AI Chat", `focused=${focused}`);

  // Lightbox opens and closes.
  await page.getByRole("button", { name: /Enlarge screenshot: DocQA AI chat/ }).click();
  const dialog = page.getByRole("dialog");
  await dialog.waitFor({ state: "visible", timeout: 3000 }).catch(() => {});
  check("lightbox opens", await dialog.isVisible());
  await page.screenshot({ path: path.join(OUT, "lightbox.png") });
  await page.keyboard.press("Escape");
  await page.waitForTimeout(400);
  check("lightbox closes on Escape", !(await dialog.isVisible()));

  // Marine site switcher swaps gallery and link.
  const picker = page.getByRole("radiogroup", { name: "Choose a dealership website" });
  await picker.scrollIntoViewIfNeeded();
  await picker.getByRole("radio", { name: /Water World/ }).click();
  const visitLink = page.getByRole("link", { name: /^Visit Water World/ });
  check("marine picker switches site", await visitLink.isVisible());
  await page.screenshot({ path: path.join(OUT, "marine-switch.png") });

  // Full-page lightbox for a marine site is scrollable.
  await page.getByRole("button", { name: /Enlarge screenshot: Water World homepage/ }).click();
  await dialog.waitFor({ state: "visible", timeout: 3000 }).catch(() => {});
  const scrollable = await dialog.locator("div.overflow-y-auto").evaluate((el) => el.scrollHeight > el.clientHeight).catch(() => false);
  check("full-page screenshot scrolls in lightbox", scrollable);
  await page.keyboard.press("Escape");

  // CV download is served.
  const cv = await page.request.get(`${base}/Ibrahim_Awab_Resume.pdf`);
  check("CV PDF served", cv.ok() && (cv.headers()["content-type"] ?? "").includes("pdf"), `${cv.status()} ${cv.headers()["content-type"]}`);
  const cvLinks = await page.locator('a[download][href="/Ibrahim_Awab_Resume.pdf"]').count();
  check("Download CV links present", cvLinks >= 2, `count=${cvLinks}`);

  // Metadata endpoints.
  for (const p of ["/opengraph-image", "/robots.txt", "/sitemap.xml", "/icon.svg"]) {
    const r = await page.request.get(`${base}${p}`);
    check(`GET ${p}`, r.ok(), String(r.status()));
  }
  // Longest jump: header CTA to #contact from the top.
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);
  await page.getByRole("banner").getByRole("link", { name: "Let's Talk" }).click();
  await page.waitForTimeout(3500);
  const contactTop = await sectionTop(page, "contact");
  check("Let's Talk scrolls to #contact", Math.abs(contactTop - 80) < 12, `top=${Math.round(contactTop)}`);

  check("no page errors (desktop)", errors.length === 0, errors.join(" | "));
  await page.close();

  // --- Mobile menu ---------------------------------------------------------
  const m = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await m.goto(base, { waitUntil: "networkidle" });
  await m.getByRole("button", { name: "Open menu" }).click();
  await m.getByRole("dialog").waitFor({ state: "visible", timeout: 3000 }).catch(() => {});
  await m.screenshot({ path: path.join(OUT, "mobile-menu.png") });
  await m.getByRole("dialog").getByRole("link", { name: "Projects" }).click();
  await m.waitForTimeout(3500);
  const menuClosed = !(await m.getByRole("dialog").isVisible());
  const projTop = await sectionTop(m, "projects");
  check("mobile menu closes after selection", menuClosed);
  check("mobile menu navigates to #projects", Math.abs(projTop - 80) < 12, `top=${Math.round(projTop)}`);

  await m.evaluate(() => window.scrollTo(0, 0));
  await m.waitForTimeout(300);
  await m.getByRole("button", { name: "Open menu" }).click();
  await m.getByRole("dialog").waitFor({ state: "visible", timeout: 3000 }).catch(() => {});
  await m.getByRole("dialog").getByRole("link", { name: "Contact" }).click();
  await m.waitForTimeout(4000);
  const mContactTop = await sectionTop(m, "contact");
  check("mobile menu navigates to #contact", Math.abs(mContactTop - 80) < 12, `top=${Math.round(mContactTop)}`);
  await m.close();

  await browser.close();
  console.log(results.join("\n"));
})();
