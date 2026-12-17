"use client";

import { Children, useEffect, useRef, useState } from "react";
import { m, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { cn } from "@/lib/utils";

type Ease = [number, number, number, number];
const DEFAULT_EASE: Ease = [0.22, 1, 0.36, 1];

/**
 * Entrance motion measured from the adscent reference (lower home sections):
 * fade + 30px rise over 0.6s on a symmetric ease-in-out, fired once ~100px of
 * the element is on screen. Row siblings stagger by 0.1s.
 */
export const SOFT_REVEAL = {
  ease: [0.44, 0, 0.56, 1] as Ease,
  duration: 0.6,
  y: 30,
  stagger: 0.1,
  margin: "0px 0px -100px 0px",
} as const;

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  xOffset?: number;
  yOffset?: number;
  scaleFrom?: number;
  amount?: number;
  ease?: Ease;
  /** IntersectionObserver rootMargin; when set it replaces `amount`. */
  margin?: string;
  /** Element to render; use "span" inside headings/paragraphs. */
  as?: "div" | "span" | "li" | "p";
}

export function Reveal({
  children,
  className,
  delay = 0,
  duration = 0.6,
  xOffset = 0,
  yOffset = 30,
  scaleFrom = 1,
  amount = 0.12,
  ease = DEFAULT_EASE,
  margin,
  as = "div",
}: RevealProps) {
  const shouldReduce = useReducedMotion();
  const Comp = m[as];

  const initialState = shouldReduce
    ? false
    : {
        opacity: 0,
        ...(xOffset !== 0 ? { x: xOffset } : {}),
        ...(yOffset !== 0 ? { y: yOffset } : {}),
        ...(scaleFrom !== 1 ? { scale: scaleFrom } : {}),
      };

  return (
    <Comp
      initial={initialState}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
      }}
      viewport={margin ? { once: true, amount: 0, margin } : { once: true, amount }}
      data-reveal=""
      transition={{
        duration: shouldReduce ? 0 : duration,
        delay: shouldReduce ? 0 : delay,
        ease,
      }}
      className={className}
    >
      {children}
    </Comp>
  );
}

export function StaggerGrid({
  children,
  className,
  stagger = 0.08,
  delay = 0,
  margin,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
  margin?: string;
}) {
  const shouldReduce = useReducedMotion();
  return (
    <m.div
      initial={shouldReduce ? false : "hidden"}
      whileInView="visible"
      viewport={margin ? { once: true, amount: 0, margin } : { once: true, amount: 0.08 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: shouldReduce ? 0 : stagger,
            delayChildren: shouldReduce ? 0 : delay,
          },
        },
      }}
      className={className}
    >
      {children}
    </m.div>
  );
}

export function StaggerCard({
  children,
  className,
  yOffset = 30,
  scaleFrom = 1,
  duration = 0.55,
  ease = DEFAULT_EASE,
}: {
  children: React.ReactNode;
  className?: string;
  yOffset?: number;
  scaleFrom?: number;
  duration?: number;
  ease?: Ease;
}) {
  const shouldReduce = useReducedMotion();
  return (
    <m.div
      variants={{
        hidden: shouldReduce
          ? { opacity: 1 }
          : {
              opacity: 0,
              ...(yOffset !== 0 ? { y: yOffset } : {}),
              ...(scaleFrom !== 1 ? { scale: scaleFrom } : {}),
            },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: {
            duration: shouldReduce ? 0 : duration,
            ease,
          },
        },
      }}
      data-reveal=""
      className={cn(className)}
    >
      {children}
    </m.div>
  );
}

function ServicesStackSlot({
  children,
  index,
  total,
  progress,
  enabled,
}: {
  children: React.ReactNode;
  index: number;
  total: number;
  progress: MotionValue<number>;
  enabled: boolean;
}) {
  const isLast = index >= total - 1;
  const segments = Math.max(total - 1, 1);
  const start = Math.min(index / segments + 0.02, 0.92);
  const end = Math.min((index + 1) / segments, 0.99);

  const scale = useTransform(progress, [start, end], [1, 0]);
  const opacity = useTransform(progress, [start, end], [1, 0]);

  if (!enabled || isLast) {
    return (
      <div className={cn("relative", isLast && "z-40")}>
        {children}
      </div>
    );
  }

  return (
    <m.div
      style={{
        scale,
        opacity,
        zIndex: 10 + index,
      }}
      className="lg:sticky lg:top-[84px] origin-center will-change-transform"
    >
      {children}
    </m.div>
  );
}

export function ServicesScrollStack({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduce = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 84px", "end end"],
  });

  const items = Children.toArray(children);
  const enabled = isDesktop && !shouldReduce;

  return (
    <div ref={containerRef} className={className}>
      {items.map((child, idx) => (
        <ServicesStackSlot
          key={idx}
          index={idx}
          total={items.length}
          progress={scrollYProgress}
          enabled={enabled}
        >
          {child}
        </ServicesStackSlot>
      ))}
    </div>
  );
}

export function StatCounter({
  value,
  prefix = "",
}: {
  value: number;
  prefix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || hasAnimated.current) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setDisplay(value);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || hasAnimated.current) return;
        hasAnimated.current = true;
        observer.disconnect();

        const duration = 1200;
        const start = performance.now();
        const step = (now: number) => {
          const t = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          setDisplay(Math.round(eased * value));
          if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {display}
    </span>
  );
}

/** Prop presets for the SOFT_REVEAL motion: spread into Reveal / StaggerGrid / StaggerCard. */
export const softReveal = {
  xOffset: 0,
  yOffset: SOFT_REVEAL.y,
  duration: SOFT_REVEAL.duration,
  ease: SOFT_REVEAL.ease,
  margin: SOFT_REVEAL.margin,
} as const;
export const softGrid = { stagger: SOFT_REVEAL.stagger, margin: SOFT_REVEAL.margin } as const;
export const softCard = { yOffset: SOFT_REVEAL.y, duration: SOFT_REVEAL.duration, ease: SOFT_REVEAL.ease } as const;
