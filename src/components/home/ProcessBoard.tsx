"use client";

import Image from "next/image";
import { useTheme } from "@/components/providers/ThemeProvider";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { m, useReducedMotion } from "framer-motion";
import {
  ChartLine,
  ChartPie,
  Database,
  Funnel,
  Gauge,
  Layers,
  Mail,
  Megaphone,
  MousePointerClick,
  Pause,
  Play,
  Search,
  Server,
  ShoppingCart,
  Smartphone,
  Target,
  TrendingUp,
  Users,
  Webhook,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button, ArrowBadge } from "@/components/ui/button";
import { RouteGlobe, type GlobeTheme, type Place } from "@/components/ui/route-globe";
import { Container, SectionLabel } from "@/components/home/primitives";
import { Reveal, softReveal } from "@/components/motion/MotionPrimitives";
import { useSiteData } from "@/i18n/site-data";

/*
 * "How it works" bento (ScaleLab-style, measured from scalelab.framer.website
 * — see .reanimate/scalelab-bento). Six cards on a 1 : 1.53 : 1 grid, each a
 * live visual over a caption bar (small uppercase eyebrow + title). Cards fade
 * in on view (0.9s); every visual then loops on its own clock.
 */

/* ─── Card shell ─────────────────────────────────────────────────────── */

function BentoCard({
  eyebrow,
  title,
  children,
  className,
  action,
  index,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
  className?: string;
  action?: React.ReactNode;
  index: number;
}) {
  const reduce = useReducedMotion();
  return (
    <m.article
      initial={reduce ? false : { opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: (index % 3) * 0.06 }}
      className={cn("flex flex-col overflow-hidden rounded-[20px] border border-line bg-paper", className)}
    >
      <div className="relative h-[260px] overflow-hidden bg-canvas bg-[radial-gradient(70%_80%_at_50%_45%,var(--brand-tint-soft)_0%,transparent_70%)] md:h-[300px]">
        {children}
      </div>
      <div className="flex items-center justify-between gap-4 border-t border-line px-6 py-5">
        <div>
          <p className="type-label-medium uppercase text-ink-muted">{eyebrow}</p>
          <h3 className="mt-1 type-h5 text-ink">{title}</h3>
        </div>
        {action}
      </div>
    </m.article>
  );
}

/* ─── 1 · Signal ring: arc spins once every 10s ─────────────────────── */

function SignalRing() {
  const { HOME } = useSiteData();
  const { value, label } = HOME.process.stat;
  const R = 74;
  const C = 2 * Math.PI * R;
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      {/* Speed-line burst behind the ring (white centre keeps the figure clean). */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-paper bg-[url('/images/patterns/speed-lines.svg')] bg-cover bg-center dark:hidden"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden bg-canvas bg-[radial-gradient(70%_80%_at_50%_45%,var(--brand-tint-soft)_0%,transparent_72%)] dark:block"
      >
        <div
          className="absolute inset-0 bg-brand-tint opacity-55"
          style={{
            maskImage: "url('/images/patterns/speed-lines.svg')",
            WebkitMaskImage: "url('/images/patterns/speed-lines.svg')",
            maskSize: "cover",
            WebkitMaskSize: "cover",
            maskPosition: "center",
            WebkitMaskPosition: "center",
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
          }}
        />
      </div>
      <div className="relative h-[166px] w-[166px] rounded-full bg-paper dark:shadow-[0_0_44px_-14px_rgba(50,130,254,0.3)]">

        <svg viewBox="0 0 166 166" className="absolute inset-0" aria-hidden="true">
          <circle cx="83" cy="83" r={R} fill="none" stroke="var(--line)" strokeWidth="8" />
        </svg>
        <m.svg
          viewBox="0 0 166 166"
          className="absolute inset-0"
          animate={{ rotate: 360 }}
          transition={{ duration: 10, ease: "linear", repeat: Infinity }}
          aria-hidden="true"
        >
          <circle
            cx="83"
            cy="83"
            r={R}
            fill="none"
            stroke="var(--brand)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={`${C * 0.78} ${C}`}
          />
        </m.svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="type-stat tabular-nums text-ink">{value}</span>
          <span className="mt-1 type-small text-ink-muted">{label}</span>
        </div>
      </div>
    </div>
  );
}

/* ─── 2 · Stage avatars: name tooltip follows the hovered stage ─────── */

/* Same order as HOME.process.tags. Transparent 3D cutouts sit inset inside circular stage medallions. */
const STAGE_IMAGES: { src: string; cutout?: boolean }[] = [
  { src: "/images/process/stage-audit-report.webp", cutout: true },
  { src: "/images/process/stage-strategy-idea.webp", cutout: true },
  { src: "/images/process/stage-launch.webp", cutout: true },
  { src: "/images/process/stage-scale-growth.webp", cutout: true },
];
const AVATAR = 96;
const OVERLAP = 22;

function StageAvatars() {
  const { HOME } = useSiteData();
  const tags = HOME.process.tags;
  const [active, setActive] = useState(0);
  const step = AVATAR - OVERLAP;
  const width = AVATAR + step * (tags.length - 1);

  return (
    <div className="absolute inset-0 flex items-center justify-center pt-6">
      <div className="relative" style={{ width, height: AVATAR }} onMouseLeave={() => setActive(0)}>
        <m.span
          className="pointer-events-none absolute -top-14 z-30 -translate-x-1/2 rounded-full bg-brand px-3 py-1 whitespace-nowrap type-label-medium text-white shadow-[0_10px_24px_-12px_rgba(39,95,235,0.8)] after:absolute after:top-full after:left-1/2 after:-translate-x-1/2 after:border-[5px] after:border-transparent after:border-t-brand"
          animate={{ left: AVATAR / 2 + active * step }}
          transition={{ type: "spring", stiffness: 380, damping: 32 }}
          aria-hidden="true"
        >
          {tags[active]}
        </m.span>
        {tags.map((tag, i) => {
          const img = STAGE_IMAGES[i];
          const on = i === active;
          return (
            <m.button
              key={tag}
              type="button"
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              aria-label={tag}
              aria-pressed={on}
              animate={{ scale: on ? 1.22 : 1 }}
              transition={{ type: "spring", stiffness: 380, damping: 28 }}
              style={{ left: i * step, width: AVATAR, height: AVATAR, zIndex: on ? 20 : 10 - Math.abs(i - active) }}
              className={cn(
                "absolute top-0 overflow-hidden rounded-full border-4 border-paper bg-paper transition-shadow duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand dark:bg-[radial-gradient(circle_at_35%_28%,rgba(50,130,254,0.18)_0%,#121215_82%)]",
                on
                  ? "shadow-[0_18px_36px_-14px_rgba(11,22,51,0.5)] dark:shadow-[0_20px_38px_-12px_rgba(0,0,0,0.9)] dark:ring-1 dark:ring-brand/45"
                  : "shadow-[0_12px_28px_-16px_rgba(11,22,51,0.45)] dark:shadow-[0_12px_28px_-14px_rgba(0,0,0,0.75)] dark:ring-1 dark:ring-white/10"
              )}
            >
              <span className="sr-only">{tag}</span>
              <Image
                src={img.src}
                alt=""
                width={120}
                height={120}
                className={cn(
                  "h-full w-full",
                  img.cutout ? "object-contain p-3.5" : "object-cover",
                  "transition-[filter,opacity] duration-300 dark:drop-shadow-[0_6px_12px_rgba(0,0,0,0.45)]",
                  !on && "opacity-85 saturate-[0.75]"
                )}
              />
            </m.button>
          );
        })}
      </div>
    </div>
  );
}

/* ─── 3 · Toolkit: three icon rows drift (~8.5px/s), middle reversed ── */

const TOOL_ROWS: LucideIcon[][] = [
  [Megaphone, Target, Search, ChartLine, Users, MousePointerClick, Layers, Mail],
  [Server, Webhook, Database, Funnel, Gauge, Workflow, Zap, Smartphone],
  [ShoppingCart, ChartPie, TrendingUp, Target, Megaphone, Search, Users, Layers],
];
const ICON_PITCH = 56; // 40px tile + 16px gap
const DRIFT = 8.5; // px per second, measured

function ToolkitMarquee() {
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-[10px] [mask-image:linear-gradient(90deg,transparent,black_18%,black_82%,transparent)]">
      {TOOL_ROWS.map((row, r) => {
        const loop = row.length * ICON_PITCH;
        const reverse = r === 1;
        return (
          <m.ul
            key={r}
            className="flex w-max gap-4"
            initial={{ x: reverse ? -loop : 0 }}
            animate={{ x: reverse ? 0 : -loop }}
            transition={{ duration: loop / DRIFT, ease: "linear", repeat: Infinity }}
            aria-hidden="true"
          >
            {[...row, ...row, ...row].map((Icon, i) => (
              <li key={i} className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-paper text-ink-muted">
                <Icon className="h-[18px] w-[18px]" strokeWidth={1.7} />
              </li>
            ))}
          </m.ul>
        );
      })}
      <div className="pointer-events-none absolute top-1/2 left-1/2 flex h-[76px] w-[76px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[18px] bg-brand shadow-[0_0_0_10px_rgba(39,95,235,0.12),0_18px_40px_-10px_rgba(39,95,235,0.6)]">
        <Image src="/images/logo/favicon.png" alt="" width={40} height={40} className="h-10 w-10 brightness-0 invert" />
      </div>
    </div>
  );
}

/* ─── 4 · Audit globe: dotted earth, routes run out to client markets ─ */

/* Module-level so RouteGlobe's effect doesn't restart every render. */
const GLOBE_THEME: GlobeTheme = {
  ground: "transparent",
  land: "#0b1633",
  arc: "#275feb",
  glow: "rgb(39 95 235 / 0.10)",
  text: "#275feb",
  muted: "#5b6478",
};
const GLOBE_THEME_DARK: GlobeTheme = {
  ground: "transparent",
  land: "#d4d4d8",
  arc: "#4d94ff",
  glow: "rgb(50 130 254 / 0.14)",
  text: "#7fb2ff",
  muted: "#a1a1aa",
};
const GLOBE_HUB: Place = { name: "London", lon: -0.13, lat: 51.5 };
const GLOBE_MARKETS: Place[] = [
  { name: "New York", lon: -74.0, lat: 40.71, note: "EST" },
  { name: "Toronto", lon: -79.38, lat: 43.65, note: "EST" },
  { name: "Chicago", lon: -87.63, lat: 41.88, note: "CST" },
  { name: "Los Angeles", lon: -118.24, lat: 34.05, note: "PST" },
  { name: "Dublin", lon: -6.26, lat: 53.35, note: "GMT" },
  { name: "Stockholm", lon: 18.07, lat: 59.33, note: "CET" },
  { name: "Berlin", lon: 13.4, lat: 52.52, note: "CET" },
  { name: "Dubai", lon: 55.27, lat: 25.2, note: "GST" },
  { name: "Sydney", lon: 151.21, lat: -33.87, note: "AEST" },
];

function AuditGlobe() {
  const B = useSiteData().HOME.process.bento;
  const dark = useTheme().resolved === "dark";
  return (
    <>
      <RouteGlobe
        hub={GLOBE_HUB}
        places={GLOBE_MARKETS}
        theme={dark ? GLOBE_THEME_DARK : GLOBE_THEME}
        scale={0.6}
        offsetY={0.2}
        showFrom={false}
        startLon={-42}
        className="absolute inset-0"
      />
      <span className="pointer-events-none absolute top-5 left-5 flex items-center gap-2 rounded-full border border-line bg-paper/85 px-3 py-1 type-label-medium text-ink-secondary backdrop-blur-sm">
        <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
        {B.audit.note}
      </span>
    </>
  );
}

/* ─── 5 · Weekly report: line redraws every cycle, badge pops ───────── */

function WeeklyReport() {
  const B = useSiteData().HOME.process.bento;
  const t = useTranslations("ui.ProcessBoard");
  const line = "M8 118 C40 112 52 96 78 92 S124 100 150 74 S200 54 228 40 S262 22 284 14";
  return (
    <div className="absolute inset-0 flex items-center justify-center px-8">
      <div className="relative w-full max-w-[300px] rounded-2xl border border-line bg-paper p-4 shadow-[0_18px_40px_-28px_rgba(11,22,51,0.4)]">
        <div className="flex items-center justify-between">
          <span className="type-label-medium text-ink-secondary">{t("roasLast7Days")}</span>
          <span className="rounded-full bg-brand-tint px-2 py-0.5 type-label-medium text-brand-ink">{B.report.badge}</span>
        </div>
        <svg viewBox="0 0 292 128" className="mt-3 h-[110px] w-full" aria-hidden="true">
          {[32, 64, 96].map((y) => (
            <line key={y} x1="0" x2="292" y1={y} y2={y} stroke="var(--line)" strokeDasharray="3 5" />
          ))}
          <m.path
            d={line}
            fill="none"
            stroke="var(--brand)"
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: [0, 1, 1] }}
            transition={{ duration: 4, times: [0, 0.55, 1], ease: "easeInOut", repeat: Infinity }}
          />
          <m.circle
            cx="284"
            cy="14"
            r="5"
            fill="var(--brand)"
            stroke="white"
            strokeWidth="2"
            animate={{ scale: [0, 0, 1.3, 1, 1], opacity: [0, 0, 1, 1, 1] }}
            transition={{ duration: 4, times: [0, 0.5, 0.6, 0.68, 1], repeat: Infinity }}
            style={{ originX: "284px", originY: "14px" }}
          />
        </svg>
      </div>
    </div>
  );
}

/* ─── 6 · Video card with a pause / play control ────────────────────── */

function VideoCard({ index }: { index: number }) {
  const B = useSiteData().HOME.process.bento;
  const t = useTranslations("ui.ProcessBoard");
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const [playing, setPlaying] = useState(!reduce);
  // Only fetch and play while the card is near the viewport.
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v || typeof IntersectionObserver === "undefined") return setInView(true);
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: "200px 0px" });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (playing && inView) v.play().catch(() => setPlaying(false));
    else v.pause();
  }, [playing, inView]);

  return (
    <BentoCard
      index={index}
      eyebrow={B.video.eyebrow}
      title={B.video.title}
      action={
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? t("pauseVideo") : t("playVideo")}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-night text-white transition-colors hover:bg-brand-strong dark:hover:bg-brand-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          {playing ? <Pause className="h-4 w-4" fill="currentColor" /> : <Play className="h-4 w-4" fill="currentColor" />}
        </button>
      }
    >
      <video
        ref={ref}
        poster={B.video.poster}
        muted
        loop
        playsInline
        preload="none"
        className="absolute inset-0 h-full w-full object-cover"
        aria-hidden="true"
      >
        <source src={B.video.webm} type="video/webm" />
        <source src={B.video.src} type="video/mp4" />
      </video>
    </BentoCard>
  );
}

/* ─── Section ───────────────────────────────────────────────────────── */

export function ProcessBoard() {
  const { HOME, PROCESS_INTRO } = useSiteData();
  const B = HOME.process.bento;
  return (
    <section className="relative bg-paper py-20 md:py-28">
      <Container className="relative">
        <Reveal {...softReveal}>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <SectionLabel>{HOME.process.eyebrow}</SectionLabel>
              <h2 className="mt-5 type-h2 text-ink">
                {HOME.process.heading}
                <span className="block text-ink-muted">{HOME.process.headingMuted}</span>
              </h2>
            </div>
            <div className="flex flex-col items-start gap-3 lg:items-end">
              <Button asChild variant="pill" badge="start">
                <Link href={PROCESS_INTRO.cta.href}>
                  <ArrowBadge />
                  <span>{PROCESS_INTRO.cta.label}</span>
                </Link>
              </Button>
              <p className="flex items-center gap-2 type-label text-ink-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                {PROCESS_INTRO.capacity}
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 md:mt-16 md:grid-cols-2 md:[&>*:last-child]:col-span-2 lg:grid-cols-[1fr_1.53fr_1fr] lg:[&>*:last-child]:col-span-1">
          <BentoCard index={0} eyebrow={B.audit.eyebrow} title={B.audit.title}>
            <AuditGlobe />
          </BentoCard>
          <BentoCard index={1} eyebrow={B.stages.eyebrow} title={B.stages.title}>
            <StageAvatars />
          </BentoCard>
          <BentoCard index={2} eyebrow={B.toolkit.eyebrow} title={B.toolkit.title}>
            <ToolkitMarquee />
          </BentoCard>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 md:[&>*:first-child]:col-span-2 lg:grid-cols-[1.53fr_1fr_1fr] lg:[&>*:first-child]:col-span-1">
          <BentoCard index={3} eyebrow={B.signal.eyebrow} title={B.signal.title}>
            <SignalRing />
          </BentoCard>
          <BentoCard index={4} eyebrow={B.report.eyebrow} title={B.report.title}>
            <WeeklyReport />
          </BentoCard>
          <VideoCard index={5} />
        </div>
      </Container>
    </section>
  );
}
