/**
 * Visual QA: captures the running site at several widths and reports console
 * errors, failed requests and horizontal overflow.
 *
 *   npm run start -- -p 3100
 *   npx tsx scripts/qa-screenshots.ts http://localhost:3100
 *
 * Output: .screenshots/qa/<width>.png (full page) and <width>-hero.png.
 */
import { chromium } from "playwright";
import fs from "node:fs/promises";
import path from "node:path";

const base = process.argv[2] ?? "http://localhost:3100";
const OUT = path.resolve(__dirname, "..", ".screenshots", "qa");
const widths = [1440, 1024, 768, 390];

(async () => {
  await fs.mkdir(OUT, { recursive: true });
  const browser = await chromium.launch();
  for (const width of widths) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    const problems: string[] = [];
    page.on("console", (m) => m.type() === "error" && problems.push(`console: ${m.text()}`));
    page.on("pageerror", (e) => problems.push(`pageerror: ${e.message}`));
    page.on("requestfailed", (r) => problems.push(`requestfailed: ${r.url()}`));
    page.on("response", (r) => r.status() >= 400 && problems.push(`HTTP ${r.status()}: ${r.url()}`));

    await page.goto(base, { waitUntil: "networkidle" });
    await page.screenshot({ path: path.join(OUT, `${width}-hero.png`) });
    // Scroll through so every reveal animation and lazy image triggers.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 500) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 120));
      }
    });
    await page.waitForTimeout(1200);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (overflow > 0) problems.push(`horizontal overflow: ${overflow}px`);
    await page.screenshot({ path: path.join(OUT, `${width}.png`), fullPage: true });
    console.log(`${width}px: ${problems.length ? "\n  " + problems.join("\n  ") : "OK"}`);
    await page.close();
  }
  await browser.close();
})();
