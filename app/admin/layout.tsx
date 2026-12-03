import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Admin · Portfolio CMS" },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return <div className="min-h-dvh bg-background">{children}</div>;
}
