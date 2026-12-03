import type { Metadata, Viewport } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import { getContent } from "@/lib/content-store";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const jetbrainsMono = JetBrains_Mono({ variable: "--font-jetbrains-mono", subsets: ["latin"] });

export async function generateMetadata(): Promise<Metadata> {
  const { seo, profile } = await getContent();
  const [firstName, ...rest] = profile.name.split(" ");
  return {
    metadataBase: new URL(siteUrl),
    title: { default: seo.title, template: `%s | ${profile.name}` },
    description: seo.description,
    applicationName: `${profile.name} Portfolio`,
    authors: [{ name: profile.name, url: profile.linkedin || undefined }],
    creator: profile.name,
    keywords: seo.keywords,
    alternates: { canonical: "/" },
    openGraph: {
      type: "profile",
      url: "/",
      siteName: `${profile.name} Portfolio`,
      title: seo.title,
      description: seo.description,
      locale: "en_US",
      firstName,
      lastName: rest.join(" "),
    },
    twitter: { card: "summary_large_image", title: seo.title, description: seo.description },
    robots: { index: true, follow: true },
  };
}

export const viewport: Viewport = {
  themeColor: "#0a0b0d",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${geistSans.variable} ${jetbrainsMono.variable} dark`}>
      {/* Extensions such as ColorZilla add attributes to <body> before React loads; ignore those. */}
      <body className="min-h-dvh" suppressHydrationWarning>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
