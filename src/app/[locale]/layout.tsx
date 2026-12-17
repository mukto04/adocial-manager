import type { Metadata, Viewport } from "next";
import { Inter, Barlow, Geist, Host_Grotesk, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { ClientProviders } from "@/components/providers/ClientProviders";
import { SITE_META } from "@/data/siteData";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-barlow",
  display: "swap",
  preload: false, // below-the-fold face: don't compete with the hero for bandwidth
});

const geist = Geist({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-geist",
  display: "swap",
  preload: false, // below-the-fold face: don't compete with the hero for bandwidth
});

// Display face for headings.
const hostGrotesk = Host_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "800"],
  variable: "--font-host-grotesk",
  display: "swap",
});

// Italic accent face for small editorial labels (footer column headings).
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-instrument-serif",
  display: "swap",
  preload: false, // below-the-fold face: don't compete with the hero for bandwidth
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || SITE_META.url),
  title: {
    default: SITE_META.title,
    template: "%s | Adocial — Performance Advertising Agency",
  },
  description: SITE_META.description,
  keywords: SITE_META.keywords,
  authors: [{ name: SITE_META.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_META.url,
    siteName: SITE_META.name,
    locale: "en_US",
    title: SITE_META.title,
    description: SITE_META.ogDescription,
    images: [{ url: "/images/logo/logo.png", width: 300, height: 78, alt: SITE_META.name }],
  },
  twitter: {
    card: "summary",
    title: SITE_META.title,
    description: SITE_META.ogDescription,
    images: ["/images/logo/logo.png"],
  },
  icons: {
    icon: "/images/logo/favicon.png",
    shortcut: "/images/logo/favicon.png",
    apple: "/images/logo/favicon.png",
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
      className={`${inter.variable} ${barlow.variable} ${geist.variable} ${hostGrotesk.variable} ${instrumentSerif.variable}`}
      suppressHydrationWarning
    >
      <body className="typography-marketing min-h-screen bg-white text-ink antialiased">
        <ClientProviders>{children}</ClientProviders>
      </body>
    </html>
  );
}
