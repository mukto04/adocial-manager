"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import { useInView, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ShieldCheck, Unlock, UserCheck, Video, Zap } from "lucide-react";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";
// English data only for the pillar count (same in every locale); copy comes from useSiteData().
import { PROCESS_PILLARS as PILLARS_EN } from "@/data/siteData";
import { useSiteData } from "@/i18n/site-data";
import { cn } from "@/lib/utils";

const ICONS = {
  shield: ShieldCheck,
  video: Video,
  zap: Zap,
  user: UserCheck,
  unlock: Unlock,
} as const;
/* 3D art for the closed cards, by pillar icon; a pillar without art falls back to its icon. */
const ART: Partial<Record<keyof typeof ICONS, string>> = {
  shield: "/images/pillars/ownership-handshake.webp",
  video: "/images/pillars/weekly-video-call.webp",
  zap: "/images/pillars/creative-sprint-bolt.webp",
  user: "/images/pillars/dedicated-buyer-person.webp",
  unlock: "/images/pillars/no-lock-in-padlock.webp",
};
const TOTAL = PILLARS_EN.length;
const CENTER = Math.floor(TOTAL / 2);
const SLIDE_MS = 5000;
const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

/* Visual slot (0..TOTAL-1) of pillar i when pillar `active` is open: the open one always sits in CENTER. */
const slotOf = (i: number, active: number) => (((i - active + CENTER) % TOTAL) + TOTAL) % TOTAL;
/*
 * Left edge of a slot: closed slots are --u wide, the center slot 1.35 --u, 16px gaps.
 * --off centres the whole row on the container; it goes negative (the row bleeds
 * past the page edges) when --u hits its minimum width.
 */
const slotX = (s: number) => {
  const units = s + (s > CENTER ? 0.35 : 0);
  return `calc(var(--off) + var(--u) * ${units} + ${s * 16}px)`;
};

/*
 * The pillars, each shown once.
 *
 * Desktop (lg+): one row inside the page width. The open card is always in the
 * middle: wider, taller and white (big figure, copy, link, floating name tag);
 * the others are shorter tinted cards around it. Opening a card rotates the row
 * so that card slides to the center; a card that wraps from one end to the other
 * fades in at its new place instead of crossing the row. Click a tinted card to
 * open it. Auto-advances only while in view and not hovered or keyboard-focused;
 * never under reduced motion. Widths come from the row's container width: --u
 * is one closed card, the open one is 1.35 --u. Both faces are drawn at their
 * final width and cross-fade, so text never reflows while a card resizes.
 *
 * Below lg: a swipeable row of open (white) cards in their natural order.
 */
/** `header` (the section heading) shares a row with the desktop prev/next arrows. */
export function PillarCarousel({ header }: { header?: ReactNode }) {
  const { PROCESS_PILLARS } = useSiteData();
  const t = useTranslations("ui.PillarCarousel");
  /* gens[i] bumps when card i wraps around, remounting it so it fades in at its new slot. */
  const [{ active, gens }, setState] = useState({
    active: CENTER,
    gens: PROCESS_PILLARS.map(() => 0),
  });
  const setActive = (next: number | ((a: number) => number)) =>
    setState((s) => {
      const to = typeof next === "function" ? next(s.active) : next;
      if (to === s.active) return s;
      return {
        active: to,
        gens: s.gens.map((g, i) => (Math.abs(slotOf(i, to) - slotOf(i, s.active)) > CENTER ? g + 1 : g)),
      };
    });
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [desktop, setDesktop] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();
  const running = desktop && inView && !hovered && !focused && !reduce;

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1280px)");
    const update = () => setDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setActive((a) => (a + 1) % TOTAL), SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [running, active]);

  const step = (d: 1 | -1) => {
    if (desktop) {
      setActive((a) => (a + d + TOTAL) % TOTAL);
      return;
    }
    const dir = document.documentElement.dir === "rtl" ? -d : d;
    listRef.current?.scrollBy({ left: dir * 356, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <>
      <div className="flex items-end justify-between gap-6">
        {header}
        <div className="hidden shrink-0 gap-3 lg:flex">
          {(
            [
              [-1, ArrowLeft, t("previous")],
              [1, ArrowRight, t("next")],
            ] as const
          ).map(([d, ArrowIcon, label]) => (
            <button
              key={d}
              type="button"
              onClick={() => step(d)}
              aria-label={label}
              className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-line bg-paper text-brand-ink transition-[background-color,border-color,color] duration-300 hover:border-brand hover:bg-brand hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <ArrowIcon className="h-5 w-5 rtl:-scale-x-100" aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>

      <Reveal yOffset={24} duration={0.6} className="mt-8 md:mt-14 xl:mt-8">
        <div
          ref={ref}
          onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
          onPointerLeave={() => setHovered(false)}
          onFocusCapture={(e) => setFocused(e.target.matches(":focus-visible"))}
          onBlurCapture={() => setFocused(false)}
          className="@container"
        >
          <ul
            ref={listRef}
            aria-label={t("listLabel")}
            className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:-mx-[30px] md:scroll-px-[30px] md:px-[30px] xl:relative xl:mx-0 xl:block xl:h-[480px] xl:overflow-visible xl:px-0 xl:pb-0 xl:[--off:calc((100cqw_-_var(--u)*5.35_-_64px)/2)] xl:[--u:max(calc((100cqw_-_64px)/5.35),min(280px,calc((100vw_-_112px)/5.35)))]"
          >
            {PROCESS_PILLARS.map((p, i) => {
              const Icon = ICONS[p.icon];
              const art = ART[p.icon];
              const open = i === active;
              return (
                <li
                  key={`${p.title}-${gens[i]}`}
                  data-open={open || undefined}
                  style={{ "--x": slotX(slotOf(i, active)) } as CSSProperties}
                  className={cn(
                    "group relative min-h-[340px] w-[min(320px,85vw)] shrink-0 snap-start rounded-[24px] border border-line bg-paper md:w-[calc((100cqw-16px)/2)] lg:w-[340px] xl:min-h-0",
                    "xl:absolute xl:top-[55px] xl:left-0 xl:z-[2] xl:h-[370px] xl:w-(--u) xl:translate-x-(--x) xl:border-transparent xl:bg-brand-tint xl:transition-[translate,top,width,height,background-color,box-shadow] xl:duration-700",
                    "xl:data-open:z-10 xl:data-open:top-0 xl:data-open:h-[480px] xl:data-open:w-[calc(var(--u)*1.35)] xl:data-open:bg-paper xl:data-open:shadow-[0_24px_48px_-24px_rgba(11,22,51,0.28)]",
                    gens[i] > 0 && "xl:z-0 xl:animate-[pillar-wrap-in_600ms_cubic-bezier(0.22,1,0.36,1)] motion-reduce:animate-none",
                    EASE,
                  )}
                >
                  {/* Closed face (xl+ desktop fan only) */}
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    inert={!desktop || open}
                    aria-label={t("show", { title: p.title })}
                    className={cn(
                      "absolute top-0 start-0 hidden h-[370px] w-(--u) cursor-pointer flex-col items-start rounded-[24px] p-6 text-start text-brand-ink transition-[opacity,background-color] hover:bg-paper/50 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-brand-strong xl:flex",
                      open ? "pointer-events-none opacity-0 duration-150" : "opacity-100 delay-75 duration-300",
                    )}
                  >
                    <span className="w-full min-w-0 type-h4 hyphens-auto break-words">{p.title}</span>
                    {art ? (
                      <span className="my-3 flex min-h-0 w-full flex-1 items-center justify-center">
                        <span className="relative block aspect-square h-full max-h-[150px]">
                          <Image
                            src={art}
                            alt=""
                            width={150}
                            height={150}
                            className="h-full w-full object-contain object-center transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none"
                          />
                        </span>
                      </span>
                    ) : (
                      <span className="my-3 flex w-full flex-1 items-center justify-center">
                        <Icon className="h-20 w-20 opacity-80" strokeWidth={1.25} aria-hidden="true" />
                      </span>
                    )}
                    <span className="mt-auto block w-full border-t border-dashed border-brand-strong/15 pt-4">
                      <span className="block type-label text-brand-ink/70">{p.note}</span>
                      <span className="mt-1 block type-h4">{p.value}</span>
                    </span>
                  </button>

                  {/* Open face: full card below xl; on xl+ drawn at the open width and faded in */}
                  <div
                    inert={desktop && !open}
                    className={cn(
                      "relative flex h-full min-h-[340px] flex-col items-start rounded-[24px] p-5 text-brand-ink sm:p-6 xl:absolute xl:inset-0 xl:min-h-0 xl:right-auto xl:bottom-auto xl:h-[480px] xl:w-[calc(var(--u)*1.35)] xl:bg-linear-to-b xl:from-paper xl:from-55% xl:to-brand-tint-soft/70 xl:p-7 xl:transition-opacity",
                      open ? "xl:opacity-100 xl:delay-75 xl:duration-300" : "xl:pointer-events-none xl:opacity-0 xl:duration-150",
                    )}
                  >
                    <p className="flex items-start gap-3">
                      <span className="font-display text-numeral leading-none tracking-[-0.06em] text-brand">{p.figure}</span>
                      <span className="max-w-[170px] pt-3 type-body font-medium leading-snug! text-brand-ink/80">{p.unit}</span>
                    </p>

                    {/* Name tag with a cursor-style pointer on xl+ where it hangs off the card's right edge;
                    below xl (< 1280px) keep it a clean rounded pill without the corner horn. */}
                    <div className="relative mt-5 w-fit max-w-full xl:mt-5 xl:-me-[84px] xl:self-end xl:z-10 xl:drop-shadow-[0_12px_20px_rgba(37,99,235,0.28)]">
                      {/* Collaborator cursor (Figma-style): arrow sits just above the tag's tight corner. */}
                      <svg viewBox="0 0 20 22" className="absolute -top-[19px] -start-[17px] hidden h-[22px] w-[20px] text-brand drop-shadow-[0_2px_3px_rgba(0,0,0,0.25)] rtl:-scale-x-100 xl:block" aria-hidden="true">
                        <path d="M2.2 1.6 18 9.2c.9.43.8 1.75-.16 2.03l-6.3 1.86-2.9 6.02c-.43.9-1.75.78-2.02-.18L1.04 2.86C.83 2.1 1.5 1.26 2.2 1.6Z" fill="currentColor" stroke="white" strokeWidth="1.4" strokeLinejoin="round" />
                      </svg>
                      <h3 className="relative flex min-h-10 items-center rounded-full bg-brand px-4 py-1.5 type-label-medium text-white xl:h-11 xl:rounded-[14px] xl:rounded-ss-[4px] xl:px-5 xl:py-0 xl:whitespace-nowrap">
                        {p.title}
                      </h3>
                    </div>

                    <p className="mt-5 type-body text-ink-secondary xl:mt-6">{p.text}</p>
                    {/* Footer: same note + value pair as the closed cards, aligned side-by-side with the link */}
                    <div className="mt-auto flex w-full items-end justify-between gap-4 border-t border-dashed border-brand/20 pt-4 dark:border-line-strong xl:flex-wrap">
                      <p className="min-w-0 flex-1">
                        <span className="block type-label text-ink-secondary">{p.note}</span>
                        <span className="mt-1 block type-h4 text-brand-ink">{p.value}</span>
                      </p>
                      <Button
                        asChild
                        variant="secondary"
                        className="shrink-0 border-brand-tint-soft bg-brand-tint-soft text-brand-ink hover:border-brand-tint hover:bg-brand-tint"
                      >
                        <a href="#process">{t("learnMore")}</a>
                      </Button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </Reveal>
    </>
  );
}
