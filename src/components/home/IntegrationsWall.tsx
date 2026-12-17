"use client";

import { motion, type Variants } from "framer-motion";
import { Container, SplitHeading } from "@/components/home/primitives";
import { BrandMark } from "@/components/home/BrandMark";
import { CloudEdge } from "@/components/home/CloudEdge";
import { Check } from "lucide-react";
import { HOME, PLATFORM_TRUST } from "@/data/siteData";

/* Hover motion measured from the reference: the label sits tilted -26deg,
 * ~28px low and slightly left at opacity 0, then springs upright with no
 * overshoot (~95% at 350ms). Leaving plays the same spring back. */
const SPRING = { type: "spring", bounce: 0, visualDuration: 0.38 } as const;

const tooltip: Variants = {
  rest: { opacity: 0, rotate: -26, y: 28, x: -14, transition: SPRING },
  hover: { opacity: 1, rotate: 0, y: 0, x: 0, transition: SPRING },
};

type Item = (typeof HOME.integrations.items)[number];

function Tile({ item }: { item: Item }) {
  return (
    <motion.li
      initial="rest"
      animate="rest"
      whileHover="hover"
      whileFocus="hover"
      tabIndex={0}
      aria-label={item.name}
      className="group relative size-16 sm:size-[90px] rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
    >
      {/* Label: anchored above the tile, arrow pointing down */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2"
      >
        <motion.span
          variants={tooltip}
          className="flex flex-col items-center"
          style={{ originX: 0.5, originY: 1 }}
        >
          <span className="whitespace-nowrap rounded-full bg-brand-strong px-4 py-1.5 type-caption font-medium text-white">
            {item.name}
          </span>
          <svg
            width="14"
            height="7"
            viewBox="0 0 14 7"
            className="-mt-px text-brand-strong"
            aria-hidden="true"
          >
            <path
              d="M0 0h14L8.2 6.1a1.6 1.6 0 0 1-2.4 0L0 0z"
              fill="currentColor"
            />
          </svg>
        </motion.span>
      </span>

      {/* Tile surface: lifts to white on hover while the mark takes its brand colour */}
      <span className="relative flex size-full items-center justify-center overflow-hidden rounded-xl border border-line bg-canvas transition-colors duration-[400ms] ease-out group-hover:border-line-strong group-hover:bg-white group-hover:shadow-[0_8px_24px_-12px_rgba(11,22,51,0.25)] group-focus-visible:bg-white">
        <span
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.1] [background-image:radial-gradient(var(--ink-muted)_0.75px,transparent_0.75px)] [background-size:6px_6px]"
        />
        <BrandMark
          id={item.id}
          className="relative size-6 text-ink transition-[color,transform] duration-[400ms] ease-out group-hover:scale-110 group-hover:text-(--brand-c) group-focus-visible:text-(--brand-c) sm:size-9"
        />
      </span>
    </motion.li>
  );
}

/** Staggered two-row wall of platform tiles; every other column sits lower. */
export function IntegrationsWall() {
  const { eyebrow, heading, headingMuted, items } = HOME.integrations;
  const columns: Item[][] = [];
  for (let i = 0; i < items.length; i += 2) columns.push(items.slice(i, i + 2));

  return (
    <section className="relative overflow-x-clip bg-white py-24 md:py-32">
      <CloudEdge from="canvas" to="white" />
      <Container>
        <div className="flex flex-col items-center text-center">
          <SplitHeading
            label={eyebrow}
            lead={heading}
            muted={headingMuted}
            align="center"
          />
        </div>

        <ul
          aria-label="Supported platforms"
          className="mx-auto mt-20 md:mt-24 flex max-w-[900px] flex-wrap justify-center gap-x-3 gap-y-10 sm:gap-x-[25px]"
        >
          {columns.map((col, c) => (
            <li
              key={c}
              className={c % 2 === 1 ? "pt-6 sm:pt-[34px]" : undefined}
            >
              <ul className="flex flex-col gap-3 sm:gap-[25px]">
                {col.map((item) => (
                  <Tile key={item.id} item={item} />
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <ul aria-label="How we work" className="mx-auto mt-16 flex max-w-[900px] flex-wrap justify-center gap-x-8 gap-y-3 md:mt-20">
          {PLATFORM_TRUST.map((t) => (
            <li key={t} className="flex items-center gap-2 type-label text-ink-secondary">
              <Check className="h-4 w-4 text-brand" strokeWidth={2.5} aria-hidden="true" />
              {t}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
