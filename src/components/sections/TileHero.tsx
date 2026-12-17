"use client";

import Image from "next/image";
import Link from "next/link";
import { m, useReducedMotion } from "framer-motion";
import { Container, SectionLabel } from "@/components/home/primitives";
import { Reveal, softReveal } from "@/components/motion/MotionPrimitives";
import { Button, ArrowBadge } from "@/components/ui/button";
import { ArrowDownRight } from "lucide-react";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

export interface HeroTile {
  id: string;
  title: string;
  image: string;
  /** In-page anchor the tile jumps to. */
  href: string;
  /** Image padding/scale: source art differs in footprint, so balance it by eye. */
  fit: string;
}

/*
 * Opening section shared by /services and /approach: heading, one line of copy
 * and the primary button on the left; on the right a staggered trio of tall
 * tiles that jump further down the page (middle tile sits lower).
 */
export function TileHero({
  eyebrow,
  heading,
  headingMuted,
  copy,
  cta,
  tiles,
}: {
  eyebrow: string;
  heading: string;
  headingMuted: string;
  copy: string;
  cta: string;
  tiles: HeroTile[];
}) {
  const reduce = useReducedMotion();

  return (
    <section className="bg-white pt-28 pb-14 md:pt-32 md:pb-20">
      <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-12">
        <div>
          <Reveal {...softReveal}>
            <SectionLabel>{eyebrow}</SectionLabel>
          </Reveal>
          <h1 className="mt-5 type-h2 text-balance text-ink">
            <Reveal as="span" {...softReveal} className="block">
              {heading}
            </Reveal>
            <Reveal as="span" {...softReveal} className="block text-ink-muted">
              {headingMuted}
            </Reveal>
          </h1>
          <Reveal {...softReveal} delay={0.1}>
            <p className="mt-6 max-w-[460px] type-body text-body-lg! text-ink-secondary">{copy}</p>
            <Button asChild variant="pill" badge="start" className="mt-8">
              <Link href="/contact">
                <ArrowBadge />
                <span>{cta}</span>
              </Link>
            </Button>
          </Reveal>
        </div>

        <ul className="grid grid-cols-3 gap-3 md:gap-5">
          {tiles.map((t, i) => (
            <m.li
              key={t.id}
              initial={reduce ? false : { opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduce ? 0 : 0.8, delay: reduce ? 0 : 0.15 + i * 0.1, ease: EASE }}
              className={i === 1 ? "translate-y-8 md:translate-y-12" : undefined}
            >
              <Link
                href={t.href}
                className="group block rounded-[24px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-4"
              >
                <span className="relative block aspect-[3/4] overflow-hidden rounded-[24px] border border-line bg-[radial-gradient(circle_at_50%_45%,#fff_0%,var(--bg-canvas)_75%)] isolate shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-[translate,box-shadow,border-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:-translate-y-0.5 group-hover:border-brand/25 group-hover:shadow-[0_10px_24px_-14px_rgba(37,99,235,0.22)] motion-reduce:transition-none">
                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-brand opacity-0 shadow-sm transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 md:top-4 md:right-4"
                  >
                    <ArrowDownRight className="h-4 w-4" />
                  </span>
                  <Image
                    src={t.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 220px, 30vw"
                    className={cn(
                      /* will-change keeps the image on its own layer from the start, so the blend doesn't pop when hover begins */
                      "object-contain mix-blend-multiply transition-[scale] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:scale-[1.03] motion-reduce:transition-none",
                      t.fit,
                    )}
                  />
                </span>
                <span className="mt-4 block type-body-medium text-ink">{t.title}</span>
              </Link>
            </m.li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
