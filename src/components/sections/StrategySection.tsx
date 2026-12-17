import { Crosshair, Megaphone, Activity, Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";
import { useSiteData } from "@/i18n/site-data";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { SectionHeading } from "@/components/sections/SectionHeading";

const NODE_ICONS = [Crosshair, Megaphone, Activity, Sparkles];

export function StrategySection() {
  const { STRATEGY } = useSiteData();
  const t = useTranslations("ui.StrategySection");
  return (
    <section
      id="approach"
      className="w-full bg-paper py-[80px] px-5 md:px-[30px] 2xl:px-0 scroll-mt-12"
    >
      <div className="mx-auto max-w-[1320px] grid grid-cols-1 lg:grid-cols-[440px_1fr] 2xl:grid-cols-[513px_1fr] gap-10 lg:gap-14 2xl:gap-[115px] items-center">
        {/* Left: growth-system visual */}
        <Reveal scaleFrom={0.9} yOffset={0}>
          <div
            role="img"
            aria-label={t("visualLabel")}
            className="relative w-full min-h-[360px] sm:min-h-0 sm:aspect-[513/420] rounded-[20px] overflow-hidden bg-surface border border-line p-5 sm:p-6"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  "radial-gradient(45% 45% at 50% 50%, rgba(39,95,235,0.18) 0%, rgba(39,95,235,0) 70%)",
              }}
            />
            <div className="relative grid h-full grid-cols-2 grid-rows-2 gap-3 sm:gap-4">
              {STRATEGY.nodes.map((node, i) => {
                const Icon = NODE_ICONS[i];
                const right = i % 2 === 1;
                const bottom = i > 1;
                return (
                  <div
                    key={node.title}
                    className={`flex flex-col rounded-[16px] border border-line bg-paper p-4 sm:p-5 ${right ? "items-end text-end" : "items-start"} ${bottom ? "justify-end" : "justify-start"}`}
                  >
                    <Icon className="h-6 w-6 text-brand-ink" aria-hidden="true" />
                    <p className="mt-3 type-body-medium text-ink">{node.title}</p>
                    <p className="type-label text-ink-secondary">{node.text}</p>
                  </div>
                );
              })}
            </div>
            <div className="absolute left-1/2 top-1/2 flex h-[92px] w-[92px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-[6px] border-surface bg-brand-strong text-center">
              <span className="type-label-medium text-white">adocial.</span>
              <span className="text-micro font-semibold uppercase leading-tight tracking-[0.08em] text-white">
                {t.rich("growthSystem", { br: () => <br /> })}
              </span>
            </div>
          </div>
        </Reveal>

        {/* Right: content + principles row */}
        <Reveal scaleFrom={0.9} yOffset={0} delay={0.08} className="flex flex-col">
          <SectionHeading
            align="left"
            eyebrow={STRATEGY.eyebrow}
            heading={STRATEGY.heading}
            headingAccent={STRATEGY.headingAccent}
            copy={STRATEGY.copy}
          />

          <div className="mt-10 md:mt-12 grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr_auto_1fr] items-start gap-y-6 gap-x-4 sm:gap-x-6">
            {STRATEGY.features.map((f, idx) => (
              <div key={f.title} className="contents">
                {idx > 0 && (
                  <div
                    aria-hidden="true"
                    className="hidden sm:block w-[2px] self-stretch shrink-0"
                    style={{
                      backgroundImage:
                        "linear-gradient(rgba(39,95,235,0.08) 0%, rgb(39,95,235) 50%, rgba(39,95,235,0.08) 100%)",
                    }}
                  />
                )}
                <div className="flex flex-col gap-2">
                  <h3 className="type-h5 text-ink">{f.title}</h3>
                  <p className="type-body-sm text-ink-secondary">{f.text}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
