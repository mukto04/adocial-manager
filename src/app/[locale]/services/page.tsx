import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/i18n/metadata";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { OrbitCta } from "@/components/home/OrbitCta";
import { ServicesHero } from "@/components/services/ServicesHero";
import { ServiceRows } from "@/components/services/ServiceRows";
import { ChannelsSection } from "@/components/home/ChannelsSection";
import { ClientsSection } from "@/components/home/ClientsSection";
import { EngageTabs } from "@/components/home/EngageTabs";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "services", "/services");
}

export default async function ServicesPage({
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
        <ServicesHero />
        <ServiceRows />
        <ChannelsSection />
        <ClientsSection />
        <EngageTabs />
        <OrbitCta />
      </main>
      <SiteFooter cta={false} />
    </div>
  );
}
