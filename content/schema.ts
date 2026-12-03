import { z } from "zod";

/**
 * The whole editable site, validated on every save so a bad edit can never
 * break the live page. Limits keep a single document small and well-formed.
 *
 * Text fields may use *asterisks* to highlight words in the accent color
 * (section titles only).
 */

const text = (max = 300) => z.string().trim().max(max);
const longText = (max = 3000) => z.string().trim().max(max);
const list = <T extends z.ZodType>(item: T, max = 60) => z.array(item).max(max);
/** A link: absolute http(s) URL, mailto/tel, site-relative path or in-page anchor. */
const href = z
  .string()
  .trim()
  .max(500)
  .refine((v) => v === "" || /^(https?:\/\/|mailto:|tel:|\/|#)/i.test(v), "Must start with https://, mailto:, tel:, / or #");
/** An image or file location: site-relative path or https URL (e.g. Vercel Blob). */
const asset = z
  .string()
  .trim()
  .max(500)
  .refine((v) => v === "" || /^(https:\/\/|\/)/i.test(v), "Must be an uploaded file, a /path or an https:// URL");

const step = z.object({ step: text(60), detail: text(120) });

export const screenshotSchema = z.object({
  src: asset,
  fullSrc: asset.optional().default(""),
  alt: text(300),
  label: text(40),
  url: text(200),
});

const sectionHead = {
  eyebrow: text(40),
  title: text(160),
  description: longText(600).optional().default(""),
};

export const glyphs = ["backend", "system-design", "api", "integrations", "automation", "ai"] as const;

export const siteSchema = z.object({
  seo: z.object({
    title: text(120),
    description: longText(300),
    keywords: list(text(60), 40),
  }),

  profile: z.object({
    name: text(80),
    initials: text(4),
    title: text(80),
    subtitle: text(120),
    location: text(80),
    availability: text(80),
    email: z.string().trim().max(120).email(),
    phone: text(40),
    linkedin: href,
    github: href,
    cv: asset,
    intro: list(longText(800), 6),
    focusAreas: list(text(60), 8),
  }),

  about: z.object({
    ...sectionHead,
    paragraphs: list(longText(1200), 8),
    highlights: list(z.object({ label: text(60), value: text(60) }), 8),
    pillarsTitle: text(60),
    pillars: list(text(80), 16),
  }),

  specializations: z.object({
    ...sectionHead,
    items: list(
      z.object({
        title: text(80),
        body: longText(400),
        tags: list(text(30), 6),
        glyph: z.enum(glyphs),
      }),
      12,
    ),
  }),

  experience: z.object({
    ...sectionHead,
    jobs: list(
      z.object({
        role: text(80),
        company: text(120),
        location: text(80),
        period: text(60),
        current: z.boolean(),
        summary: longText(800),
        groups: list(z.object({ title: text(60), points: list(longText(600), 12) }), 8),
      }),
      10,
    ),
    education: list(
      z.object({
        degree: text(120),
        school: text(120),
        location: text(80),
        period: text(60),
        coursework: list(text(60), 16),
        extraRole: text(120),
        extraDetail: longText(600),
      }),
      6,
    ),
  }),

  projects: z.object({
    ...sectionHead,
    docqa: z.object({
      visible: z.boolean(),
      category: text(60),
      name: text(80),
      tagline: text(160),
      liveUrl: href,
      username: text(60),
      password: text(60),
      overview: longText(1500),
      role: longText(800),
      pipeline: list(step, 10),
      features: list(text(200), 12),
      quality: list(z.object({ value: text(12), label: text(40) }), 4),
      stack: list(text(40), 30),
      screenshots: list(screenshotSchema, 8),
    }),
    marine: z.object({
      visible: z.boolean(),
      category: text(60),
      name: text(80),
      tagline: text(160),
      overview: longText(1500),
      contributions: list(text(200), 14),
      stack: list(text(40), 20),
      sites: list(
        z.object({
          name: text(80),
          location: text(60),
          url: href,
          screenshots: list(screenshotSchema, 6),
        }),
        6,
      ),
    }),
    buywakeworks: z.object({
      visible: z.boolean(),
      category: text(60),
      name: text(80),
      tagline: text(160),
      liveUrl: href,
      overview: longText(1500),
      scheduleLabel: text(30),
      flow: list(step, 8),
      contributions: list(text(200), 14),
      stack: list(text(40), 20),
      screenshots: list(screenshotSchema, 6),
    }),
    toursbayt: z.object({
      visible: z.boolean(),
      category: text(60),
      name: text(80),
      tagline: text(160),
      liveUrl: href,
      overview: longText(1500),
      contributions: list(text(200), 14),
      note: longText(400),
      stack: list(text(40), 20),
      screenshots: list(screenshotSchema, 6),
    }),
    shopifyThemes: z.object({
      visible: z.boolean(),
      category: text(60),
      name: text(80),
      tagline: text(160),
      overview: longText(1500),
      workflow: list(step, 8),
      contributions: list(text(200), 14),
      stack: list(text(40), 20),
    }),
  }),

  skills: z.object({
    ...sectionHead,
    core: list(z.object({ name: text(40), note: text(80) }), 12),
    groups: list(z.object({ title: text(60), items: list(text(60), 30) }), 12),
    practicesTitle: text(60),
    practices: list(text(60), 16),
  }),

  contact: z.object({
    eyebrow: text(40),
    headingLine1: text(80),
    headingLine2: text(80),
    text: longText(800),
  }),
});

export type SiteContent = z.infer<typeof siteSchema>;
export type Screenshot = z.infer<typeof screenshotSchema>;
export type Glyph = (typeof glyphs)[number];
