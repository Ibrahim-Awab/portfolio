import type { Metadata, Viewport } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import { profile } from "@/content/profile";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const jetbrainsMono = JetBrains_Mono({ variable: "--font-jetbrains-mono", subsets: ["latin"] });

const title = `${profile.name} | Full Stack Engineer, Backend-Focused`;
const description =
  "Full Stack Engineer with 3+ years of experience in backend engineering, system design, REST APIs, third-party integrations, automation and RAG-based AI applications. Node.js, Python, TypeScript, Next.js.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: title, template: `%s | ${profile.name}` },
  description,
  applicationName: `${profile.name} Portfolio`,
  authors: [{ name: profile.name, url: profile.linkedin }],
  creator: profile.name,
  keywords: [
    "Ibrahim Awab",
    "Full Stack Engineer",
    "Backend Engineer",
    "Node.js",
    "Express.js",
    "Python",
    "FastAPI",
    "TypeScript",
    "Next.js",
    "MongoDB",
    "REST API",
    "System Design",
    "RAG",
    "Shopify",
    "Odoo",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: `${profile.name} Portfolio`,
    title,
    description,
    locale: "en_US",
    firstName: "Ibrahim",
    lastName: "Awab",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a0b0d",
  colorScheme: "dark",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Islamabad", addressCountry: "PK" },
  alumniOf: "Riphah International University",
  worksFor: { "@type": "Organization", name: "Vizz Web Solutions Pvt. Ltd" },
  sameAs: [profile.linkedin, profile.github],
  knowsAbout: ["Backend Engineering", "System Design", "REST APIs", "Node.js", "Python", "Retrieval-Augmented Generation"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${jetbrainsMono.variable} dark`}>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          // Static, trusted content; serialized once at build time.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
