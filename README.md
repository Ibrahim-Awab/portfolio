# Portfolio Build Plan — Ibrahim Awab

> **Status:** Built. All sections are implemented and QA'd. See [Getting started](#getting-started) at the end of this file.

## Context
`d:\portfolio` is empty. The goal is a premium, dark-themed, single-page Next.js portfolio. It should present Ibrahim as a backend-focused Full Stack Engineer to recruiters and international clients. Content comes from the CV (`C:\Users\ibrah\Downloads\Ibrahim_Awab_Resume.pdf`) and the project brief. Screenshots must be real captures of the 6 live sites.

---

## 1. Content Source of Truth (from CV + brief)

| Item | Value used |
|---|---|
| Name / Title | Ibrahim Awab, Full Stack Engineer, Backend-Focused |
| Location | Islamabad, Pakistan (Open to Remote) |
| Experience | **Backend Engineer, Vizz Web Solutions Pvt. Ltd, Islamabad**, Aug 2023 – Present (only role on CV) |
| Education | B.S. Computer Science, Riphah International University, Sep 2019 – Jun 2023 |
| Extra | Teaching Assistant, Database Management Systems (Riphah) |
| Email / Phone | ibrahimawab50@gmail.com / +92-304-5144125 |
| LinkedIn | https://www.linkedin.com/in/ibrahim-awab/ |
| GitHub | https://github.com/Ibrahim-Awab (profile; brief's `/Ibrahim-Awab/Ibrahim-Awab` is the profile-README repo) |
| CV download | copy the PDF to `public/Ibrahim_Awab_Resume.pdf` |

**Experience bullets** (condensed from the CV and brief, nothing invented):
- Backend services and REST APIs (Node.js, Express, MongoDB, Redis), with a modular architecture shared across client platforms
- RAG/LLM integration (ChromaDB, Ollama, prompt engineering) to automate workflows
- US marine/yacht dealer platforms: Figma to production, reusable modules, lead/form/inventory management, admin panels, AWS
- Shopify automation: Admin API product imports, Dockmaster sync, Redis caching, cron jobs. 3 stores taken from Figma to production with Stripe/PayPal
- ToursBayt Odoo.sh platform for a UAE client: modules, DNS/domain, templates, handover
- Blockchain trading data system (class-based backend + Next.js admin dashboard)
- LinkedIn engagement-analysis algorithm; internal HRMS (PHP/MySQL)

**Extra CV-only skills to include:** PHP, SQL, Liquid, Gemini, Ollama, Prompt Engineering, Stripe, PayPal, CI/CD, DNS, Microservices, Bootstrap/jQuery (minor tier).

### ⚠️ Discrepancies — my defaults (tell me if any are wrong)
1. **Years:** the CV says "3.5 years" and the brief says "3+". I'll use **"3+ years"** everywhere.
2. **DocQA stack:** the CV's "AI Knowledge Assistant" uses *Gemini embeddings + PyPDF*. The brief's DocQA uses *Sentence Transformers + OpenAI*. I'll treat DocQA as described in the brief, because it's the live project and I'll check its stack against the live app.
3. **LangChain:** it's in the brief's skill list but **not on the CV**, so I'll **leave it out** unless you confirm it.
4. **Marine/yacht sites:** not named on the CV, but the brief clearly lists them as your work under Vizz. Shown as client work, with no client names beyond the site domains.
5. **Contact form:** no email backend is configured, so there's **no form**. You get direct mailto/tel/LinkedIn/GitHub actions plus a "copy email" button. (Resend can be added later if you want a working form.)

---

## 2. Screenshot Collection (Phase 1, before any UI work)
- Tool: **Playwright (Chromium)**, installed as a devDependency. The script lives in `scripts/capture-screenshots.ts`.
- Viewport **1440×900 @2x**, waits for network idle and dismisses cookie popups where possible. Captures one viewport-sized "hero" shot plus a full-page shot for each site.
- Output: `public/projects/<slug>/*.webp` (converted with `sharp`, quality ~80, max width 2400).

| # | Site | Shots |
|---|---|---|
| 1 | DocQA `https://16.179.250.86.sslip.io/` | login → log in with the demo creds → dashboard, documents list, a Q&A answer with sources (uses an existing doc, or uploads a small sample text file if the list is empty) |
| 2 | tgyg.com | home + 1 inventory page |
| 3 | waterworldinc.com | home + 1 inventory page |
| 4 | singletonmarine.com | home + 1 inventory page |
| 5 | toursbayt.com | home + 1 tour/package page |
| 6 | buywakeworks.com | home + 1 collection + 1 product |

- **No TLS bypass.** If a certificate is invalid or a site blocks headless browsers, I'll report it, use a clearly labeled placeholder (no fake UI), and continue.
- I'll check every image by eye before using it.

---

## 3. Tech Stack & Architecture
- **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4 + shadcn/ui + lucide-react.** Node 20.15.1 is installed, which is ≥20.9, so it's compatible.
- Static (`output` default, fully SSG). Server Components by default, with `"use client"` only for interactive bits.
- **No animation library:** a small `useInView` IntersectionObserver hook plus CSS transitions. `prefers-reduced-motion` is respected.
- Fonts via `next/font`: **Geist Sans** (UI/headings) + **JetBrains Mono** (labels and code accents).

```
d:\portfolio
├─ app/                layout.tsx (metadata, OG/Twitter, fonts), page.tsx, globals.css,
│                      opengraph-image.tsx, icon.svg, robots.ts, sitemap.ts
├─ components/
│  ├─ layout/          navbar.tsx, mobile-menu.tsx, footer.tsx, back-to-top.tsx
│  ├─ sections/        hero, about, specializations, experience, projects, skills, contact
│  ├─ projects/        docqa-showcase, marine-gallery, toursbayt-feature,
│  │                   buywakeworks-pipeline, shopify-themes-panel
│  ├─ visuals/         architecture-diagram.tsx (hero SVG), rag-pipeline.tsx, sync-flow.tsx
│  └─ ui/              shadcn primitives + section-heading, tech-badge, reveal, browser-frame
├─ content/            profile.ts, experience.ts, projects.ts, skills.ts  (all copy lives here)
├─ lib/                utils.ts, use-in-view.ts
├─ public/             Ibrahim_Awab_Resume.pdf, projects/<slug>/*.webp
└─ scripts/            capture-screenshots.ts
```
All copy goes in typed `content/*.ts` files, so it can be edited without touching components.

---

## 4. Design System
- **Background:** near-black `#0A0B0D` with charcoal surfaces `#111318` / `#16191F` and hairline borders `white/8%`.
- **Accent:** a single **teal-mint `#5EEAD4`** (links, active nav, focus rings), plus a **warm amber `#F5B84A`** used only sparingly for "live"/status markers. No rainbow gradients.
- **Texture:** a faint dot grid plus one soft radial glow behind the hero. Glass (`backdrop-blur`) is used only on the navbar and floating cards.
- **Type scale:** display 64/72 → h2 40 → body 16–17/1.7. Section eyebrows use mono, e.g. `// 03 — projects`.
- **Motion:** 400–600ms fade/translate-up reveals, hover lifts on cards, and image zoom inside browser frames.
- Screenshots are shown in a **custom browser-chrome frame** (traffic lights + URL bar showing the real domain). This makes them read as real products.

---

## 5. Sections (single page, anchor IDs)
1. **Navbar:** sticky glass bar, "IA" monogram + name, links (Home/About/Experience/Projects/Skills/Contact), active-section highlight via IntersectionObserver, **Let's Talk** button, accessible mobile sheet menu.
2. **Hero (`#home`):** name, title, the brief's intro paragraph, 4 focus chips (Backend · System Design · APIs & Integrations · Automation & AI), buttons for View My Work / Download CV / Contact, GitHub + LinkedIn icons, and an "Open to remote · Islamabad" status pill. **Right side:** an animated **SVG system-architecture diagram** (Client → API Gateway → Services → MongoDB / Redis / ChromaDB / 3rd-party APIs) with subtle flowing packets on the edges. It's code-drawn, with no stock imagery.
3. **About (`#about`):** a short 3-paragraph bio plus a scannable fact grid: years of experience, US/UAE clients, current role, education. Only real, non-invented facts.
4. **What I Specialize In:** 6 tiles. Each has a **mini technical illustration** (tiny SVG: layered stack, module graph, request/response, plug connectors, cron clock/queue, vector dots) instead of a generic icon.
5. **Experience (`#experience`):** a vertical timeline with a Vizz Web Solutions card (role, dates, location, grouped bullets: *Backend & APIs / Integrations & Automation / Client Platforms / AI*), then Education + the TA role as a smaller secondary entry.
6. **Projects (`#projects`):** each project gets a different layout.
   - **DocQA (flagship, full width):** large framed screenshot with tabs to switch between app screens, an animated RAG pipeline strip (Upload → Chunk → Embed → ChromaDB → Cosine search → LLM answer), a quality badge row (341 pytest · Playwright E2E · Retrieval eval), the stack, Live Demo, and the demo credentials in a copyable box.
   - **US Marine & Yacht Dealers:** an **interactive gallery** with 3 site tabs, a main framed screenshot, thumbnails, a per-site live link, and a contributions list that presents them as one platform engagement.
   - **BuyWakeWorks:** a split layout with a **sync-flow diagram** on one side (Dockmaster API → fetch → transform → Redis → conditional update → Shopify, ⏱ every 15 min) and the store screenshots on the other. The engineering side comes first.
   - **ToursBayt:** a reversed split with the screenshot, Odoo-focused contributions, and a note on Odoo Online experience.
   - **Shopify Theme Development:** a compact, text-led panel (Figma → Liquid workflow steps). **No screenshots or invented client names/URLs.**
   - Every project shows: overview, role, stack badges, key features, and a link where one exists. Screenshots open in a lightbox (shadcn Dialog).
7. **Skills (`#skills`):** a **core tier** of large feature cards (Node.js, Express.js, MongoDB, Python, TypeScript, Next.js), then grouped categories (Backend · Databases · Frontend · AI & LLM · Platforms & Tools · Practices) as smaller badges.
8. **Contact (`#contact`):** the heading "Have a project in mind? Let's build something great.", large clickable cards for Email (with copy), Phone, LinkedIn, GitHub, and a Download CV button.
9. **Footer:** name, title, social icons, © {current year}, back-to-top. A floating back-to-top button also appears after scrolling.

---

## 6. SEO, Accessibility, Performance
- `metadata` with title template, description, keywords, canonical, **Open Graph + Twitter card** (generated `opengraph-image.tsx`), `robots.ts`, `sitemap.ts`, and JSON-LD `Person` schema.
- Semantic landmarks (`header/nav/main/section/footer`), one `h1`, a skip-link, visible focus rings, ARIA on the menu and tabs, AA contrast, and descriptive alt text on every screenshot.
- `next/image` with explicit sizes, `priority` only on the hero/DocQA image, and lazy loading for the rest. WebP assets. No heavy client JS.
- Target: Lighthouse ≥95 on Performance, Accessibility, Best Practices and SEO.

---

## 7. Execution Order (after you say continue)
1. Scaffold: `npx create-next-app@latest` (TS, Tailwind, App Router, ESLint), `shadcn init`, add button/dialog/tabs/sheet/badge/tooltip. Install lucide-react; dev deps playwright + sharp + tsx.
2. Run the screenshot capture script, then review and optimize the images.
3. Content files, design tokens, then layout components, then sections top to bottom, then project showcases.
4. QA pass (below), fix issues, and give you a final summary that lists any inaccessible sites.

## 8. Verification
- `npm run lint`, `npm run build` (must pass with no type errors), and `npm run start`.
- A Playwright check script screenshots the finished page at **1440 / 1024 / 768 / 390** widths. I review the results for layout breaks and console errors.
- Link check: every external link (6 project sites, LinkedIn, GitHub, mailto/tel) and the CV download return valid targets.
- Lighthouse run (Chrome DevTools/CLI) on the production build, with fixes for anything below target.
- Reduced-motion and keyboard-only navigation check.


---

## Getting started

```bash
npm install
npm run dev            # http://localhost:3000
npm run build && npm run start
```

Copy `.env.example` to `.env.local` and fill it in (see **Admin** below).

Set `NEXT_PUBLIC_SITE_URL` to your domain once you have one (e.g. `https://example.com`). Canonical, Open Graph, robots and sitemap URLs use it. On Vercel, the production `*.vercel.app` URL is used until you set it; locally, the fallback is `http://localhost:3000`.

### Admin (`/admin`)
A built-in CMS edits every section without touching code: hero and profile, about, specializations, experience and education, all projects (text, links, screenshots, show/hide), skills, contact, SEO, and the CV PDF. Saving publishes immediately; the public page is cached and revalidated on save.

| Env var | Purpose |
|---|---|
| `ADMIN_USERNAME`, `ADMIN_PASSWORD` | Login for `/admin`. Kept in env vars, never in code. |
| `ADMIN_SESSION_SECRET` | 32+ random characters used to sign the session cookie. |
| `BLOB_READ_WRITE_TOKEN` | Set automatically when a Vercel Blob store is connected. Required on Vercel. |

**Storage.** With a Blob store connected, content is saved as `cms/content.json` and uploads go to `uploads/` in the store. Without one (local dev or a self-hosted server), content goes to `.data/content.json` and uploads go to `.data/uploads/`; that folder is git-ignored. Until the first save, the defaults in `content/defaults.ts` are shown.

**Deploying on Vercel**
1. Import the repo into Vercel.
2. Go to Project → Settings → Environment Variables and add `ADMIN_USERNAME`, `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET`.
3. Go to Project → Storage → Create → Blob, choose **public** access, and connect it to the project.
4. Redeploy, then sign in at `https://<your-app>.vercel.app/admin`.

**Security.** The session is an HMAC-signed, httpOnly cookie that lasts 7 days. Login attempts are throttled. `proxy.ts` guards `/admin`, and every server action and upload route re-checks the session itself. Uploads are limited to 4 MB and to PDF/PNG/JPG/WebP, which is verified by file signature. Every save is validated against the schema in `content/schema.ts`. `/admin` is `noindex` and disallowed in `robots.txt`.

### Editing content in code
The content shape lives in `content/schema.ts` (zod) and the original copy lives in `content/defaults.ts`. To add a new field, add it to both files, then render it in the section component; the admin form picks it up automatically.

### Screenshots
Project screenshots are real captures of the live sites, made with Playwright:

```bash
npx playwright install chromium
npx tsx scripts/capture-screenshots.ts               # all sites
npx tsx scripts/capture-screenshots.ts docqa tgyg    # selected targets
```

Optimized WebP files are written to `public/projects/<slug>/`. Raw PNGs go to `.screenshots/` (git-ignored).

### QA scripts
With a production server running on port 3100 (`npm run start -- -p 3100`):

```bash
npx tsx scripts/qa-screenshots.ts http://localhost:3100   # 1440/1024/768/390 captures, console errors, overflow
npx tsx scripts/qa-interactions.ts http://localhost:3100  # navigation, tabs, lightbox, gallery, mobile menu, CV, metadata
npx tsx scripts/qa-admin.ts http://localhost:3100         # admin login, save, upload, hide/show, restore (local only!)
```

`qa-admin.ts` reads `ADMIN_USERNAME` and `ADMIN_PASSWORD` from the environment. It finishes with **Restore defaults**, so only run it against a local server.

### Last QA results
- Lighthouse (mobile): Performance 93 · Accessibility 100 · Best Practices 100 · all SEO audits pass. LCP 1.1 s, CLS 0.
- 18/18 admin checks pass (auth, validation, save → live page, upload, hide/renumber, restore, logout, mobile).
- 20/20 interaction checks pass. No console errors or horizontal overflow at any tested width.