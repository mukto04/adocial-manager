"use client";

import { useId, useRef, type ReactNode } from "react";
import Image from "next/image";
import { m, useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/*
 * A blue panel with a pile of books lying flat (label on top, numbered steps
 * below), titles reading left to right. When the panel scrolls into view the
 * books drop in under gravity one at a time, bottom book first, each landing
 * on the pile with a couple of damped bounces and a small wobble.
 */

const G = 5200; // px/s², tuned so a ~340px drop takes ~0.36s
const RESTITUTION = 0.26;
const EASE_IN: [number, number, number, number] = [0.55, 0.085, 0.68, 0.53]; // falling: speeds up
const EASE_OUT: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94]; // rising: slows down
const START_Y = -420;
const STAGGER = 0.16;

/** Keyframes for a drop from `height` px with two damped bounces. */
function dropFrames(height: number) {
  const y = [-height, 0];
  const t = [0, Math.sqrt((2 * height) / G)];
  const ease = [EASE_IN];
  let v = G * t[1] * RESTITUTION;
  for (let b = 0; b < 2; b++) {
    const up = v / G;
    y.push(-(v * v) / (2 * G), 0);
    t.push(t[t.length - 1] + up, t[t.length - 1] + 2 * up);
    ease.push(EASE_OUT, EASE_IN);
    v *= RESTITUTION;
  }
  const total = t[t.length - 1];
  return { y, duration: total, times: t.map((x) => x / total), ease };
}

/* Per book, top of the pile first: width (% of panel), sideways offset (px) and resting tilt (deg). */
const PILE = [
  { width: 70, x: -10, tilt: -1.6 },
  { width: 80, x: 8, tilt: 0.8 },
  { width: 74, x: -4, tilt: -0.6 },
  { width: 84, x: 4, tilt: 0 },
];

function Book({
  as: Tag,
  slot,
  count,
  play,
  reduce,
  delay,
  className,
  children,
  id,
}: {
  as: typeof m.div | typeof m.li;
  slot: number; // position in the pile, 0 = top
  count: number;
  play: boolean;
  reduce: boolean;
  delay: number;
  className: string;
  children: ReactNode;
  id?: string;
}) {
  const pile = PILE[slot % PILE.length];
  const drop = dropFrames(340 - slot * 20);
  // Wobble on each impact, settling on the resting tilt.
  const s = pile.tilt >= 0 ? 1 : -1;
  const rotate = [pile.tilt + 5 * s, pile.tilt, pile.tilt - 1.4 * s, pile.tilt, pile.tilt + 0.4 * s, pile.tilt];
  const hidden = { y: START_Y, rotate: rotate[0] };
  return (
    <Tag
      id={id}
      initial={reduce ? false : hidden}
      animate={reduce ? { y: 0, rotate: pile.tilt } : play ? { y: drop.y, rotate } : hidden}
      transition={{
        duration: drop.duration,
        times: drop.times,
        ease: drop.ease,
        // Bottom book first.
        delay: delay + (count - 1 - slot) * STAGGER,
      }}
      // Never narrower than 15rem so labels fit on phones; never wider than the panel.
      style={{ width: `max(${pile.width}%, 15rem)`, translate: `${pile.x}px 0` }}
      className={cn(
        "flex min-h-[46px] max-w-full items-center justify-between gap-4 rounded-[3px] px-5 py-2 will-change-transform md:min-h-[50px]",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

export function BookShelf({
  label,
  steps,
  delay = 0,
  backdrop = "50% 50%",
  className,
}: {
  label: string;
  steps: string[];
  delay?: number;
  /** Which part of the tall stripe artwork shows behind the pile (CSS object-position). */
  backdrop?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const play = useInView(ref, { once: true, amount: 0.45 });
  const reduce = !!useReducedMotion();
  const labelId = useId();
  const count = steps.length + 1;
  const shared = { count, play, reduce, delay };

  return (
    <div ref={ref} className={cn("relative h-[280px] overflow-hidden rounded-[18px] bg-night md:h-[300px]", className)}>
      <Image
        src="/images/patterns/insights-stripes.webp"
        alt=""
        fill
        sizes="(min-width: 768px) 50vw, 100vw"
        className="object-cover"
        style={{ objectPosition: backdrop }}
      />
      {/* Darken the artwork, most of all at the floor where the pile sits. */}
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-night/35 via-night/50 to-night/75" />
      <div className="absolute inset-x-0 bottom-0 flex flex-col items-center px-6 pb-6">
        <Book as={m.div} slot={0} id={labelId} className="bg-paper text-ink shadow-[0_12px_24px_-10px_rgba(0,0,0,0.8)]" {...shared}>
          <span className="min-w-0 text-balance break-words leading-tight type-body-medium">{label}</span>
          <span aria-hidden="true" className="shrink-0 type-label-medium text-brand-ink">
            &amp;
          </span>
        </Book>
        <ol aria-labelledby={labelId} className="flex w-full flex-col items-center">
          {steps.map((step, i) => (
            <Book key={step} as={m.li} slot={i + 1} className="bg-night text-night-tint ring-1 ring-inset ring-white/15 shadow-[0_12px_24px_-10px_rgba(0,0,0,0.8)]" {...shared}>
              <span className="min-w-0 text-balance break-words leading-tight type-body-medium">{step}</span>
              <span className="shrink-0 type-label-medium text-night-tint/70">0{i + 1}</span>
            </Book>
          ))}
        </ol>
      </div>
    </div>
  );
}
