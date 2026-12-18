import Image from "next/image";
import { Clock3, RefreshCw, Zap } from "lucide-react";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { Container } from "@/components/home/primitives";
import { ProofChip } from "@/components/home/ProofChip";
import { TapeMarquee } from "@/components/home/TapeMarquee";
import { useSiteData } from "@/i18n/site-data";
import { isolateLeadingFigure } from "@/lib/utils";

// Desktop orbit positions + tilt for the four chips (order matches HOME.proof.chips).
const CHIP_LAYOUT = [
  { className: "lg:left-0 lg:top-6", rotate: 8 },
  { className: "lg:right-0 lg:top-4", rotate: -8 },
  { className: "lg:left-6 lg:top-[52%]", rotate: -5 },
  { className: "lg:right-8 lg:top-[54%]", rotate: 6 },
];

const BAR_ICONS = [Zap, RefreshCw, Clock3] as const;

function CircuitConnector() {
  return (
    <div
      aria-hidden="true"
      className="relative z-10 flex w-8 shrink-0 items-center sm:w-10 md:w-12 lg:w-16 rtl:-scale-x-100"
    >
      <span className="-ms-1 h-2 w-2 shrink-0 rounded-full bg-brand dark:bg-brand-ink" />
      <svg viewBox="0 0 38 14" fill="none" className="h-3.5 w-full overflow-visible text-brand dark:text-brand-ink">
        <path d="M0 7H34" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M29 2.5L34.5 7L29 11.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

/** Floating-card stage: one headline promise, four orbiting terms, a three-term strip, then crossed channel tapes. */
export function ProofSection() {
  const { proof } = useSiteData().HOME;

  return (
    <section className="relative overflow-hidden bg-paper pt-24 md:pt-32 pb-6 md:pb-8">
      <Container className="relative">
        <div className="relative lg:min-h-[260px]">
          {/* Centre promise */}
          <Reveal yOffset={24} duration={0.8} className="relative z-10 mx-auto flex max-w-[560px] flex-col items-center text-center">
            <h2 className="inline-flex items-center gap-2 type-label-medium uppercase text-ink">
              <span className="h-2 w-2 rounded-[2px] bg-brand" aria-hidden="true" />
              {proof.heading} {proof.headingMuted}
            </h2>
            <p className="mt-5 font-display text-figure-xl font-medium leading-none tracking-[-0.05em] text-brand-ink">
              {proof.headline.value}
            </p>
            <p className="mt-5 max-w-[400px] text-body-lg leading-relaxed text-ink-secondary text-balance">{proof.headline.label}</p>
          </Reveal>

          {/* Orbiting chips: absolute on desktop, two-column grid below */}
          <ul className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 sm:gap-8 lg:mt-0 lg:block">
            {proof.chips.map((chip, i) => (
              <li key={chip.value} className={`flex justify-center lg:absolute ${CHIP_LAYOUT[i].className}`}>
                <ProofChip {...chip} rotate={CHIP_LAYOUT[i].rotate} delay={0.15 * i} />
              </li>
            ))}
          </ul>
        </div>

        {/* Three-term connected cards: horizontally swipeable below md, full row on md+ */}
        <Reveal yOffset={20} duration={0.8} className="mx-auto mt-10 max-w-[1060px] md:mt-14 lg:mt-8 lg:max-w-[1240px]">
          <div className="overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:overflow-visible">
            <div className="relative inline-flex min-w-full items-stretch py-8 md:flex md:w-full md:py-10">
              {/* Subtle curved signal traces connecting into & out of the middle card */}
              <svg
                aria-hidden="true"
                viewBox="0 0 1060 340"
                preserveAspectRatio="none"
                fill="none"
                className="pointer-events-none absolute inset-0 h-full w-full rtl:-scale-x-100"
              >
                <defs>
                  <linearGradient id="proof-trace-in" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#275feb" stopOpacity="0" />
                    <stop offset="65%" stopColor="#275feb" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#4d94ff" stopOpacity="0.7" />
                  </linearGradient>
                  <linearGradient id="proof-trace-out" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#4d94ff" stopOpacity="0.7" />
                    <stop offset="35%" stopColor="#275feb" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#275feb" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0 14H412Q452 14 452 44" stroke="url(#proof-trace-in)" strokeWidth="1.5" />
                <path d="M608 296Q608 326 648 326H1060" stroke="url(#proof-trace-out)" strokeWidth="1.5" />
              </svg>

              <div className="relative z-10 flex w-full items-stretch">
                {proof.bar.map((b, i) => {
                  const Icon = BAR_ICONS[i % BAR_ICONS.length];
                  return (
                    <div key={b.value} className="contents">
                      {i > 0 && <CircuitConnector />}
                      <div className="relative flex w-[288px] shrink-0 snap-center flex-col items-center justify-center overflow-hidden rounded-[22px] border border-line bg-canvas px-7 py-9 text-center min-h-[228px] sm:w-[304px] md:w-auto md:flex-1 md:min-h-[252px] md:py-10 lg:min-h-[310px] lg:rounded-[26px] lg:py-12 dark:border-line dark:bg-surface">
                        <Image
                          src="/images/patterns/insights-stripes.webp"
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 400px, (min-width: 768px) 320px, 304px"
                          className="pointer-events-none object-cover object-center opacity-[0.04] dark:opacity-[0.16] dark:mix-blend-screen"
                        />
                        <span
                          aria-hidden="true"
                          className="relative z-10 flex h-12 w-12 items-center justify-center rounded-xl text-brand-ink dark:text-white"
                        >
                          <Icon className="h-8 w-8 md:h-9 md:w-9 lg:h-10 lg:w-10 stroke-[1.6]" />
                        </span>
                        <dl className="relative z-10 flex flex-col-reverse items-center">
                          <dt className="mt-2 type-body-sm md:type-body lg:text-body-lg text-ink-secondary">{b.label}</dt>
                          <dd className="mt-4 font-display text-figure-sm font-semibold leading-none tracking-[-0.03em] text-ink md:type-stat lg:text-[length:var(--type-h1)]">
                            {isolateLeadingFigure(b.value)}
                          </dd>
                        </dl>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>

      <div className="relative mt-10 md:mt-14">
        <TapeMarquee />
      </div>
    </section>
  );
}
