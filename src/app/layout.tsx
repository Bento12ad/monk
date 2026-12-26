import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Noto_Serif_Thai, Sarabun } from "next/font/google";
import { invitationConfig } from "@/config/invitation";
import "./globals.css";

const notoSerifThai = Noto_Serif_Thai({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-serif-thai",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant-garamond",
  display: "swap",
});

const sarabun = Sarabun({
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sarabun",
  display: "swap",
});

const { meta, siteUrl } = invitationConfig;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: meta.title,
  description: meta.description,
  keywords: meta.keywords,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "th_TH",
    url: "/",
    siteName: meta.ogSiteName,
    title: meta.title,
    description: meta.description,
    images: [
      {
        url: meta.ogImagePath,
        width: 1344,
        height: 756,
        alt: meta.ogImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: meta.title,
    description: meta.description,
    images: [meta.ogImagePath],
  },
  formatDetection: {
    telephone: true,
    address: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fcf9f2",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="th"
      className={`${notoSerifThai.variable} ${cormorantGaramond.variable} ${sarabun.variable}`}
    >
      <body className="min-h-screen bg-ivory font-sans-thai text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
