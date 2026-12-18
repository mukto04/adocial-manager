"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { BarChart3, CreditCard, KeyRound, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

/** Icons for the guarantees, in the same order as the data. */
const ICONS = [KeyRound, CreditCard, RefreshCw, BarChart3];
const STEP_MS = 2200;

/*
 * Guarantee strip: continuous horizontal marquee below xl (mobile & tablet),
 * overlapping stepping pill row from xl upward. One pill highlights in brand
 * blue and follows the pointer on hover.
 */
export function GuaranteePills({ items }: { items: readonly string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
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
    <div ref={ref} onMouseLeave={() => setHovered(null)}>
      {/* Mobile / tablet (< xl): continuous horizontal infinite marquee */}
      <div
        dir="ltr"
        className="marquee-hover relative mt-4 -mx-5 overflow-hidden md:-mx-[30px] xl:hidden"
        style={{
          maskImage: "linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)",
        }}
      >
        <div className="marquee-track marquee-fast">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy === 1 || undefined}
              className="flex shrink-0 items-center gap-3 pe-3"
            >
              {items.map((g, i) => {
                const Icon = ICONS[i % ICONS.length];
                const on = i === current;
                return (
                  <li
                    key={`${copy}-${g}`}
                    onMouseEnter={() => setHovered(i)}
                    className={cn(
                      "flex shrink-0 items-center gap-3 whitespace-nowrap rounded-full border py-2.5 ps-2.5 pe-5 transition-colors duration-300 motion-reduce:transition-none",
                      on ? "border-brand bg-brand text-white" : "border-line bg-paper text-ink"
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors duration-300 motion-reduce:transition-none",
                        on ? "bg-paper text-brand-ink" : "bg-brand-tint-soft text-brand-ink"
                      )}
                    >
                      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    <span className="type-body-medium">{g}</span>
                  </li>
                );
              })}
            </ul>
          ))}
        </div>
      </div>

      {/* Desktop (xl+): overlapping stepping pill row */}
      <ul className="mt-4 hidden xl:flex xl:gap-0">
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
                "relative flex min-h-[84px] flex-auto items-center gap-4 rounded-full border py-4 ps-3 pe-6",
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
    </div>
  );
}
