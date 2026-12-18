import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Inter, Barlow, Geist, Host_Grotesk, Instrument_Serif, Noto_Sans_Arabic, Vazirmatn } from "next/font/google";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import "../globals.css";
import { ClientProviders } from "@/components/providers/ClientProviders";
import { SITE_META } from "@/data/siteData";
import { THEME_INIT_SCRIPT } from "@/lib/theme";
import { routing } from "@/i18n/routing";
import { isRtl, OG_LOCALES, type Locale } from "@/i18n/locales";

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

// Arabic & Persian typography (loaded lazily via unicode-range when lang=ar|fa renders).
const notoSansArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arabic",
  display: "swap",
  preload: false,
});

const vazirmatn = Vazirmatn({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-persian",
  display: "swap",
  preload: false,
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale as Locale, namespace: "meta" });
  const title = t("site.title");
  const description = t("site.description");
  const ogDescription = t("site.ogDescription");
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || SITE_META.url),
    title: { default: title, template: t("site.titleTemplate") },
    description,
    keywords: SITE_META.keywords,
    authors: [{ name: SITE_META.name }],
    openGraph: {
      type: "website",
      url: SITE_META.url,
      siteName: SITE_META.name,
      locale: OG_LOCALES[locale as Locale] ?? "en_US",
      title,
      description: ogDescription,
      images: [{ url: "/images/logo/logo.png", width: 300, height: 78, alt: SITE_META.name }],
    },
    twitter: {
      card: "summary",
      title,
      description: ogDescription,
      images: ["/images/logo/logo.png"],
    },
    icons: {
      icon: "/images/logo/favicon.png",
      shortcut: "/images/logo/favicon.png",
      apple: "/images/logo/favicon.png",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      dir={isRtl(locale) ? "rtl" : "ltr"}
      className={`${inter.variable} ${barlow.variable} ${geist.variable} ${hostGrotesk.variable} ${instrumentSerif.variable} ${notoSansArabic.variable} ${vazirmatn.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="typography-marketing min-h-screen bg-background text-ink antialiased">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <ClientProviders>{children}</ClientProviders>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
