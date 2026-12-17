"use client";

import { useEffect, useMemo, useRef } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import dynamic from "next/dynamic";
import Image from "next/image";
import {
  m,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Button, ArrowIcon, ArrowBadge } from "@/components/ui/button";
import { RotatingWord } from "@/components/sections/RotatingWord";
import { PlatformIcon } from "@/components/sections/PlatformIcon";
import { VideoButton } from "@/components/home/VideoButton";
import { Typewriter } from "@/components/motion/Typewriter";
import { useSiteData } from "@/i18n/site-data";

/* Overlapping puffs along the hero's bottom edge, sized in % so they scale. */
const CLOUD_PUFFS = [
  { left: "-8%", width: "34%", height: "55%", bottom: "-18%", opacity: 1 },
  { left: "14%", width: "30%", height: "75%", bottom: "-30%", opacity: 0.95 },
  { left: "34%", width: "34%", height: "62%", bottom: "-22%", opacity: 1 },
  { left: "56%", width: "30%", height: "80%", bottom: "-34%", opacity: 0.95 },
  { left: "76%", width: "34%", height: "58%", bottom: "-20%", opacity: 1 },
  { left: "6%", width: "22%", height: "40%", bottom: "18%", opacity: 0.6 },
  { left: "44%", width: "20%", height: "36%", bottom: "24%", opacity: 0.5 },
  { left: "70%", width: "22%", height: "40%", bottom: "16%", opacity: 0.6 },
] as const;

// WebGL backdrop: client-only, loaded after the hero copy.
const GradientBackground = dynamic(
  () => import("@/components/ui/paper-design-shader-background").then((m) => m.GradientBackground),
  { ssr: false },
);

/*
 * Hero: headline on top, a fan of channel cards rising from the bottom edge.
 * Cards never cross the copy. On load they rise in; while the hero scrolls
 * away the fan opens wider and lifts slightly. Transform/opacity only.
 */

// Fan slot per card: x offset (card widths), rotation (deg), drop (px).
const FAN = [
  { x: -1.45, r: -10, y: 56 },
  { x: -0.5, r: -3.5, y: 12 },
  { x: 0.5, r: 3.5, y: 12 },
  { x: 1.45, r: 10, y: 56 },
];

function FanCard({
  index,
  spread,
  children,
}: {
  index: number;
  spread: MotionValue<number>;
  children: React.ReactNode;
}) {
  const f = FAN[index];
  const x = useTransform(spread, (s) => `${(f.x * (0.82 + s * 0.3) - 0.5) * 100}%`);
  const rotate = useTransform(spread, (s) => f.r * (0.8 + s * 0.6));
  const y = useTransform(spread, (s) => f.y * (1 + s * 0.4) - s * 40);

  return (
    <m.div
      style={{ x, y, rotate }}
      className="absolute left-1/2 top-0 w-[160px] sm:w-[236px] lg:w-[290px] origin-bottom will-change-transform"
    >
      {/* Load-in: rise from below, staggered outward from the centre */}
      <m.div
        initial={{ y: 220, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration: 0.7,
          delay: 0.12 + Math.abs(index - 1.5) * 0.06,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </m.div>
    </m.div>
  );
}

/**
 * Mobile & tablet (< lg) end-to-end infinite horizontal loop for the hero channel cards.
 * Supports touch swipe, mouse drag/wheel, and subtle reduced-motion-safe auto-drift.
 */
function MobileFanLoop({
  platforms,
  reduceMotion,
}: {
  platforms: readonly { id: string; name: string }[];
  reduceMotion: boolean;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const floatPosRef = useRef(0);
  const interactingRef = useRef(false);
  const resumeTimerRef = useRef<number | null>(null);
  const repeated = useMemo(() => [...platforms, ...platforms, ...platforms], [platforms]);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const initCenter = () => {
      const single = el.scrollWidth / 3;
      if (single <= 0) return;
      // Offset slightly past the start of set 2 so Meta/Instagram sit centered like desktop fan
      const step = single / platforms.length;
      const startPos = single + step * 0.65;
      el.scrollLeft = startPos;
      floatPosRef.current = startPos;
    };

    initCenter();
    const ro = new ResizeObserver(() => {
      if (!interactingRef.current && el.scrollLeft === 0) initCenter();
    });
    ro.observe(el);

    if (reduceMotion) return () => ro.disconnect();

    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(now - last, 48);
      last = now;
      if (!interactingRef.current && el.scrollWidth > el.clientWidth) {
        const single = el.scrollWidth / 3;
        floatPosRef.current += 0.45 * (dt / 16.67);
        if (floatPosRef.current >= single * 1.6) {
          floatPosRef.current -= single;
        }
        el.scrollLeft = floatPosRef.current;
      }
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    return () => {
      ro.disconnect();
      window.cancelAnimationFrame(rafId);
      if (resumeTimerRef.current !== null) window.clearTimeout(resumeTimerRef.current);
    };
  }, [platforms.length, reduceMotion]);

  const pauseTemporarily = (delayMs = 1400) => {
    interactingRef.current = true;
    if (resumeTimerRef.current !== null) window.clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = window.setTimeout(() => {
      const el = scrollerRef.current;
      if (el) floatPosRef.current = el.scrollLeft;
      interactingRef.current = false;
    }, delayMs);
  };

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const single = el.scrollWidth / 3;
    if (single <= 0) return;
    if (el.scrollLeft < single * 0.4) {
      el.scrollLeft += single;
    } else if (el.scrollLeft >= single * 1.6) {
      el.scrollLeft -= single;
    }
    if (interactingRef.current) {
      floatPosRef.current = el.scrollLeft;
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") {
      pauseTemporarily();
      return;
    }
    const el = scrollerRef.current;
    if (!el) return;
    interactingRef.current = true;
    const startX = e.clientX;
    const startScroll = el.scrollLeft;

    const onMove = (ev: PointerEvent) => {
      el.scrollLeft = startScroll - (ev.clientX - startX);
    };
    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      pauseTemporarily();
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  return (
    <div
      ref={scrollerRef}
      dir="ltr"
      onScroll={handleScroll}
      onPointerDown={handlePointerDown}
      onTouchStart={() => pauseTemporarily(1800)}
      onTouchEnd={() => pauseTemporarily(1200)}
      onWheel={() => pauseTemporarily(1400)}
      className="lg:hidden relative z-10 flex h-full w-full items-start gap-3.5 sm:gap-5 overflow-x-auto overflow-y-hidden px-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden cursor-grab active:cursor-grabbing select-none"
      style={{
        maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        WebkitMaskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
      }}
    >
      {repeated.map((p, idx) => (
        <div
          key={`${idx}-${p.id}`}
          className="w-[160px] sm:w-[224px] shrink-0"
        >
          <div className="flex aspect-[4/5] flex-col items-center rounded-[24px] border border-paper/80 bg-paper/85 pt-7 sm:pt-10 shadow-[0_30px_60px_-34px_rgba(11,22,51,0.35)] backdrop-blur-sm">
            <span className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center [&_svg]:h-full [&_svg]:w-full">
              {p.id === "meta" ? (
                <Image
                  src="/images/platforms/meta.webp"
                  alt=""
                  width={360}
                  height={359}
                  sizes="80px"
                  className="h-[86%] w-[86%] object-contain pointer-events-none"
                />
              ) : (
                <PlatformIcon id={p.id} />
              )}
            </span>
            <p className="mt-4 sm:mt-5 px-2 type-body-medium text-ink truncate max-w-full">{p.name}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function IntroHero() {
  const { AD_PLATFORMS, HERO, HOME } = useSiteData();
  const t = useTranslations("ui.IntroHero");
  const heroSubtitles = useMemo(() => [HOME.intro.lede, ...HERO.trust], [HOME, HERO]);
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  // 0 while the hero fills the screen -> 1 once it has scrolled fully away.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const frozen = useMotionValue(0);
  // Function transform keeps opacity JS-driven (see StatementReveal note).
  const live = useTransform(scrollYProgress, (v) => v);
  const spread = reduce ? frozen : live;

  const copyY = useTransform(spread, [0, 1], [0, -90]);
  const copyOpacity = useTransform(spread, [0, 0.6], [1, 0.2]);

  return (
    <section
      ref={ref}
      id="home"
      aria-label={t("introduction")}
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-canvas"
    >
      <GradientBackground />

      <m.div
        style={{ y: copyY, opacity: copyOpacity }}
        className="relative z-10 flex flex-col items-center px-5 pt-[124px] md:pt-[150px] text-center"
      >
        <p
          className="hero-in eyebrow-sheen relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-paper/80 bg-paper/60 py-1 ps-1 pe-4 type-label-medium text-ink shadow-[0_8px_24px_-14px_rgba(26,69,184,0.45)] backdrop-blur-md"
          style={{ animationDelay: "0s" }}
        >
          <span className="flex -space-x-1.5" aria-hidden="true">
            {["google", "meta"].map((id) => (
              <span
                key={id}
                className="flex h-7 w-7 items-center justify-center rounded-full bg-paper ring-2 ring-paper/90 shadow-sm [&_svg]:h-4 [&_svg]:w-4"
              >
                <PlatformIcon id={id} />
              </span>
            ))}
          </span>
          {HOME.intro.greeting}
        </p>
        <h1
          className="hero-in mt-4 max-w-[360px] sm:max-w-[760px] 2xl:max-w-[980px] type-display text-ink"
          style={{ animationDelay: "0.05s" }}
        >
          {HERO.headingLead}
          <br />
          <RotatingWord words={HERO.rotatingWords} interval={2400} />
        </h1>
        {/* Subtitle types through the lede, then each trust line, looping.
            Fixed height so the buttons below never shift while it types. */}
        <div className="hero-in mt-5 flex min-h-[3.4em] max-w-[560px] items-start justify-center sm:min-h-[1.7em]" style={{ animationDelay: "0.1s" }}>
          <Typewriter phrases={heroSubtitles} className="type-body text-ink-secondary" />
        </div>
        <div
          className="hero-in mt-8 flex max-w-full flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap"
          style={{ animationDelay: "0.15s" }}
        >
          <Button asChild variant="pill" badge="start">
            <Link href={HERO.primaryCta.href}>
              <ArrowBadge />
              <span>{HERO.primaryCta.label}</span>
            </Link>
          </Button>
          <Button asChild variant="pill-outline">
            <Link href={HERO.secondaryCta.href}>
              <span>{HERO.secondaryCta.label}</span>
              <ArrowIcon />
            </Link>
          </Button>
          <VideoButton src={HERO.video.src} label={HERO.video.label} />
        </div>
      </m.div>

      {/* Card fan: infinite scrollable loop on mobile/tablet, staggered spread fan on desktop (decorative). */}
      <div
        aria-hidden="true"
        className="relative mt-auto h-[240px] sm:h-[320px] lg:h-[380px] shrink-0 pt-10"
      >
        <MobileFanLoop platforms={AD_PLATFORMS} reduceMotion={Boolean(reduce)} />

        <div className="hidden lg:block relative h-full">
          {AD_PLATFORMS.map((p, i) => (
            <FanCard key={p.id} index={i} spread={spread}>
              <div className="flex aspect-[4/5] flex-col items-center rounded-[24px] border border-paper/80 bg-paper/85 pt-7 sm:pt-10 lg:pt-12 shadow-[0_30px_60px_-34px_rgba(11,22,51,0.35)] backdrop-blur-sm">
                <span className="flex h-16 w-16 sm:h-20 sm:w-20 lg:h-24 lg:w-24 items-center justify-center [&_svg]:h-full [&_svg]:w-full">
                  {p.id === "meta" ? (
                    <Image
                      src="/images/platforms/meta.webp"
                      alt=""
                      width={360}
                      height={359}
                      sizes="96px"
                      className="h-[86%] w-[86%] object-contain"
                    />
                  ) : (
                    <PlatformIcon id={p.id} />
                  )}
                </span>
                <p className="mt-4 sm:mt-5 type-body-medium text-ink truncate">{p.name}</p>
              </div>
            </FanCard>
          ))}
        </div>
        {/* Cloud bank: blurred white puffs over a fade, so the cards sink
            into the white section below with no hard edge. Decorative. */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-28 sm:h-36 lg:h-44">
          <div className="absolute inset-0 bg-gradient-to-t from-paper via-paper/85 to-transparent" />
          {CLOUD_PUFFS.map((c, i) => (
            <span
              key={i}
              className="absolute rounded-full bg-paper blur-2xl"
              style={{ left: c.left, width: c.width, height: c.height, bottom: c.bottom, opacity: c.opacity }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
