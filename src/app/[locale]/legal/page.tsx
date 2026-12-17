import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/i18n/metadata";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { OrbitCta } from "@/components/home/OrbitCta";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { getSiteData } from "@/i18n/site-data";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "legal", "/legal");
}

// Copy lives in messages under ui.LegalPage.sections.<id>.
const LEGAL_SECTIONS = ["privacy", "ownership", "terms", "contact"] as const;

export default async function LegalPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("ui.LegalPage");
  const { CONTACT, SITE_META } = await getSiteData(locale);
  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteHeader />
      <main>
        <section className="w-full bg-paper pt-16 pb-24 md:pt-24 px-5 md:px-[30px] 2xl:px-0">
          <div className="mx-auto max-w-[1320px] grid grid-cols-1 lg:grid-cols-[minmax(0,420px)_1fr] gap-12 items-start">
            <Reveal className="lg:sticky lg:top-28 self-start">
              <SectionHeading
                as="h1"
                align="left"
                eyebrow={t("eyebrow")}
                heading={t("heading")}
                copy={t("copy", { legalName: SITE_META.legalName })}
              />
            </Reveal>
            <div className="flex flex-col gap-5">
              {LEGAL_SECTIONS.map((id) => (
                <Reveal key={id} className="rounded-[20px] border border-line bg-surface p-7 space-y-3">
                  <h2 className="type-h5 text-ink">{t(`sections.${id}.title`)}</h2>
                  <p className="type-body text-ink-secondary">{t(`sections.${id}.body`, { email: CONTACT.email })}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
        <OrbitCta afterWhite />
      </main>
      <SiteFooter cta={false} />
    </div>
  );
}
