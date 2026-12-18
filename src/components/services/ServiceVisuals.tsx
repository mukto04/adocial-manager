"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { m, useInView, useReducedMotion, type Transition } from "framer-motion";
import { Check, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSiteData } from "@/i18n/site-data";

/*
 * Animated data visuals for the /services rows. Motion measured from the
 * reference (see .reanimate/growza-services/spec.md): every entrance is one
 * slightly under-damped spring (~1% overshoot), fired once on in-view. After
 * the entrance each visual keeps a quiet loop going while it is on screen
 * (`loop`); reduced motion gets the settled frame only.
 */

/** ~0.8s settle: bars, icons, graph. */
export const SPRING_FAST: Transition = { type: "spring", stiffness: 156, damping: 20, mass: 1 };
/** ~1s settle: badges, buttons, scale-from-2 pops. */
export const SPRING_POP: Transition = { type: "spring", stiffness: 100, damping: 16, mass: 1 };
/** ~1s settle with 150px travel: metric rows. */
const SPRING_SLIDE: Transition = { type: "spring", stiffness: 110, damping: 17, mass: 1 };

const VIEW = { once: true, margin: "0px 0px -100px 0px" } as const;

function useEntrance<T extends Element>() {
  const ref = useRef<T>(null);
  const inView = useInView(ref, VIEW);
  const onScreen = useInView(ref, { margin: "100px" });
  const reduce = useReducedMotion();
  return { ref, show: inView || !!reduce, reduce: !!reduce, loop: onScreen && !reduce };
}

/** Endless sine-ish loop; `delay` offsets the phase so siblings drift apart. */
const drift = (duration: number, delay = 0): Transition => ({
  duration,
  delay,
  repeat: Infinity,
  repeatType: "mirror",
  ease: "easeInOut",
});

function Source({ children }: { children: React.ReactNode }) {
  return (
    <p className="absolute bottom-4 left-4 z-10 max-w-[calc(100%-2rem)] truncate rounded-full bg-paper/85 px-2.5 py-1 type-small text-ink-muted backdrop-blur-sm md:bottom-5 md:left-5">{children}</p>
  );
}

/* ─── 01 · Meta: three placements merge into one plan ─────────────── */

/** 3D placement icons, in the order of SERVICE_SHOWCASE.meta.inputs. */
const PLACEMENT_IMAGES = ["/images/orbit/facebook.webp", "/images/orbit/instagram.webp", "/images/platforms/meta.webp"];

/* Three feed lines; a light pulse runs down each, one after another, into the plan pill. */
const MERGE_PATHS = [
  "M2 0V34C2 52 14 58 40 62C80 68 97 74 97 100",
  "M97 0V100",
  "M192 0V34C192 52 180 58 154 62C114 68 97 74 97 100",
];
const PULSE_CYCLE = 2.4; // seconds, one pulse per line per cycle

export function MergeVisual() {
  const { ref, show, reduce, loop } = useEntrance<HTMLDivElement>();
  const { SERVICE_SHOWCASE } = useSiteData();
  const data = SERVICE_SHOWCASE.meta;
  const t = (d: number): Transition => (reduce ? { duration: 0 } : { ...SPRING_FAST, delay: d });

  return (
    <div ref={ref} className="relative h-[230px] w-[250px] sm:scale-[1.2] md:scale-[1.38] lg:scale-[1.15]">
      {data.inputs.map((name, i) => {
        return (
          <m.div
            key={name}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={show ? { opacity: 1, scale: 1 } : undefined}
            transition={t(i * 0.1)}
            style={{ left: 30 + i * 95 }}
            className="absolute top-0 -translate-x-1/2"
            title={name}
          >
            <m.div
              animate={loop ? { y: [0, -5] } : { y: 0 }}
              transition={loop ? drift(1.6, i * 0.35) : { duration: 0.3 }}
              className="relative flex h-[60px] w-[60px] items-center justify-center overflow-hidden rounded-full border border-line bg-paper shadow-[0_6px_16px_-8px_rgba(11,22,51,0.18)] dark:border-line-strong dark:bg-canvas/90"
            >
              <Image src={PLACEMENT_IMAGES[i]} alt="" width={60} height={60} className={cn("h-full w-full object-contain", i < 2 ? "p-2" : "p-[9px]")} />
            </m.div>
            <span className="sr-only">{name}</span>
          </m.div>
        );
      })}

      <m.svg
        viewBox="0 0 194 100"
        initial={{ opacity: 0.6, scale: 0.9 }}
        animate={show ? { opacity: 1, scale: 1 } : undefined}
        transition={t(0.1)}
        className="absolute top-[60px] left-[28px] h-[100px] w-[194px] overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="merge-line" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="100">
            <stop offset="0" stopColor="var(--line-strong)" />
            <stop offset="1" stopColor="var(--brand)" />
          </linearGradient>
        </defs>
        {MERGE_PATHS.map((d) => (
          <path key={d} d={d} stroke="url(#merge-line)" strokeWidth="2" />
        ))}
        {loop &&
          MERGE_PATHS.map((d, i) => (
            <m.path
              key={`pulse-${d}`}
              d={d}
              stroke="var(--brand)"
              strokeWidth="3"
              strokeLinecap="round"
              initial={{ pathLength: 0.18, pathOffset: -0.2, opacity: 0 }}
              animate={{ pathOffset: [-0.2, 1], opacity: [0, 1, 1, 0] }}
              transition={{
                duration: 1.1,
                ease: "easeIn",
                delay: i * 0.25,
                repeat: Infinity,
                repeatDelay: PULSE_CYCLE - 1.1,
                opacity: { duration: 1.1, times: [0, 0.15, 0.85, 1], delay: i * 0.25, repeat: Infinity, repeatDelay: PULSE_CYCLE - 1.1 },
              }}
            />
          ))}
      </m.svg>

      <m.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={show ? { opacity: 1, scale: 1 } : undefined}
        transition={t(0.3)}
        className="absolute top-[160px] left-1/2 -translate-x-1/2"
      >
        {/* Breathes as the pulses land (they arrive ~1.1–1.6s into each cycle). */}
        <m.div
          animate={loop ? { scale: [1, 1, 1.05, 1] } : { scale: 1 }}
          transition={loop ? { duration: PULSE_CYCLE, times: [0, 0.48, 0.6, 0.8], repeat: Infinity, ease: "easeOut" } : { duration: 0.3 }}
          className="flex h-[46px] items-center gap-2 rounded-full bg-gradient-to-r from-brand-tint via-brand to-brand-strong pr-5 pl-2 whitespace-nowrap text-white shadow-[0_14px_30px_-14px_rgba(39,95,235,0.7)]"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-brand">
            <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
          </span>
          <span className="type-label-medium">{data.result}</span>
        </m.div>
      </m.div>
    </div>
  );
}

/* ─── 02 · Google: bar chart with one lifted bar ──────────────────── */

/* Per-bar start offsets read from the reference (seconds). */
const BAR_DELAYS = [0, 0.1, 0.22, 0.02, 0.1, 0.32, 0.1, 0.02, 0.1];

/* Loop: each grey bar breathes to this share of its height, on its own clock. */
const BAR_LOW = [0.62, 0.78, 0.55, 0.85, 0.6, 0.72, 1, 0.66, 0.8];

export function BarsVisual() {
  const { ref, show, reduce, loop } = useEntrance<HTMLDivElement>();
  const { SERVICE_SHOWCASE } = useSiteData();
  const data = SERVICE_SHOWCASE.google;

  return (
    <>
      <div ref={ref} className="relative flex h-[200px] items-end gap-3 pt-10 sm:scale-[1.15] md:scale-[1.32] lg:scale-[1.14]">
        {data.bars.map((h, i) => {
          const lifted = i === data.highlight;
          return (
            <m.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={show ? { opacity: 1, y: 0 } : undefined}
              transition={reduce ? { duration: 0 } : { ...SPRING_FAST, delay: BAR_DELAYS[i] ?? 0 }}
              style={{ height: `${Math.round(h * 160)}px` }}
              className="relative flex w-5 items-end"
            >
              <m.div
                animate={loop && !lifted ? { scaleY: [1, BAR_LOW[i] ?? 0.7] } : { scaleY: 1 }}
                transition={loop && !lifted ? drift(1.4 + (i % 3) * 0.35, 0.8 + (BAR_DELAYS[i] ?? 0) * 3) : { duration: 0.4 }}
                style={{ originY: 1 }}
                className={cn("h-full w-full rounded-full", lifted ? "bg-gradient-to-b from-brand to-brand/10" : "bg-[var(--line)]")}
              />
              {lifted && (
                <m.span
                  initial={{ opacity: 0, scale: 2 }}
                  animate={show ? { opacity: 1, scale: 1 } : undefined}
                  transition={reduce ? { duration: 0 } : { ...SPRING_POP, delay: 0.5 }}
                  className="absolute -top-9 left-1/2 -translate-x-1/2"
                >
                  <m.span
                    animate={loop ? { y: [0, -4] } : { y: 0 }}
                    transition={loop ? drift(1.2, 1) : { duration: 0.3 }}
                    className="block rounded-full bg-brand px-2.5 py-1 whitespace-nowrap type-label-medium text-white shadow-[0_10px_22px_-12px_rgba(39,95,235,0.8)]"
                  >
                    {data.badge}
                  </m.span>
                </m.span>
              )}
            </m.div>
          );
        })}
      </div>
      <Source>{data.source}</Source>
    </>
  );
}

/* ─── 03 · Tracking: rising area graph with a marked point ────────── */

const GRAPH_W = 470;
const GRAPH_H = 233;
const MARK = { x: 268, y: 92 };
const LINE = "M0 190 C60 190 90 160 140 126 S220 94 268 92 S390 46 470 12";

export function GraphVisual() {
  const { ref, show, reduce, loop } = useEntrance<HTMLDivElement>();
  const { SERVICE_SHOWCASE } = useSiteData();
  const data = SERVICE_SHOWCASE.tracking;
  const pop = (d: number): Transition => (reduce ? { duration: 0 } : { ...SPRING_POP, delay: d });

  return (
    <>
      <div ref={ref} className="absolute inset-x-0 bottom-0 h-[72%]">
        <m.svg
          viewBox={`0 0 ${GRAPH_W} ${GRAPH_H}`}
          preserveAspectRatio="none"
          initial={{ opacity: 0, y: 40 }}
          animate={show ? { opacity: 1, y: 0 } : undefined}
          transition={reduce ? { duration: 0 } : SPRING_FAST}
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="graph-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="var(--brand)" stopOpacity="0.18" />
              <stop offset="1" stopColor="var(--brand)" stopOpacity="0" />
            </linearGradient>
            {/* A soft glow that travels left → right along the line. */}
            <linearGradient id="graph-sheen" gradientUnits="userSpaceOnUse" x1="-160" y1="0" x2="0" y2="0">
              <stop offset="0" stopColor="var(--brand)" stopOpacity="0" />
              <stop offset="0.5" stopColor="var(--brand)" stopOpacity="0.5" />
              <stop offset="1" stopColor="var(--brand)" stopOpacity="0" />
              {loop && (
                <animateTransform attributeName="gradientTransform" type="translate" from="0 0" to={`${GRAPH_W + 160} 0`} dur="3.2s" repeatCount="indefinite" />
              )}
            </linearGradient>
          </defs>
          <path d={`${LINE} V${GRAPH_H} H0Z`} fill="url(#graph-fill)" />
          <path d={LINE} fill="none" stroke="var(--brand)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          {loop && (
            <path d={LINE} fill="none" stroke="url(#graph-sheen)" strokeWidth="7" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          )}
        </m.svg>

        <div
          className="absolute"
          style={{ left: `${(MARK.x / GRAPH_W) * 100}%`, top: `${(MARK.y / GRAPH_H) * 100}%` }}
        >
          {loop && (
            <m.span
              aria-hidden="true"
              initial={{ opacity: 0.5, scale: 1 }}
              animate={{ opacity: [0.5, 0], scale: [1, 3.2] }}
              transition={{ duration: 1.8, ease: "easeOut", repeat: Infinity, delay: 0.6 }}
              className="absolute top-0 left-0 block h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand"
            />
          )}
          <m.span
            initial={{ opacity: 0, scale: 2 }}
            animate={show ? { opacity: 1, scale: 1 } : undefined}
            transition={pop(0.3)}
            className="absolute top-0 left-0 block h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-paper bg-brand shadow-[0_0_0_6px_rgba(39,95,235,0.15)]"
          />
          <m.span
            initial={{ opacity: 0, scale: 2 }}
            animate={show ? { opacity: 1, scale: 1 } : undefined}
            transition={pop(0.18)}
            className="absolute -top-11 left-0 block -translate-x-1/2"
          >
            <m.span
              animate={loop ? { y: [0, -4] } : { y: 0 }}
              transition={loop ? drift(1.3, 0.8) : { duration: 0.3 }}
              className="block rounded-full bg-brand px-2.5 py-1 whitespace-nowrap type-label-medium text-white shadow-[0_10px_22px_-12px_rgba(39,95,235,0.8)]"
            >
              {data.badge}
            </m.span>
          </m.span>
        </div>
      </div>
      <Source>{data.source}</Source>
    </>
  );
}

/* ─── 04 · Reporting: rows slide in, then the highlight walks the rows ─ */

const METRIC_STEP = 2400; // ms the highlight rests on each row
const ROW_H = 50;
const ROW_GAP = 16;

function MetricRow({ label, value, active, index }: { label: string; value: string; active: boolean; index: number }) {
  const { ref, show, reduce } = useEntrance<HTMLDivElement>();
  return (
    <m.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -150 : 150 }}
      animate={show ? { opacity: 1, x: 0 } : undefined}
      transition={reduce ? { duration: 0 } : SPRING_SLIDE}
      style={{ height: ROW_H }}
      className={cn(
        "relative flex w-full items-center justify-between rounded-[14px] border px-4 transition-colors duration-500",
        active ? "border-transparent bg-transparent text-white" : "border-line bg-paper text-ink-muted",
      )}
    >
      <span className="type-body-medium">{label}</span>
      <span className={cn("flex items-center gap-1.5 type-body-medium transition-colors duration-500", active ? "text-white" : "text-ink-secondary")}>
        {active && <TrendingUp className="h-4 w-4" aria-hidden="true" />}
        {value}
      </span>
    </m.div>
  );
}

export function MetricsVisual() {
  const { SERVICE_SHOWCASE } = useSiteData();
  const data = SERVICE_SHOWCASE.reporting;
  const { ref, show, reduce, loop } = useEntrance<HTMLDivElement>();
  const start = Math.max(0, data.rows.findIndex((r) => r.highlight));
  const [active, setActive] = useState(start);

  useEffect(() => {
    if (!loop) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % data.rows.length), METRIC_STEP);
    return () => window.clearInterval(id);
  }, [loop, data.rows.length]);

  return (
    <>
      <div ref={ref} className="relative flex w-[310px] max-w-[80%] flex-col sm:scale-[1.15] md:scale-[1.28] lg:scale-[1.12]" style={{ gap: ROW_GAP }}>
        {/* One highlight slab behind the rows; it glides to the active row. */}
        <m.span
          aria-hidden="true"
          initial={{ opacity: 0, y: start * (ROW_H + ROW_GAP) }}
          animate={{ opacity: show ? 1 : 0, y: active * (ROW_H + ROW_GAP) }}
          transition={
            reduce
              ? { duration: 0 }
              : { y: { type: "spring", stiffness: 220, damping: 26 }, opacity: { duration: 0.4, delay: 0.5 } }
          }
          style={{ height: ROW_H }}
          className="absolute inset-x-0 top-0 rounded-[14px] bg-gradient-to-r from-brand-strong to-brand shadow-[0_14px_30px_-14px_rgba(39,95,235,0.7)]"
        />
        {data.rows.map((r, i) => (
          <MetricRow key={r.label} index={i} label={r.label} value={r.value} active={i === active} />
        ))}
      </div>
      <Source>{data.source}</Source>
    </>
  );
}
