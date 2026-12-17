"use client";

import { useRef } from "react";
import Link from "next/link";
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
import { AD_PLATFORMS, HERO, HOME } from "@/data/siteData";

const HERO_SUBTITLES = [HOME.intro.lede, ...HERO.trust] as const;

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

export function IntroHero() {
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
      aria-label="Introduction"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-canvas"
    >
      <GradientBackground />

      <m.div
        style={{ y: copyY, opacity: copyOpacity }}
        className="relative z-10 flex flex-col items-center px-5 pt-[124px] md:pt-[150px] text-center"
      >
        <p
          className="hero-in eyebrow-sheen relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-white/80 bg-white/60 py-1 pl-1 pr-4 type-label-medium text-ink shadow-[0_8px_24px_-14px_rgba(26,69,184,0.45)] backdrop-blur-md"
          style={{ animationDelay: "0s" }}
        >
          <span className="flex -space-x-1.5" aria-hidden="true">
            {["google", "meta"].map((id) => (
              <span
                key={id}
                className="flex h-7 w-7 items-center justify-center rounded-full bg-white ring-2 ring-white/90 shadow-sm [&_svg]:h-4 [&_svg]:w-4"
              >
                <PlatformIcon id={id} />
              </span>
            ))}
          </span>
          {HOME.intro.greeting}
        </p>
        <h1
          className="hero-in mt-4max-w-[360px] sm:max-w-[760px] 2xl:max-w-[980px] type-display text-ink"
          style={{ animationDelay: "0.05s" }}
        >
          {HERO.headingLead}
          <br />
          <RotatingWord words={HERO.rotatingWords} interval={2400} />
        </h1>
        {/* Subtitle types through the lede, then each trust line, looping.
            Fixed height so the buttons below never shift while it types. */}
        <div className="hero-in mt-5 flex min-h-[3.4em] max-w-[560px] items-start justify-center sm:min-h-[1.7em]" style={{ animationDelay: "0.1s" }}>
          <Typewriter phrases={HERO_SUBTITLES} className="type-body text-ink-secondary" />
        </div>
        <div
          className="hero-in mt-8 flex flex-col sm:flex-row items-center gap-3"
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

      {/* Card fan: own band at the bottom, clipped by the section edge (decorative). */}
      <div
        aria-hidden="true"
        className="relative mt-auto h-[240px] sm:h-[320px] lg:h-[380px] shrink-0 pt-10"
      >
        <div className="relative h-full">
          {AD_PLATFORMS.map((p, i) => (
            <FanCard key={p.id} index={i} spread={spread}>
              <div className="flex aspect-[4/5] flex-col items-center rounded-[24px] border border-white/80 bg-white/85 pt-7 sm:pt-10 lg:pt-12 shadow-[0_30px_60px_-34px_rgba(11,22,51,0.35)] backdrop-blur-sm">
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
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/85 to-transparent" />
          {CLOUD_PUFFS.map((c, i) => (
            <span
              key={i}
              className="absolute rounded-full bg-white blur-2xl"
              style={{ left: c.left, width: c.width, height: c.height, bottom: c.bottom, opacity: c.opacity }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
