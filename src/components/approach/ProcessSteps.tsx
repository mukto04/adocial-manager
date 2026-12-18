"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, m, useInView, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { CloudEdge } from "@/components/home/CloudEdge";
import { Container, SplitHeading } from "@/components/home/primitives";
import { EngineDashboard } from "@/components/home/EngineDashboard";
import { useTranslations } from "next-intl";
import { useSiteData } from "@/i18n/site-data";

const EASE = [0.22, 1, 0.36, 1] as const;

/* One transparent 3D cut-out per step, same order as PROCESS_STEPS. */
const STEP_ART = [
  "/images/process/steps/step-01.webp",
  "/images/process/steps/step-02-cubes.webp",
  "/images/process/steps/step-03-ring.webp",
  "/images/process/steps/step-04.webp",
];
const STEP_MS = 6000;

/*
 * /approach process (ScaleLab-style step showcase). A row of step tabs drives
 * one panel: copy on the left, a navy card on the right with the step's huge
 * faint numeral, its deliverable and progress dots (the active dot stretches
 * into a pill and fills over the step's time). Auto-advances only while in
 * view and not hovered or focused; never under reduced motion.
 */
export function ProcessSteps() {
  const { HOME, PROCESS_STEPS } = useSiteData();
  const t = useTranslations("ui.ProcessSteps");
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();
  const running = inView && !paused && !reduce;
  const step = PROCESS_STEPS[active];
  const total = PROCESS_STEPS.length;

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setActive((a) => (a + 1) % total), STEP_MS);
    return () => window.clearTimeout(timer);
  }, [running, active, total]);

  const go = (i: number) => setActive((i + total) % total);

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = (i + d + total) % total;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="process" className="relative bg-paper py-14 md:py-28">
      <CloudEdge from="canvas" to="white" />
      <Container className="relative">
        <SplitHeading soft label={HOME.process.eyebrow} lead={HOME.process.heading} muted={HOME.process.headingMuted} />

        <div
          ref={ref}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          className="mt-8 md:mt-16"
        >
          <div role="tablist" aria-label={t("tabsLabel")} className="grid grid-cols-4 gap-1 rounded-[18px] border border-line bg-canvas p-1">
            {PROCESS_STEPS.map((s, i) => {
              const selected = i === active;
              return (
                <button
                  key={s.number}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`process-tab-${i}`}
                  aria-selected={selected}
                  aria-controls="process-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  className={cn(
                    "relative isolate flex min-h-12 cursor-pointer items-center justify-center rounded-[14px] px-2.5 py-2 text-center transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 md:min-h-14 md:px-3 xl:px-4",
                    selected ? "text-brand-ink" : "text-ink-muted hover:text-ink"
                  )}
                >
                  {/* One soft-blue pill that glides to the selected tab. */}
                  {selected && (
                    <m.span
                      layoutId="process-tab-pill"
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 rounded-[14px] bg-brand-tint ring-1 ring-inset ring-brand/15"
                      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 }}
                    />
                  )}
                  {/* Number only on small screens, where the title is hidden. */}
                  <span className="type-label-medium lg:hidden">
                    {s.number}
                  </span>
                  <span className="sr-only type-label-medium leading-snug lg:not-sr-only">{s.title}</span>
                </button>
              );
            })}
          </div>

          <div
            id="process-panel"
            role="tabpanel"
            aria-labelledby={`process-tab-${active}`}
            className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2"
          >
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={step.number}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: reduce ? 0 : 0.22, ease: EASE }}
                className="flex flex-col rounded-[24px] border border-line bg-paper p-5 md:p-8 xl:p-10"
              >
                <p className="type-accent text-brand-ink">{step.timing}</p>
                <h3 className="mt-2.5 type-h3 text-ink md:mt-3">{step.title}</h3>
                <p className="mt-3 max-w-[480px] type-body text-ink-secondary md:mt-4">{step.description}</p>
                <ul className="mt-5 mb-2 grid gap-2.5 sm:grid-cols-2 sm:gap-x-5 md:mt-6 md:mb-8">
                  {step.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 type-body-sm text-ink">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-tint text-brand-ink">
                        <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
                      </span>
                      {pt}
                    </li>
                  ))}
                </ul>

                {/* Footer row mirrors the navy card: divider, then controls, on the same line as its dots. */}
                <div className="mt-6 flex items-center gap-2 border-t border-line/50 pt-4 md:pt-5 lg:mt-auto">
                  <button
                    type="button"
                    onClick={() => go(active - 1)}
                    aria-label={t("previous")}
                    className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-line text-ink transition-colors hover:bg-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                  >
                    <ArrowLeft className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => go(active + 1)}
                    aria-label={t("next")}
                    className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-brand text-white transition-colors hover:bg-brand-strong dark:hover:bg-brand-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                  >
                    <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                  </button>
                </div>
              </m.div>
            </AnimatePresence>

            <div className="relative flex flex-col overflow-hidden rounded-[24px] bg-night p-5 text-white md:p-8 lg:min-h-[380px] xl:p-10">
              {/* Rounded-tile pattern, screened onto the navy so only its lighter tiles show. */}
              <Image
                src="/images/patterns/tile-grid.webp"
                alt=""
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="pointer-events-none object-cover opacity-85 mix-blend-screen"
              />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-br from-black/15 to-black/35" />

              <div className="flex flex-col md:flex-row-reverse md:items-center md:justify-between md:gap-8 lg:mt-auto lg:block">
                <div className="relative mb-3 flex items-start justify-between gap-4 md:mb-0 md:shrink-0 md:block lg:static lg:pointer-events-none">
                  <span aria-hidden="true" className="font-display type-h1 leading-none text-white/12 tabular-nums md:hidden">
                    {step.number}
                  </span>
                  <AnimatePresence mode="wait" initial={false}>
                    <m.div
                      key={step.number}
                      aria-hidden="true"
                      initial={{ opacity: 0, scale: 0.88, rotate: -6 }}
                      animate={{ opacity: 1, scale: 1, rotate: 0 }}
                      exit={{ opacity: 0, scale: 0.92, rotate: 4 }}
                      transition={{ duration: reduce ? 0 : 0.32, ease: EASE }}
                      className="relative h-[104px] w-[104px] shrink-0 md:h-[176px] md:w-[176px] lg:pointer-events-none lg:absolute lg:end-8 lg:top-6 lg:h-[185px] lg:w-[185px] xl:h-[225px] xl:w-[225px]"
                    >
                      <Image src={STEP_ART[active % STEP_ART.length]} alt="" fill sizes="(min-width: 1280px) 225px, (min-width: 768px) 176px, 104px" className="object-contain" />
                    </m.div>
                  </AnimatePresence>
                </div>

                <div className="relative min-w-0 flex-1">
                  <p className="type-label-medium text-white/70">{t("deliverable")}</p>
                  <p className="mt-2 type-h5 text-white lg:max-w-[58%] xl:max-w-[62%]">{step.deliverable}</p>
                  {/* Kept clear of the step art in the top-right corner on desktop. */}
                  <p className="mt-2 type-body text-white/75 lg:max-w-[58%] xl:max-w-[62%]">{step.summary}</p>
                  <p className="mt-4 flex w-full max-w-full flex-col gap-0.5 rounded-2xl bg-white/[0.08] px-4 py-2.5 type-label-medium text-white ring-1 ring-inset ring-white/15 sm:inline-flex sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-2 sm:rounded-full sm:bg-white/10 sm:px-3.5 sm:py-1.5">
                    <span className="text-white/60">{t("outcome")}</span>
                    <span>{step.outcome}</span>
                  </p>
                </div>
              </div>

              {/* Same height as the arrow row in the white card (pt-5 + 44px buttons) so the dividers line up. */}
              <div className="relative mt-6 flex min-h-[56px] items-center gap-2 border-t border-white/[0.06] pt-4 md:mt-8 md:min-h-[64px] md:pt-5" aria-hidden="true">
                  {PROCESS_STEPS.map((s, i) => (
                    <span
                      key={s.number}
                      className={cn(
                        "relative h-2 overflow-hidden rounded-full bg-white/20 transition-[width] duration-500",
                        i === active ? "w-10" : "w-2"
                      )}
                    >
                      {i === active && (
                        <m.span
                          key={`${active}-${running}`}
                          className="absolute inset-0 origin-left rounded-full bg-white"
                          initial={{ scaleX: running ? 0 : 1 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: running ? STEP_MS / 1000 : 0, ease: "linear" }}
                        />
                      )}
                    </span>
                  ))}
                </div>
            </div>
          </div>
        </div>

        {/* What a running account looks like once the four steps are in place. */}
        <EngineDashboard />
      </Container>
    </section>
  );
}
