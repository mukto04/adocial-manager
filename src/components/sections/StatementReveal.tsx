"use client";

import { useRef } from "react";
import { m, useScroll, useTransform, type MotionValue } from "framer-motion";
import Link from "next/link";
import { HERO } from "@/data/siteData";
import { Button, ArrowBadge } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Words that pick up the brand colour once revealed.
const ACCENT = new Set([
  "right",
  "people,",
  "qualified",
  "leads,",
  "clearer",
  "decisions",
]);


// Progress runs from the section entering (top at viewport bottom) to its end.
// With a 240vh track the text pins at ~0.42; words light up while pinned.
const REVEAL_START = 0.42;
const REVEAL_END = 0.84; // leaves a short hold on the full sentence before unpinning

function Word({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const span = (REVEAL_END - REVEAL_START) / total;
  const start = REVEAL_START + index * span;
  const opacity = useTransform(progress, [start, start + span * 2], [0.14, 1]);

  return (
    <m.span
      style={{ opacity }}
      className={cn(
        "inline-block mr-[0.24em] motion-reduce:!opacity-100",
        ACCENT.has(word) && "text-brand-strong",
      )}
    >
      {word}
    </m.span>
  );
}

export function StatementReveal() {
  const ref = useRef<HTMLElement>(null);
  const words = HERO.copy.split(" ");

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });
  // Function transform on purpose: framer-motion otherwise hands scroll-linked
  // opacity to a native ScrollTimeline, which mis-maps this sticky range (words
  // lit early, then reset to dim once pinned). JS-driven values stay correct.
  const progress = useTransform(scrollYProgress, (v) => v);
  // Text grows in while the section scrolls into view, then holds while words reveal.
  const scale = useTransform(progress, [0, REVEAL_START], [0.8, 1]);
  const y = useTransform(progress, [0, REVEAL_START], [120, 0]);
  // The button fades in with the text, before the words light up.
  const chromeOpacity = useTransform(progress, [0.2, REVEAL_START], [0, 1]);

  return (
    <section
      ref={ref}
      aria-label="What we do"
      className="relative h-[240vh] bg-white motion-reduce:h-auto"
    >
      <div className="sticky top-0 flex h-screen items-center overflow-hidden motion-reduce:static motion-reduce:h-auto motion-reduce:py-24 md:motion-reduce:py-32">
        <m.div
          style={{ scale, y }}
          className="mx-auto flex max-w-[1180px] flex-col items-center px-5 md:px-[30px] text-center origin-center will-change-transform motion-reduce:!transform-none"
        >
          <p className="type-h1 text-statement! leading-(--line-height-statement)! text-ink">
            {words.map((w, i) => (
              <Word
                key={i}
                word={w}
                index={i}
                total={words.length}
                progress={progress}
              />
            ))}
          </p>

          <m.div style={{ opacity: chromeOpacity }} className="mt-8 md:mt-10 motion-reduce:!opacity-100">
            <Button asChild variant="pill" badge="start">
              <Link href={HERO.primaryCta.href}>
                <ArrowBadge />
                <span>{HERO.primaryCta.label}</span>
              </Link>
            </Button>
          </m.div>
        </m.div>
      </div>
    </section>
  );
}
