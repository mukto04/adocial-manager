import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { OrbitCta } from "@/components/home/OrbitCta";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { CONTACT, SITE_META } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Legal & Privacy",
  description: "Adocial privacy, account ownership, and terms of engagement.",
};

const LEGAL_SECTIONS = [
  {
    title: "1. Privacy",
    body: "Adocial collects only the business contact details you choose to send through our strategy request and contact forms. We never sell, rent, or share client contact records or advertising performance data with third parties.",
  },
  {
    title: "2. Account Ownership & Data Security",
    body: "You retain full root access to your ad accounts, pixels, and creative assets at all times. Access is granted through official platform partner permissions — zero passwords shared.",
  },
  {
    title: "3. Terms of Engagement",
    body: "No 12-month handcuffs. We operate on rolling 30-day agreements with transparent deliverables and earn your trust each month.",
  },
  {
    title: "4. Contact",
    body: `For privacy questions, data deletion requests, or partnership terms, email ${CONTACT.email}.`,
  },
];

export default function LegalPage() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <SiteHeader />
      <main>
        <section className="w-full bg-white pt-16 pb-24 md:pt-24 px-5 md:px-[30px] 2xl:px-0">
          <div className="mx-auto max-w-[1320px] grid grid-cols-1 lg:grid-cols-[minmax(0,420px)_1fr] gap-12 items-start">
            <Reveal className="lg:sticky lg:top-28 self-start">
              <SectionHeading
                as="h1"
                align="left"
                eyebrow="Information"
                heading="Legal & Privacy"
                copy={`How ${SITE_META.legalName} handles your data, your ad accounts, and our working agreement.`}
              />
            </Reveal>
            <div className="flex flex-col gap-5">
              {LEGAL_SECTIONS.map((item) => (
                <Reveal key={item.title} className="rounded-[20px] border border-line bg-surface p-7 space-y-3">
                  <h2 className="type-h5 text-ink">{item.title}</h2>
                  <p className="type-body text-ink-secondary">{item.body}</p>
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
