import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { OrbitCta } from "@/components/home/OrbitCta";
import { CaseStudies } from "@/components/home/CaseStudies";

export const metadata: Metadata = {
  title: "Results",
  description: "Case studies with before-and-after numbers from Meta and Google Ads accounts managed by Adocial.",
  alternates: { canonical: "/results" },
};

export default function ResultsPage() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <SiteHeader />
      <main>
        <CaseStudies headingLevel="h1" />
        <OrbitCta />
      </main>
      <SiteFooter cta={false} />
    </div>
  );
}
