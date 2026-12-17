import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { IntroHero } from "@/components/home/IntroHero";
import { ProofSection } from "@/components/home/ProofSection";
import { IntegrationsWall } from "@/components/home/IntegrationsWall";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { ProcessBoard } from "@/components/home/ProcessBoard";
import { CaseStudies } from "@/components/home/CaseStudies";
import { OrbitCta } from "@/components/home/OrbitCta";

// Short landing: promise → proof → what we do → how → results → CTA (orbiting tiles).
// Depth lives on /services, /approach, /results and /pricing.
export default function HomePage() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <SiteHeader overlay />
      <main>
        <IntroHero />
        <ProofSection />
        <ServicesPreview />
        <IntegrationsWall />
        <ProcessBoard />
        <CaseStudies preview />
        <OrbitCta />
      </main>
      <SiteFooter cta={false} />
    </div>
  );
}
