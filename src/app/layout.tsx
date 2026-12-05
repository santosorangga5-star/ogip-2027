import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { Providers } from "@/components/providers";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} — Oil & Gas Intellectual Parade | Rise Beyond`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "OGIP 2027",
    "Oil & Gas Intellectual Parade",
    "UPN Veteran Yogyakarta",
    "Petroleum Engineering Competition",
    "Rise Beyond",
    "SPE UPN-SC",
    "IATMI-SM UPNVY",
    "INAGA UPNVY",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400..600;1,6..72,400..600&family=Outfit:wght@500;600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-background text-foreground font-sans antialiased selection:bg-ogip-gold/30 selection:text-ogip-plum-deep">
        <Providers>
          <a
            href="#main-content"
            className="sr-only z-50 rounded-md bg-ogip-plum px-4 py-2.5 text-sm font-semibold text-ogip-blush shadow-lg focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
          >
            Skip to content
          </a>
          {children}
        </Providers>
      </body>
    </html>
  );
}
