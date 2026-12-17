import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { OrbitCta } from "@/components/home/OrbitCta";
import { ServicesHero } from "@/components/services/ServicesHero";
import { ServiceRows } from "@/components/services/ServiceRows";
import { ChannelsSection } from "@/components/home/ChannelsSection";
import { ClientsSection } from "@/components/home/ClientsSection";
import { EngageTabs } from "@/components/home/EngageTabs";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Meta Ads management, Google Ads management, and server-side tracking & CAPI for ambitious businesses.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white text-ink">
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
