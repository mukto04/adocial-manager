"use client";

import { useRef } from "react";
import { m, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useLocale } from "next-intl";
import { cn } from "@/lib/utils";
import { splitWords } from "@/lib/words";

/*
 * Scroll-driven type reveal: each word goes from dim to full as the block
 * travels up the viewport. No pinning; reduced motion shows the text as-is.
 */

function Word({
  word,
  index,
  total,
  progress,
  joiner,
}: {
  joiner: string;
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const span = 1 / total;
  const start = index * span;
  const opacity = useTransform(progress, [start, Math.min(1, start + span * 3)], [0.18, 1]);

  return (
    <m.span style={{ opacity }} className="motion-reduce:!opacity-100">
      {word}{joiner}
    </m.span>
  );
}

export function ScrollWords({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { words, joiner } = splitWords(text, useLocale());

  const { scrollYProgress } = useScroll({
    target: ref,
    // Starts when the text's top reaches 85% down the screen; done by the time its bottom hits 45%.
    offset: ["start 85%", "end 45%"],
  });
  // Function transform keeps opacity JS-driven (see StatementReveal note).
  const progress = useTransform(scrollYProgress, (v) => v);

  return (
    <p ref={ref} className={cn(className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <Word key={i} word={w} index={i} total={words.length} progress={progress} joiner={joiner} />
        ))}
      </span>
    </p>
  );
}
