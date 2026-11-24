import type { Metadata } from "next";
import { Archivo, Caveat, Inter, Special_Gothic } from "next/font/google";
import { meta } from "@/content/site";
import "./globals.css";

const specialGothic = Special_Gothic({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-special-gothic",
  display: "swap",
  // Next's precomputed fallback metrics don't include Special Gothic yet.
  // Without this, Next logs "Failed to find font override values" on every
  // compile and skips the fallback anyway. Keep Arial as the plain fallback.
  adjustFontFallback: false,
  fallback: ["Arial"],
});

const archivo = Archivo({
  subsets: ["latin"],
  weight: "variable",
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(meta.url),
  title: meta.title,
  description: meta.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: meta.title,
    description: meta.description,
    url: "/",
    siteName: meta.siteName,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: meta.title,
    description: meta.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${specialGothic.variable} ${archivo.variable} ${inter.variable} ${caveat.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
