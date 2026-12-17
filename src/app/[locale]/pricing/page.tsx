import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/i18n/metadata";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { OrbitCta } from "@/components/home/OrbitCta";
import { PricingSection } from "@/components/home/PricingSection";
import { RoiCalculator } from "@/components/home/RoiCalculator";
import { FaqBlock } from "@/components/home/FaqBlock";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "pricing", "/pricing");
}

export default async function PricingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <SiteHeader />
      <main>
        <PricingSection headingLevel="h1" />
        <RoiCalculator />
        <FaqBlock />
        <OrbitCta />
      </main>
      <SiteFooter cta={false} />
    </div>
  );
}
