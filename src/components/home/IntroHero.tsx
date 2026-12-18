"use client";

import { useEffect, useMemo, useRef } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import {
  m,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Button, ArrowIcon, ArrowBadge } from "@/components/ui/button";
import { RotatingWord } from "@/components/sections/RotatingWord";
import { PlatformIcon } from "@/components/sections/PlatformIcon";
import { VideoButton } from "@/components/home/VideoButton";
import { Typewriter } from "@/components/motion/Typewriter";
import { useSiteData } from "@/i18n/site-data";
// Static gradient renders with the HTML; the WebGL mesh loads on first interaction.
import { GradientBackground } from "@/components/ui/paper-design-shader-background";

/* Soft clouds along the hero's bottom edge over the gradient seam (3 light layers for low GPU raster cost). */
const CLOUD_PUFFS = [
  { left: "-6%", width: "38%", height: "64%", bottom: "-24%", opacity: 0.95 },
  { left: "31%", width: "38%", height: "68%", bottom: "-26%", opacity: 0.95 },
  { left: "68%", width: "38%", height: "64%", bottom: "-24%", opacity: 0.95 },
] as const;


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
      {/* Load-in: CSS GPU rise from already-visible state so Speed Index & hydration stay fast */}
      <div
        className="hero-in"
        style={{ animationDelay: `${(0.04 + Math.abs(index - 1.5) * 0.04).toFixed(2)}s` }}
      >
        {children}
      </div>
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
  const trackRef = useRef<HTMLDivElement>(null);
  const singleWidthRef = useRef(0);
  const resumeTimerRef = useRef<number | null>(null);
  // Four copies: room for the drift (one set) on top of the scroll wrap range (0.4–1.6 sets).
  const repeated = useMemo(() => [...platforms, ...platforms, ...platforms, ...platforms], [platforms]);

  /*
   * Auto-drift is a CSS transform animation on the inner track (compositor only),
   * so it costs no main-thread work per frame. Native scroll stays for swipe/drag;
   * the wrap-around logic only runs on real user scrolls.
   */
  useEffect(() => {
    const el = scrollerRef.current;
    const track = trackRef.current;
    if (!el || !track) return;
    // Skip work completely on lg+ desktop viewports where the mobile scroller is hidden.
    if (window.matchMedia("(min-width: 1024px)").matches) return;

    const measure = () => {
      const items = track.children;
      const first = items[0] as HTMLElement | undefined;
      const nextSet = items[platforms.length] as HTMLElement | undefined;
      if (!first || !nextSet) return;
      const single = nextSet.offsetLeft - first.offsetLeft;
      if (single <= 0) return;
      const changed = single !== singleWidthRef.current;
      singleWidthRef.current = single;
      track.style.setProperty("--hero-loop-shift", `${-single}px`);
      // ~27px/s, matching the previous drift speed.
      track.style.setProperty("--hero-loop-duration", `${(single / 27).toFixed(1)}s`);
      // Offset slightly past the start of set 2 so Meta/Instagram sit centered like desktop fan.
      if (changed) el.scrollLeft = single + (single / platforms.length) * 0.65;
    };

    // Measure after hydration settles to avoid forced reflow during boot.
    const timer = window.setTimeout(measure, 0);
    const ro = new ResizeObserver(measure);
    ro.observe(el);

    return () => {
      window.clearTimeout(timer);
      ro.disconnect();
      if (resumeTimerRef.current !== null) window.clearTimeout(resumeTimerRef.current);
    };
  }, [platforms.length]);

  const pauseTemporarily = (delayMs = 1400) => {
    const track = trackRef.current;
    if (!track) return;
    track.classList.add("hero-loop-paused");
    if (resumeTimerRef.current !== null) window.clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = window.setTimeout(() => {
      track.classList.remove("hero-loop-paused");
    }, delayMs);
  };

  const handleScroll = () => {
    const el = scrollerRef.current;
    const single = singleWidthRef.current;
    if (!el || single <= 0) return;
    if (el.scrollLeft < single * 0.4) {
      el.scrollLeft += single;
    } else if (el.scrollLeft >= single * 1.6) {
      el.scrollLeft -= single;
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") {
      pauseTemporarily();
      return;
    }
    const el = scrollerRef.current;
    if (!el) return;
    // Hold the drift for the whole drag; pauseTemporarily on release schedules the resume.
    pauseTemporarily(60_000);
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
      className="lg:hidden relative z-10 h-full w-full overflow-x-auto overflow-y-hidden px-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden cursor-grab active:cursor-grabbing select-none"
      style={{
        maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        WebkitMaskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
      }}
    >
      <div
        ref={trackRef}
        className={`flex h-full w-max items-start gap-3.5 sm:gap-5${reduceMotion ? "" : " hero-loop-track"}`}
      >
      {repeated.map((p, idx) => (
        <div
          key={`${idx}-${p.id}`}
          className="w-[160px] sm:w-[224px] shrink-0"
        >
          <div className="flex aspect-[4/5] flex-col items-center rounded-[24px] border border-paper/80 bg-paper/85 pt-7 sm:pt-10 shadow-[0_30px_60px_-34px_rgba(11,22,51,0.35)] backdrop-blur-sm dark:border-transparent dark:bg-transparent dark:bg-gradient-to-b dark:from-[#17171c] dark:to-surface dark:shadow-[0_30px_60px_-28px_rgba(0,0,0,0.85),0_0_48px_-16px_rgba(50,130,254,0.22)]">
            <span className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center [&_svg]:h-full [&_svg]:w-full">
              {p.id === "meta" ? (
                <Image
                  src="/images/platforms/meta.webp"
                  alt=""
                  width={80}
                  height={80}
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
    </div>
  );
}

export function IntroHero() {
  const { AD_PLATFORMS, HERO, HOME } = useSiteData();
  const t = useTranslations("ui.IntroHero");
  const heroSubtitles = useMemo(() => [HOME.intro.lede, ...HERO.trust], [HOME, HERO]);
  const reduce = useReducedMotion();
  // Window scroll normalized against cached viewport height: zero layout reads on mount.
  const spread = useMotionValue(0);
  useEffect(() => {
    if (reduce) {
      spread.set(0);
      return;
    }
    let heroH = Math.max(560, window.innerHeight || 900);
    const onResize = () => {
      heroH = Math.max(560, window.innerHeight || 900);
    };
    const onScroll = () => {
      spread.set(Math.min(1, Math.max(0, window.scrollY / heroH)));
    };
    if (window.scrollY > 0) onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [reduce, spread]);

  const copyY = useTransform(spread, [0, 1], [0, -90]);
  const copyOpacity = useTransform(spread, [0, 0.6], [1, 0.2]);

  return (
    <section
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
          className="hero-in eyebrow-sheen relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-paper/80 bg-paper/60 py-1 ps-1 pe-4 type-label-medium text-ink shadow-[0_8px_24px_-14px_rgba(26,69,184,0.45)] backdrop-blur-md dark:border-transparent dark:bg-[#17171c] dark:shadow-[0_8px_24px_-12px_rgba(50,130,254,0.35)]"
          style={{ animationDelay: "0s" }}
        >
          <span className="flex -space-x-1.5" aria-hidden="true">
            {["google", "meta"].map((id) => (
              <span
                key={id}
                className="flex h-7 w-7 items-center justify-center rounded-full bg-paper ring-2 ring-paper/90 shadow-sm dark:bg-surface dark:ring-[#17171c] [&_svg]:h-4 [&_svg]:w-4"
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
          <VideoButton
            src={HERO.video.src}
            webm={HERO.video.webm}
            poster={HERO.video.poster}
            label={HERO.video.label}
          />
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
              <div className="flex aspect-[4/5] flex-col items-center rounded-[24px] border border-paper/80 bg-paper/85 pt-7 sm:pt-10 lg:pt-12 shadow-[0_30px_60px_-34px_rgba(11,22,51,0.35)] backdrop-blur-sm dark:border-transparent dark:bg-transparent dark:bg-gradient-to-b dark:from-[#17171c] dark:to-surface dark:shadow-[0_30px_60px_-28px_rgba(0,0,0,0.85),0_0_48px_-16px_rgba(50,130,254,0.22)]">
                <span className="flex h-16 w-16 sm:h-20 sm:w-20 lg:h-24 lg:w-24 items-center justify-center [&_svg]:h-full [&_svg]:w-full">
                  {p.id === "meta" ? (
                    <Image
                      src="/images/platforms/meta.webp"
                      alt=""
                      width={96}
                      height={96}
                      priority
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
              className="absolute rounded-full bg-paper blur-xl"
              style={{ left: c.left, width: c.width, height: c.height, bottom: c.bottom, opacity: c.opacity }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
