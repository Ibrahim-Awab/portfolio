/**
 * Captures real screenshots of the portfolio's project websites.
 *
 *   npx tsx scripts/capture-screenshots.ts            # capture everything
 *   npx tsx scripts/capture-screenshots.ts tgyg docqa # capture selected targets
 *
 * Raw PNGs go to .screenshots/raw (git-ignored). Optimized WebP files go to
 * public/projects/<slug>/. TLS errors are never ignored: an inaccessible
 * site is reported and skipped.
 */
import { chromium, type Page } from "playwright";
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(__dirname, "..");
const RAW_DIR = path.join(ROOT, ".screenshots", "raw");
const OUT_DIR = path.join(ROOT, "public", "projects");
const VIEWPORT = { width: 1440, height: 900 };

type Shot = {
  name: string;
  url?: string;
  /** Runs after navigation; use for clicking through an app. */
  action?: (page: Page) => Promise<void>;
  fullPage?: boolean;
  /** Visit only (e.g. to accept a cookie notice); no file is saved. */
  discard?: boolean;
};
type Target = {
  slug: string;
  shots: Shot[];
  /** HTTP Basic Auth credentials, for apps protected at the server level. */
  httpCredentials?: { username: string; password: string };
  colorScheme?: "light" | "dark";
};

// Public demo credentials, published on the portfolio itself.
const DOCQA = "https://16.179.250.86.sslip.io";

const targets: Record<string, Target> = {
  docqa: {
    slug: "docqa",
    httpCredentials: { username: "demo", password: "docqa-7658" },
    colorScheme: "dark",
    shots: [
      { name: "dashboard", url: `${DOCQA}/` },
      { name: "documents", url: `${DOCQA}/documents` },
      { name: "chat", url: `${DOCQA}/chat` },
      { name: "settings", url: `${DOCQA}/settings` },
    ],
  },
  tgyg: {
    slug: "tgyg",
    shots: [
      { name: "home", url: "https://www.tgyg.com/", fullPage: true },
      { name: "inventory", url: "https://www.tgyg.com/search/condition-new" },
    ],
  },
  waterworld: {
    slug: "waterworld",
    shots: [
      { name: "home", url: "https://waterworldinc.com/", fullPage: true },
      { name: "inventory", url: "https://waterworldinc.com/boats-for-sale" },
    ],
  },
  singleton: {
    slug: "singleton",
    shots: [
      { name: "home", url: "https://www.singletonmarine.com/", fullPage: true },
      { name: "inventory", url: "https://www.singletonmarine.com/search/condition-used" },
    ],
  },
  toursbayt: {
    slug: "toursbayt",
    shots: [
      { name: "home", url: "https://www.toursbayt.com/", fullPage: true },
      { name: "packages", url: "https://www.toursbayt.com/holiday-packages" },
      { name: "tour", url: "https://www.toursbayt.com/tour/dubai-luxury-package" },
    ],
  },
  buywakeworks: {
    slug: "buywakeworks",
    shots: [
      // Warm-up visit (not saved): accepts the cookie notice so later pages load without it.
      { name: "warmup", url: "https://buywakeworks.com/", action: dismissShopifyPopups, discard: true },
      {
        name: "collection",
        url: "https://buywakeworks.com/collections/hyperlite-ronix-wakeboards",
        action: dismissShopifyPopups,
      },
      { name: "home", url: "https://buywakeworks.com/", fullPage: true, action: dismissShopifyPopups },
    ],
  },
};

async function dismissOverlays(page: Page) {
  const labels = [
    /^accept( all)?( cookies)?$/i,
    /^agree$/i,
    /^got it$/i,
    /^close( dialog| teaser| popup)?$/i,
    /^no,? thanks$/i,
    /^dismiss$/i,
    /^ok$/i,
  ];
  for (const label of labels) {
    for (const role of ["button", "link"] as const) {
      const btn = page.getByRole(role, { name: label }).first();
      if (await btn.isVisible().catch(() => false)) await btn.click({ timeout: 2000 }).catch(() => {});
    }
  }
  await page.keyboard.press("Escape").catch(() => {});
}

/** Accepts the store's cookie notice and closes the discount teaser, as a visitor would. */
async function dismissShopifyPopups(page: Page) {
  // Both popups appear a few seconds after load, so wait for them before dismissing.
  const agree = page.getByText(/^agree$/i).first();
  if (await agree.waitFor({ state: "visible", timeout: 8000 }).then(() => true, () => false)) {
    await agree.click({ timeout: 3000 }).catch(() => {});
  }
  // The teaser's close control sits next to its "5% off" label.
  const teaser = page.getByText(/^\s*5% off\s*$/i).first();
  if (await teaser.waitFor({ state: "visible", timeout: 3000 }).then(() => true, () => false)) {
    const close = teaser.locator("xpath=following::*[self::button or @role='button' or name()='svg'][1]");
    await close.click({ timeout: 3000 }).catch(() => {});
  }
  await page.waitForTimeout(800);
}

async function settle(page: Page) {
  await page.waitForLoadState("networkidle", { timeout: 20000 }).catch(() => {});
  // Trigger lazy-loaded images, then return to the top.
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 700) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(1500);
}

async function toWebp(rawFile: string, outFile: string, fullPage: boolean) {
  let img = sharp(rawFile);
  const meta = await img.metadata();
  // Cap very tall full-page captures so they stay light.
  if (fullPage && meta.height && meta.width && meta.height > meta.width * 4) {
    img = img.extract({ left: 0, top: 0, width: meta.width, height: meta.width * 4 });
  }
  await img.resize({ width: 2400, withoutEnlargement: true }).webp({ quality: 80 }).toFile(outFile);
}

async function run() {
  const only = process.argv.slice(2);
  const selected = Object.entries(targets).filter(([k]) => only.length === 0 || only.includes(k));
  await fs.mkdir(RAW_DIR, { recursive: true });

  const browser = await chromium.launch();
  const report: string[] = [];

  for (const [key, target] of selected) {
    const context = await browser.newContext({
      viewport: VIEWPORT,
      deviceScaleFactor: 2,
      httpCredentials: target.httpCredentials,
      colorScheme: target.colorScheme ?? "light",
      userAgent:
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36",
    });
    const page = await context.newPage();
    const outDir = path.join(OUT_DIR, target.slug);
    await fs.mkdir(outDir, { recursive: true });

    try {
      for (const shot of target.shots) {
        if (shot.url) await page.goto(shot.url, { waitUntil: "domcontentloaded", timeout: 60000 });
        await dismissOverlays(page);
        if (shot.action) await shot.action(page);
        await settle(page);
        await dismissOverlays(page);
        if (shot.discard) continue;

        const raw = path.join(RAW_DIR, `${target.slug}-${shot.name}.png`);
        await page.screenshot({ path: raw, fullPage: false });
        await toWebp(raw, path.join(outDir, `${shot.name}.webp`), false);
        if (shot.fullPage) {
          const rawFull = path.join(RAW_DIR, `${target.slug}-${shot.name}-full.png`);
          await page.screenshot({ path: rawFull, fullPage: true });
          await toWebp(rawFull, path.join(outDir, `${shot.name}-full.webp`), true);
        }
        report.push(`OK   ${key}/${shot.name}  ${page.url()}`);
      }
    } catch (err) {
      report.push(`FAIL ${key}: ${(err as Error).message.split("\n")[0]}`);
    } finally {
      await context.close();
    }
  }

  await browser.close();
  console.log(report.join("\n"));
}

run();
