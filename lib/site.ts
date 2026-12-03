/**
 * Absolute base URL for canonical, Open Graph and sitemap URLs.
 * Set NEXT_PUBLIC_SITE_URL to your domain; on Vercel the production
 * deployment URL is used automatically until you do.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

/** tel: link from a display phone number such as "+92-304-5144125". */
export function phoneHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

/** Hostname without "www." for display, tolerant of partial URLs. */
export function displayHost(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

/** Suggested file name for the CV download, e.g. "Ibrahim_Awab_Resume.pdf". */
export function cvFileName(name: string) {
  return `${name.trim().replace(/[^\w-]+/g, "_") || "Resume"}_Resume.pdf`;
}

/** Files uploaded in local mode are served by a route handler, not the image optimizer. */
export function isLocalUpload(src: string) {
  return src.startsWith("/uploads/");
}
