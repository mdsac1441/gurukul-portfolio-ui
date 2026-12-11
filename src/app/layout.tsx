import type { Metadata } from "next";
import localFont from "next/font/local";
import { SITE_BRAND } from "@/data/landingData";
import "./globals.css";

const inter = localFont({
  src: "./fonts/inter-variable.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: `${SITE_BRAND.name} — ${SITE_BRAND.tagline}`,
  description: SITE_BRAND.mission,
  metadataBase: new URL(SITE_BRAND.siteUrl),
  icons: {
    icon: [{ url: SITE_BRAND.logoPath, type: "image/png" }],
    shortcut: SITE_BRAND.logoPath,
    apple: SITE_BRAND.logoPath,
  },
  openGraph: {
    title: `${SITE_BRAND.name} — ${SITE_BRAND.appName}`,
    description: SITE_BRAND.mission,
    url: SITE_BRAND.siteUrl,
    siteName: SITE_BRAND.name,
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white font-sans text-[#18181b]">
        {children}
      </body>
    </html>
  );
}
