import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/i18n/metadata";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { OrbitCta } from "@/components/home/OrbitCta";
import { ApproachSection } from "@/components/home/ApproachSection";
import { StatementReveal } from "@/components/sections/StatementReveal";
import { WhySection } from "@/components/home/WhySection";
import { ProcessSteps } from "@/components/approach/ProcessSteps";
import { InsightsBlock } from "@/components/home/InsightsBlock";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "approach", "/approach");
}

export default async function ApproachPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteHeader />
      <main>
        <ApproachSection />
        <StatementReveal />
        <WhySection />
        <ProcessSteps />
        <InsightsBlock />
        <OrbitCta />
      </main>
      <SiteFooter cta={false} />
    </div>
  );
}
