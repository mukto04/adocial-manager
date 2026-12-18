import { Suspense } from "react";
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/i18n/metadata";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { IntroHero } from "@/components/home/IntroHero";
import { ProofSection } from "@/components/home/ProofSection";
import { HydrateOnVisible } from "@/components/providers/HydrateOnVisible";

const ServicesPreview = dynamic(() => import("@/components/home/ServicesPreview").then((m) => m.ServicesPreview));
const IntegrationsWall = dynamic(() => import("@/components/home/IntegrationsWall").then((m) => m.IntegrationsWall));
const ProcessBoard = dynamic(() => import("@/components/home/ProcessBoard").then((m) => m.ProcessBoard));
const CaseStudies = dynamic(() => import("@/components/home/CaseStudies").then((m) => m.CaseStudies));
const OrbitCta = dynamic(() => import("@/components/home/OrbitCta").then((m) => m.OrbitCta));
const SiteFooter = dynamic(() => import("@/components/layout/SiteFooter").then((m) => m.SiteFooter));

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "home", "/");
}

// Below-the-fold sections stay server HTML until they near the viewport
// (HydrateOnVisible), keeping first-load hydration to the header and hero.
// Short landing: promise → proof → what we do → how → results → CTA (orbiting tiles).
// Depth lives on /services, /approach, /results and /pricing.
export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <SiteHeader overlay />
      <main>
        <IntroHero />
        <Suspense>
          <HydrateOnVisible className="below-fold-cv">
            <ProofSection />
          </HydrateOnVisible>
        </Suspense>
        <Suspense>
          <HydrateOnVisible className="below-fold-cv">
            <ServicesPreview />
          </HydrateOnVisible>
        </Suspense>
        <Suspense>
          <HydrateOnVisible className="below-fold-cv">
            <IntegrationsWall />
          </HydrateOnVisible>
        </Suspense>
        <Suspense>
          <HydrateOnVisible className="below-fold-cv">
            <ProcessBoard />
          </HydrateOnVisible>
        </Suspense>
        <Suspense>
          <HydrateOnVisible className="below-fold-cv">
            <CaseStudies preview />
          </HydrateOnVisible>
        </Suspense>
        <Suspense>
          <HydrateOnVisible className="below-fold-cv">
            <OrbitCta />
          </HydrateOnVisible>
        </Suspense>
      </main>
      <Suspense>
        {/* No content-visibility here: its 900px guess differs from the footer's real
            viewport height, so the page end would shift as it rendered. */}
        <HydrateOnVisible>
          <SiteFooter cta={false} />
        </HydrateOnVisible>
      </Suspense>
    </div>
  );
}
