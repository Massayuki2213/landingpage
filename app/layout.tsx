import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/data/site";
import SmoothScroll from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: `${site.name} — Mural de Projetos`,
  description: site.heroSubtitle,
  openGraph: {
    title: `${site.name} — Mural de Projetos`,
    description: site.heroSubtitle,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#050507",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="antialiased">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
