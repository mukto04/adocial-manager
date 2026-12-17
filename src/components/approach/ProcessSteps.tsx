"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, m, useInView, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { CloudEdge } from "@/components/home/CloudEdge";
import { Container, SplitHeading } from "@/components/home/primitives";
import { EngineDashboard } from "@/components/home/EngineDashboard";
import { HOME, PROCESS_STEPS } from "@/data/siteData";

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
    const t = window.setTimeout(() => setActive((a) => (a + 1) % total), STEP_MS);
    return () => window.clearTimeout(t);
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
    <section id="process" className="relative bg-white py-20 md:py-28">
      <CloudEdge from="canvas" to="white" />
      <Container className="relative">
        <SplitHeading soft label={HOME.process.eyebrow} lead={HOME.process.heading} muted={HOME.process.headingMuted} />

        <div
          ref={ref}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          className="mt-12 md:mt-16"
        >
          <div role="tablist" aria-label="Process steps" className="grid grid-cols-4 gap-1 rounded-[18px] border border-line bg-canvas p-1">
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
                    "relative isolate flex h-12 cursor-pointer items-center justify-center rounded-[14px] px-4 text-center transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 md:h-14",
                    selected ? "text-brand-strong" : "text-ink-muted hover:text-ink"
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
                  <span className="sr-only truncate type-body-medium lg:not-sr-only">{s.title}</span>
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
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: reduce ? 0 : 0.35, ease: EASE }}
                className="flex flex-col rounded-[24px] border border-line bg-white p-6 md:p-10"
              >
                <p className="type-accent text-brand-strong">{step.timing}</p>
                <h3 className="mt-3 type-h3 text-ink">{step.title}</h3>
                <p className="mt-4 max-w-[480px] type-body text-ink-secondary">{step.description}</p>
                <ul className="mt-6 mb-8 grid gap-2.5 sm:grid-cols-2 sm:gap-x-6">
                  {step.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 type-body-sm text-ink">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-tint text-brand-strong">
                        <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
                      </span>
                      {pt}
                    </li>
                  ))}
                </ul>

                {/* Footer row mirrors the navy card: divider, then controls, on the same line as its dots. */}
                <div className="mt-8 flex items-center gap-2 border-t border-line/50 pt-5 lg:mt-auto">
                  <button
                    type="button"
                    onClick={() => go(active - 1)}
                    aria-label="Previous step"
                    className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-line text-ink transition-colors hover:bg-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => go(active + 1)}
                    aria-label="Next step"
                    className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-brand text-white transition-colors hover:bg-brand-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </m.div>
            </AnimatePresence>

            <div className="relative flex min-h-[370px] flex-col overflow-hidden rounded-[24px] bg-ink p-6 text-white md:min-h-[380px] md:p-10">
              {/* Rounded-tile pattern, screened onto the navy so only its lighter tiles show. */}
              <Image
                src="/images/patterns/tile-grid.webp"
                alt=""
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="pointer-events-none object-cover opacity-85 mix-blend-screen"
              />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-br from-black/15 to-black/35" />
              <AnimatePresence mode="wait" initial={false}>
                <m.div
                  key={step.number}
                  aria-hidden="true"
                  initial={{ opacity: 0, scale: 0.85, rotate: -8 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.9, rotate: 6 }}
                  transition={{ duration: reduce ? 0 : 0.6, ease: EASE }}
                  className="pointer-events-none absolute right-4 top-4 h-[130px] w-[130px] md:right-8 md:top-6 md:h-[230px] md:w-[230px]"
                >
                  <Image src={STEP_ART[active % STEP_ART.length]} alt="" fill sizes="(min-width: 768px) 230px, 130px" className="object-contain" />
                </m.div>
              </AnimatePresence>

              <div className="relative mt-auto">
                <p className="type-label-medium text-white/70">Deliverable</p>
                <p className="mt-2 type-h5 text-white md:max-w-[62%]">{step.deliverable}</p>
                {/* Kept clear of the step art in the top-right corner. */}
                <p className="mt-2 type-body text-white/75 md:max-w-[62%]">{step.summary}</p>
                <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 type-label-medium text-white ring-1 ring-inset ring-white/15">
                  <span className="text-white/60">Outcome</span>
                  {step.outcome}
                </p>

                {/* Same height as the arrow row in the white card (pt-5 + 44px buttons) so the dividers line up. */}
                <div className="mt-8 flex min-h-[64px] items-center gap-2 border-t border-white/[0.06] pt-5" aria-hidden="true">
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
        </div>

        {/* What a running account looks like once the four steps are in place. */}
        <EngineDashboard />
      </Container>
    </section>
  );
}
