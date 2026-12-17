import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { BarChart3, Search, MessageCircle } from "lucide-react";
import type { ServiceItem } from "@/data/siteData";
import { useSiteData } from "@/i18n/site-data";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { Button, ArrowIcon } from "@/components/ui/button";

function MetaMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
      <path d="M4 16.5C4 11 7 5 10.5 5c4.5 0 6 14 9 14 1.8 0 2.5-2.1 2.5-4.5C22 9 18.5 5 15 5c-4.5 0-7.5 14-11 14-1.5 0-2-1.1-2-2.5" />
    </svg>
  );
}

const ICONS = { meta: MetaMark, google: Search, tracking: BarChart3 } as const;

export function ServicesSection() {
  const { FAQ_ITEMS, SERVICES, SERVICES_INTRO } = useSiteData();
  const t = useTranslations("ui.ServicesSection");
  const GET_STARTED = FAQ_ITEMS.find((f) => f.id === "faq-5")!;
  const [meta, google, tracking] = SERVICES;

  return (
    <section
      id="services"
      className="w-full bg-paper py-[80px] px-5 md:px-[30px] 2xl:px-0 overflow-x-clip scroll-mt-12"
    >
      <div className="mx-auto max-w-[1320px]">
        <Reveal yOffset={30} className="mb-14 md:mb-16">
          <SectionHeading {...SERVICES_INTRO} />
        </Reveal>

        <div className="flex flex-col gap-6">
          {/* Row 1: wide + compact */}
          <div className="grid grid-cols-1 lg:grid-cols-[728fr_568fr] gap-6">
            <Reveal xOffset={-150} yOffset={0} duration={0.65}>
              <ServiceBentoCard item={meta} />
            </Reveal>
            <Reveal xOffset={150} yOffset={0} duration={0.65} delay={0.08}>
              <ServiceBentoCard item={google} />
            </Reveal>
          </div>

          {/* Row 2: compact + wide */}
          <div className="grid grid-cols-1 lg:grid-cols-[568fr_728fr] gap-6">
            <Reveal xOffset={-150} yOffset={0} duration={0.65}>
              <ServiceBentoCard item={tracking} />
            </Reveal>
            <Reveal xOffset={150} yOffset={0} duration={0.65} delay={0.08}>
              <article className="relative flex h-full min-h-[320px] md:h-[346px] flex-col items-center justify-center overflow-hidden rounded-[20px] bg-brand-strong px-7 py-10 text-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    backgroundImage:
                      "radial-gradient(60% 70% at 50% 110%, rgba(11,22,51,0.35) 0%, rgba(11,22,51,0) 70%)",
                  }}
                />
                <MessageCircle className="relative h-12 w-12 text-white" strokeWidth={1.6} aria-hidden="true" />
                <h3 className="relative mt-6 type-h3 text-white">{GET_STARTED.question}</h3>
                <p className="relative mt-2 max-w-[440px] type-body text-white">{GET_STARTED.answer}</p>
                <Button
                  asChild
                  variant="white"
                  className="relative mt-6"
                >
                  <Link href="/contact">
                    <span>{t("bookCall")}</span>
                    <ArrowIcon />
                  </Link>
                </Button>
              </article>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceBentoCard({ item }: { item: ServiceItem }) {
  const Icon = ICONS[item.id];
  return (
    <article className="group relative flex flex-col items-center justify-center text-center rounded-[20px] overflow-hidden border border-line bg-surface min-h-[320px] md:h-[346px] px-7 py-10 transition-transform duration-300 hover:-translate-y-1">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-transform duration-500 group-hover:scale-[1.03]"
        style={{
          backgroundImage:
            "radial-gradient(55% 60% at 50% 0%, rgba(39,95,235,0.06) 0%, rgba(39,95,235,0) 70%)",
        }}
      />
      <div className="relative z-10 flex flex-col items-center">
        <div className="mb-6 flex h-[68px] w-[68px] items-center justify-center text-brand-ink transition-transform duration-300 group-hover:scale-105">
          <Icon className="h-[56px] w-[56px]" />
        </div>
        <p className="type-caption font-semibold uppercase tracking-[0.08em] text-brand-ink">{item.number}</p>
        <h3 className="mt-2 type-h3 text-ink">{item.title}</h3>
        <p className="mt-2 max-w-[420px] type-body text-ink-secondary">{item.description}</p>
      </div>
    </article>
  );
}
