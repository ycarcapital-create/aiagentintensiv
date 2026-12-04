import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Manrope, Unbounded } from "next/font/google";
import { SITE_URL } from "@/config";
import { content } from "@/content";
import "./globals.css";

const unbounded = Unbounded({
  subsets: ["latin", "cyrillic"],
  variable: "--font-unbounded",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: content.meta.title,
  description: content.meta.description,
  icons: { icon: "/images/asimo-logo.png" },
  openGraph: {
    title: content.meta.ogTitle,
    description: content.meta.description,
    locale: "ru_RU",
    type: "website",
    url: SITE_URL,
    siteName: "ASIMO",
    images: [{ url: "/images/og.png", width: 1200, height: 630, alt: content.meta.ogTitle }],
  },
  twitter: {
    card: "summary_large_image",
    title: content.meta.ogTitle,
    description: content.meta.description,
    images: ["/images/og.png"],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru" className={`${unbounded.variable} ${manrope.variable}`}>
      <body className="grain bg-[#05070b] text-slate-100 antialiased">{children}</body>
    </html>
  );
}
