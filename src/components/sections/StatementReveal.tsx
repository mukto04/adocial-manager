"use client";

import { useRef } from "react";
import { m, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { accentMask, splitWords } from "@/lib/words";
import { Link } from "@/i18n/navigation";
import { useSiteData } from "@/i18n/site-data";
import { Button, ArrowBadge } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Words that pick up the brand colour once revealed (space-separated, from the
// "accentWords" message so each locale can mark its own words).


// Progress runs from the section entering (top at viewport bottom) to its end.
// With a 240vh track the text pins at ~0.42; words light up while pinned.
const REVEAL_START = 0.42;
const REVEAL_END = 0.84; // leaves a short hold on the full sentence before unpinning

function Word({
  word,
  index,
  total,
  progress,
  accent,
  spaced,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  accent: boolean;
  spaced: boolean;
}) {
  const span = (REVEAL_END - REVEAL_START) / total;
  const start = REVEAL_START + index * span;
  const opacity = useTransform(progress, [start, start + span * 2], [0.14, 1]);

  return (
    <m.span
      style={{ opacity }}
      className={cn(
        "inline-block motion-reduce:!opacity-100",
        spaced && "me-[0.24em]",
        accent && "text-brand-ink",
      )}
    >
      {word}
    </m.span>
  );
}

export function StatementReveal() {
  const { HERO } = useSiteData();
  const t = useTranslations("ui.StatementReveal");
  const ref = useRef<HTMLElement>(null);
  const locale = useLocale();
  const split = splitWords(HERO.copy, locale);
  const { words } = split;
  const accent = accentMask(split, HERO.copy, t("accentWords"));

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });
  // Function transform on purpose: framer-motion otherwise hands scroll-linked
  // opacity to a native ScrollTimeline, which mis-maps this sticky range (words
  // lit early, then reset to dim once pinned). JS-driven values stay correct.
  const progress = useTransform(scrollYProgress, (v) => v);
  // Text grows in while the section scrolls into view, then holds while words reveal.
  const scale = useTransform(progress, [0, REVEAL_START], [0.88, 1]);
  const y = useTransform(progress, [0, REVEAL_START], [56, 0]);
  // The button fades in with the text, before the words light up.
  const chromeOpacity = useTransform(progress, [0.16, REVEAL_START], [0, 1]);

  return (
    <section
      ref={ref}
      aria-label={t("label")}
      className="relative h-[155vh] bg-paper sm:h-[185vh] md:h-[220vh] motion-reduce:h-auto"
    >
      <div className="sticky top-0 flex h-[100svh] min-h-[520px] items-center overflow-hidden motion-reduce:static motion-reduce:h-auto motion-reduce:min-h-0 motion-reduce:py-20 md:motion-reduce:py-32">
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
                accent={accent[i]}
                spaced={split.joiner === " "}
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
