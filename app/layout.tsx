import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FFBC00",
  viewportFit: "cover",
};

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const BASE_URL = "https://roofix.com.au";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  alternates: {
    canonical: "/",
  },
  title: "Roofix - Roofing & Gutters",
  description:
    "We've got you covered. Roofing and gutters across Sydney. New roof, re-roof, roof restoration, gutters, repairs and inspections. Licensed, insured. Written warranty. Free quotes.",
  keywords: [
    "roofing Sydney",
    "gutters Sydney",
    "roof repair Sydney",
    "roof replacement Sydney",
    "gutter installation Sydney",
    "Roofix",
  ],
  openGraph: {
    type: "website",
    locale: "en_AU",
    siteName: "Roofix - Roofing & Gutters",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: `${BASE_URL}/favicon.ico`, type: "image/x-icon", sizes: "any" },
      { url: `${BASE_URL}/favicon-16x16.png`, type: "image/png", sizes: "16x16" },
      { url: `${BASE_URL}/favicon-32x32.png`, type: "image/png", sizes: "32x32" },
    ],
    shortcut: `${BASE_URL}/favicon.ico`,
    apple: `${BASE_URL}/apple-touch-icon.png`,
  },
  manifest: "/site.webmanifest",
};

import { connection } from "next/server";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import GA4Script from "@/components/GA4Script";

const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Render per request: Firestore credentials exist only at runtime, so pages
  // prerendered at build time would be missing their projects and services.
  await connection();

  return (
    <html lang="en-AU">
      <body
        className={`${archivo.variable} flex min-h-dvh flex-col antialiased`}
      >
        {GA4_ID && <GA4Script gaId={GA4_ID} />}
        <ScrollToTop />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
