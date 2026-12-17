import { useTranslations } from "next-intl";
import { useSiteData, type SiteData } from "@/i18n/site-data";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { cn } from "@/lib/utils";

export function StepsSection() {
  const { PROCESS_STEPS } = useSiteData();
  const t = useTranslations("ui.StepsSection");
  return (
    <section className="w-full bg-paper py-[80px] px-5 md:px-[30px] 2xl:px-0">
      <div className="mx-auto max-w-[1320px]">
        <Reveal className="mb-14 md:mb-16">
          <SectionHeading
            eyebrow={t("eyebrow")}
            heading={t("heading")}
          />
        </Reveal>

        {/* Staggered columns with vertical dividers on desktop (reference rhythm) */}
        <ol className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[1fr_1px_1fr_1px_1fr_1px_1fr] gap-10 xl:gap-8 items-start">
          {PROCESS_STEPS.map((step, idx) => (
            <StepColumn key={step.number} step={step} idx={idx} />
          ))}
        </ol>
      </div>
    </section>
  );
}

function StepColumn({ step, idx }: { step: SiteData["PROCESS_STEPS"][number]; idx: number }) {
  const t = useTranslations("ui.StepsSection");
  const offset = idx % 2 === 1; // every second column drops down on desktop
  return (
    <>
      {idx > 0 && <li aria-hidden="true" className="hidden xl:block w-px h-[760px] bg-line-strong list-none" />}
      <li className={cn("list-none", offset && "xl:pt-[280px]")}>
        <Reveal delay={(idx % 2) * 0.06}>
          <article className="group flex flex-col items-start">
            <Badge variant="step">{step.number}</Badge>
            <h3 className="mt-5 type-h4 text-ink">{step.title}</h3>
            <p className="mt-2 type-body text-ink-secondary">{step.description}</p>

            <div className="mt-8 relative w-full aspect-[407/300] rounded-[20px] overflow-hidden border border-line bg-surface p-6 flex flex-col justify-between">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-transform duration-500 group-hover:scale-[1.03]"
                style={{
                  backgroundImage:
                    "radial-gradient(70% 60% at 100% 100%, rgba(39,95,235,0.06) 0%, rgba(39,95,235,0) 70%)",
                }}
              />
              <span
                aria-hidden="true"
                className="relative font-display font-semibold leading-none tracking-[-0.06em] text-brand text-numeral"
              >
                {step.number}
              </span>
              <div className="relative">
                <p className="type-caption font-semibold uppercase tracking-[0.08em] text-brand-ink">
                  {t("deliverable")}
                </p>
                <p className="mt-1 type-body-medium text-ink">{step.deliverable}</p>
              </div>
            </div>
          </article>
        </Reveal>
      </li>
    </>
  );
}
