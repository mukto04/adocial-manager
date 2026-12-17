import { Check, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useSiteData } from "@/i18n/site-data";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { SectionHeading } from "@/components/sections/SectionHeading";

export function ComparisonSection() {
  const { COMPARISON } = useSiteData();
  const t = useTranslations("ui.ComparisonSection");
  return (
    <section className="w-full bg-paper py-[80px] px-5 md:px-[30px] 2xl:px-0">
      <div className="mx-auto max-w-[1040px]">
        <Reveal className="mb-12 md:mb-14">
          <SectionHeading eyebrow={COMPARISON.eyebrow} heading={COMPARISON.heading} copy={COMPARISON.copy} />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          <Reveal className="flex flex-col">
            <h3 className="text-center type-h4 text-ink-secondary mb-6">{COMPARISON.otherLabel}</h3>
            <ul className="rounded-[20px] border border-line bg-paper p-6 space-y-6">
              {COMPARISON.other.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full border border-line-strong text-ink-secondary">
                    <X className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="type-list text-ink-secondary">
                    <span className="sr-only">{t("notIncluded")}</span>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col">
            <h3 className="text-center type-h4 text-ink mb-6">{COMPARISON.oursLabel}</h3>
            <div className="relative overflow-hidden rounded-[20px] border border-line-strong bg-surface">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    "radial-gradient(70% 60% at 100% 0%, rgba(39,95,235,0.12) 0%, rgba(39,95,235,0) 70%)",
                }}
              />
              <ul className="relative z-10 p-6 space-y-6">
              {COMPARISON.ours.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-brand-strong text-white">
                    <Check className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="type-list text-ink">{item}</span>
                </li>
              ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
