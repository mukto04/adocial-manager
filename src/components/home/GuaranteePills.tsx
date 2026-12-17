"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { BarChart3, CreditCard, KeyRound, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

/** Icons for the guarantees, in the same order as the data. */
const ICONS = [KeyRound, CreditCard, RefreshCw, BarChart3];
const STEP_MS = 2200;

/*
 * Overlapping pill row: each pill tucks over the right end of the one before
 * it. One pill is "active" (brand fill); it steps through the row while the
 * strip is on screen, and follows the pointer on hover.
 */
export function GuaranteePills({ items }: { items: readonly string[] }) {
  const ref = useRef<HTMLUListElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);

  useEffect(() => {
    if (reduce || !inView || hovered !== null) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % items.length), STEP_MS);
    return () => window.clearInterval(id);
  }, [reduce, inView, hovered, items.length]);

  const current = hovered ?? active;

  return (
    <ul
      ref={ref}
      className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 xl:flex xl:gap-0"
      onMouseLeave={() => setHovered(null)}
    >
      {items.map((g, i) => {
        const Icon = ICONS[i % ICONS.length];
        const on = i === current;
        const last = i === items.length - 1;
        return (
          <li
            key={g}
            onMouseEnter={() => setHovered(i)}
            style={{ zIndex: i + 1 }}
            className={cn(
              "relative flex min-h-[84px] flex-1 items-center xl:flex-auto gap-4 rounded-full border py-4 ps-4 pe-6 xl:ps-3",
              "transition-colors duration-300 motion-reduce:transition-none",
              // Overlap: every pill after the first slides under-start of the previous one's end.
              i > 0 && "xl:-ms-10 xl:ps-14",
              !last && "xl:pe-12",
              i > 0 && "xl:shadow-[-14px_0_24px_-16px_rgba(11,22,51,0.28)] rtl:xl:shadow-[14px_0_24px_-16px_rgba(11,22,51,0.28)]",
              on ? "border-brand bg-brand text-white" : "border-line bg-paper text-ink"
            )}
          >
            <span
              className={cn(
                "flex h-12 w-12 shrink-0 items-center justify-center rounded-full transition-colors duration-300 motion-reduce:transition-none",
                on ? "bg-paper text-brand-ink" : "bg-brand-tint-soft text-brand-ink"
              )}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="type-body-medium">{g}</span>
          </li>
        );
      })}
    </ul>
  );
}
