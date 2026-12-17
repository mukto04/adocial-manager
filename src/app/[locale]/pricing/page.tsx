import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { OrbitCta } from "@/components/home/OrbitCta";
import { PricingSection } from "@/components/home/PricingSection";
import { RoiCalculator } from "@/components/home/RoiCalculator";
import { FaqBlock } from "@/components/home/FaqBlock";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "$300/month flat ads management or 10–15% of ad spend, zero markup, rolling 30-day terms. Model your ROI and read common questions.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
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
