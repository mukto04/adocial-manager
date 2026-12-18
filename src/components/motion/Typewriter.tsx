"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Types each phrase, holds it, deletes it, then moves to the next, looping.
 * Screen readers get every phrase once as plain text; the animated copy is
 * aria-hidden. With reduced motion the first phrase is shown static.
 */
export function Typewriter({
  phrases,
  className,
  typeMs = 38,
  deleteMs = 18,
  holdMs = 2400,
  gapMs = 350,
}: {
  phrases: readonly string[];
  className?: string;
  typeMs?: number;
  deleteMs?: number;
  holdMs?: number;
  gapMs?: number;
}) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(() => phrases[0]?.length ?? 0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const phrase = phrases[index];
    let delay: number;
    let step: () => void;

    if (!deleting && count < phrase.length) {
      delay = typeMs;
      step = () => setCount((c) => c + 1);
    } else if (!deleting) {
      delay = holdMs;
      step = () => setDeleting(true);
    } else if (count > 0) {
      delay = deleteMs;
      step = () => setCount((c) => c - 1);
    } else {
      delay = gapMs;
      step = () => {
        setDeleting(false);
        setIndex((i) => (i + 1) % phrases.length);
      };
    }

    const t = window.setTimeout(step, delay);
    return () => window.clearTimeout(t);
  }, [reduce, phrases, index, count, deleting, typeMs, deleteMs, holdMs, gapMs]);

  const shown = reduce ? phrases[0] : phrases[index].slice(0, count);

  return (
    <p className={className}>
      <span className="sr-only">{phrases.join(". ")}</span>
      <span aria-hidden="true">
        {shown}
        {!reduce && (
          <span className={cn("typewriter-caret ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[0.2em] bg-brand")} />
        )}
      </span>
    </p>
  );
}
