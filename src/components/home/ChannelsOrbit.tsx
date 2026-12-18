"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  m,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  easeIn,
  easeInOut,
  easeOut,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useTranslations } from "next-intl";
import { Target, type LucideIcon } from "lucide-react";
import { PlatformIcon } from "@/components/sections/PlatformIcon";
import { useSiteData } from "@/i18n/site-data";
import { SectionLabel } from "@/components/home/primitives";

/*
 * Pinned intro for the channels section: a big centred title with icon tiles
 * on an ellipse around it. While pinned, the tiles fly out from the centre to
 * the ring, then the ring turns slowly. Transform/opacity only.
 */

type Item = { label: string; platform?: string; icon?: LucideIcon; image?: string };
type ItemDef = Omit<Item, "label"> & { key: string };

/* Labels come from ui.ChannelsOrbit.<key>. */
const ITEMS: ItemDef[] = [
  { key: "googleAds", platform: "google" },
  { key: "serverSideTracking", image: "/images/orbit/verified-badge.png" },
  { key: "metaAds", platform: "meta" },
  { key: "creativeTesting", image: "/images/orbit/gear-check.png" },
  { key: "youtubeAds", platform: "youtube" },
  { key: "audienceTargeting", icon: Target },
  { key: "instagramAds", platform: "instagram" },
  { key: "clearReporting", image: "/images/orbit/growth-chart.png" },
];

// Phases over the pinned track (0..1):
//   0.00–0.38  tiles fly out from behind the title to the ring (eased, no spin)
//   0.30–0.78  ring holds and turns gently
//   0.78–1.00  release: ring widens and fades, title lifts, then the pin ends
const OUT_END = 0.38;
const SPIN: [number, number] = [0.3, 0.78];
const RELEASE: [number, number] = [0.78, 1];
const SPIN_RAD = 0.5;

function OrbitItem({ item, index, progress }: { item: Item; index: number; progress: MotionValue<number> }) {
  const base = -Math.PI / 2 + (index / ITEMS.length) * Math.PI * 2;
  const delay = index * 0.015;
  // 0 → 1 as the tile travels from the centre to the ring; staggered slightly.
  const out = useTransform(progress, [delay, OUT_END + delay], [0, 1], { clamp: true, ease: easeOut });
  const spin = useTransform(progress, SPIN, [0, SPIN_RAD], { clamp: true, ease: easeInOut });
  const release = useTransform(progress, RELEASE, [0, 1], { clamp: true, ease: easeIn });

  const pos = (axis: "x" | "y") =>
    ([t, a, r]: number[]) => {
      const angle = base + a;
      const radius = t * (1 + r * 0.3);
      const v = axis === "x" ? Math.cos(angle) : Math.sin(angle);
      return `calc(var(--r${axis}) * ${(v * radius).toFixed(4)} - 50%)`;
    };
  const inputs = [out, spin, release] as MotionValue<number>[];
  const x = useTransform(inputs, pos("x"));
  const y = useTransform(inputs, pos("y"));
  const scale = useTransform([out, release] as MotionValue<number>[], ([t, r]: number[]) => (0.5 + t * 0.5) * (1 - r * 0.12));
  const opacity = useTransform([out, release] as MotionValue<number>[], ([t, r]: number[]) => Math.min(1, t * 3) * (1 - r));
  const Icon = item.icon;

  return (
    <m.div
      style={{ x, y, scale, opacity }}
      className="absolute left-1/2 top-1/2 flex w-[100px] md:w-[148px] flex-col items-center text-center will-change-transform"
    >
      <span className="flex h-16 w-16 md:h-[90px] md:w-[90px] items-center justify-center rounded-[18px] md:rounded-[24px] border border-line bg-paper shadow-[0_8px_20px_-14px_rgba(11,22,51,0.2)] [&_svg]:h-8 [&_svg]:w-8 md:[&_svg]:h-11 md:[&_svg]:w-11">
        {/* Every icon sits on the same inner well: white in dark mode so logos and art read alike. */}
        <span className="relative flex h-11 w-11 items-center justify-center rounded-[10px] md:h-16 md:w-16 md:rounded-[14px] dark:bg-white">
          {item.image ? (
            <Image src={item.image} alt="" width={64} height={64} className="h-full w-full object-contain mix-blend-multiply" />
          ) : item.platform === "meta" ? (
            <Image src="/images/platforms/meta.webp" alt="" width={56} height={56} className="h-8 w-8 md:h-12 md:w-12 object-contain" />
          ) : item.platform ? (
            <PlatformIcon id={item.platform} />
          ) : Icon ? (
            <Icon className="text-brand" strokeWidth={1.8} aria-hidden="true" />
          ) : null}
        </span>
      </span>
      <span className="mt-3 type-body-sm text-ink-secondary leading-tight">{item.label}</span>
    </m.div>
  );
}

export function ChannelsOrbit() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { HOME } = useSiteData();
  const t = useTranslations("ui.ChannelsOrbit");
  const items: Item[] = ITEMS.map(({ key, ...rest }) => ({ ...rest, label: t(key) }));
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // Spring-smoothed progress: JS-driven (see StatementReveal note) and free of scroll jitter.
  const live = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });
  const settled = useMotionValue(0.6);
  const progress = reduce ? settled : live;

  const titleScale = useTransform(progress, [0, OUT_END], [0.86, 1], { ease: easeOut });
  const titleOpacity = useTransform(progress, [0, 0.2, RELEASE[0], 1], [0.4, 1, 1, 0]);
  const titleY = useTransform(progress, RELEASE, [0, -50], { clamp: true, ease: easeIn });
  return (
    <div ref={ref} className="relative h-[280vh] motion-reduce:h-auto">
      <div
        className="sticky top-0 flex h-screen items-center justify-center overflow-hidden motion-reduce:static motion-reduce:h-[90vh]
          [--rx:min(40vw,540px)] [--ry:min(30vh,280px)] md:[--rx:min(36vw,540px)] md:[--ry:min(31vh,285px)] lg:[--ry:min(32vh,290px)]"
      >
        <m.h2
          style={{ scale: titleScale, opacity: titleOpacity, y: titleY }}
          className="relative z-10 px-5 text-center type-display text-ink"
        >
          <SectionLabel as="span" className="mx-auto mb-5 flex w-fit">{HOME.channels.eyebrow}</SectionLabel>
          {HOME.channels.heading}
          <br />
          <span className="text-ink-secondary">{HOME.channels.headingMuted}</span>
        </m.h2>

        <div aria-hidden="true" className="absolute inset-0">
          {items.map((item, i) => (
            <OrbitItem key={item.label} item={item} index={i} progress={progress} />
          ))}
        </div>
        {/* Screen readers get the list once */}
        <p className="sr-only">{items.map((i) => i.label).join(", ")}</p>
      </div>
    </div>
  );
}
