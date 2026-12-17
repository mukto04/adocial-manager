import { useSiteData, type SiteData } from "@/i18n/site-data";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { SectionHeading } from "@/components/sections/SectionHeading";

export function InsightsSection() {
  const { INSIGHTS, INSIGHTS_INTRO } = useSiteData();
  const [measure, creative] = INSIGHTS;

  return (
    <section
      id="insights"
      className="w-full bg-paper py-[80px] px-5 md:px-[30px] 2xl:px-0 scroll-mt-12"
    >
      <div className="mx-auto max-w-[1320px] grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-[406px_1fr_406px] gap-8 2xl:gap-6 items-start">
        <Reveal yOffset={30} className="order-2 2xl:order-1">
          <InsightCard item={measure} variant="chart" />
        </Reveal>

        <Reveal
          yOffset={30}
          delay={0.06}
          className="order-1 md:col-span-2 2xl:col-span-1 2xl:order-2 pb-4 2xl:pb-0"
        >
          <SectionHeading {...INSIGHTS_INTRO} />
        </Reveal>

        <Reveal yOffset={50} delay={0.12} className="order-3 2xl:mt-[322px]">
          <InsightCard item={creative} variant="stack" />
        </Reveal>
      </div>
    </section>
  );
}

function InsightCard({
  item,
  variant,
}: {
  item: SiteData["INSIGHTS"][number];
  variant: "chart" | "stack";
}) {
  const dark = variant === "chart";
  return (
    <article
      className={`group relative flex w-full h-[460px] sm:h-[522px] flex-col overflow-hidden rounded-[20px] ${
        dark ? "bg-brand-strong" : "border border-line bg-surface"
      }`}
    >
      {/* Visual */}
      <div aria-hidden="true" className="relative flex-1 transition-transform duration-500 group-hover:scale-[1.03]">
        {variant === "chart" ? (
          <svg viewBox="0 0 520 220" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[70%] w-full">
            <defs>
              <linearGradient id="insight-area" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 200 C45 188 64 150 105 168 S173 118 218 138 S278 82 324 104 S398 70 438 82 S482 46 520 38 V220 H0Z"
              fill="url(#insight-area)"
            />
            <path
              d="M0 200 C45 188 64 150 105 168 S173 118 218 138 S278 82 324 104 S398 70 438 82 S482 46 520 38"
              fill="none"
              stroke="#ffffff"
              strokeWidth="3"
            />
          </svg>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-8">
            {item.chips.map((chip, i) => (
              <span
                key={chip}
                className="w-full max-w-[260px] rounded-[14px] border border-line bg-paper px-4 py-3 text-center type-label-medium uppercase tracking-[0.06em] text-ink shadow-[0_16px_30px_-22px_rgba(26,69,184,0.6)]"
                style={{ transform: `translateX(${(i - 1) * 18}px) rotate(${(i - 1) * -2}deg)` }}
              >
                {chip}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Copy */}
      <div className="relative z-10 flex flex-col items-center p-6 pb-7 text-center">
        <span
          className={`rounded-full px-3 py-1 type-caption font-semibold uppercase tracking-[0.08em] ${
            dark ? "bg-paper text-brand-ink" : "bg-surface-strong text-brand-ink"
          }`}
        >
          {item.label}
        </span>
        <h3 className={`mt-4 type-h4 ${dark ? "text-white" : "text-ink"}`}>{item.title}</h3>
        <p className={`mt-2 type-body ${dark ? "text-white" : "text-ink-secondary"}`}>{item.text}</p>
      </div>
    </article>
  );
}
