import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { OrbitCta } from "@/components/home/OrbitCta";
import { ApproachSection } from "@/components/home/ApproachSection";
import { StatementReveal } from "@/components/sections/StatementReveal";
import { WhySection } from "@/components/home/WhySection";
import { ProcessSteps } from "@/components/approach/ProcessSteps";
import { InsightsBlock } from "@/components/home/InsightsBlock";

export const metadata: Metadata = {
  title: "Our Approach",
  description:
    "Strategy before spend, 7-day creative sprints, server-side tracking and weekly transparent reporting: how Adocial runs paid acquisition.",
  alternates: { canonical: "/approach" },
};

export default function ApproachPage() {
  return (
    <div className="min-h-screen bg-white text-ink">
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
