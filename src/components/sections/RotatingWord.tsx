"use client";

import { useEffect, useState } from "react";

interface Word {
  prefix: string;
  accent: string;
}

export function RotatingWord({ words, interval = 3200 }: { words: Word[]; interval?: number }) {
  const [index, setIndex] = useState(0);
  const [rotated, setRotated] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      setRotated(true);
      setIndex((i) => (i + 1) % words.length);
    }, interval);
    return () => clearInterval(id);
  }, [words.length, interval]);

  const word = words[index];

  return (
    <>
      {/* Screen readers get the first phrase only, not a changing live region */}
      <span className="sr-only">
        {words[0].prefix} {words[0].accent}
      </span>
      <span key={index} aria-hidden="true" className={rotated ? "animate-word-in" : undefined}>
        {word.prefix} <span className="text-accent-large">{word.accent}</span>
      </span>
    </>
  );
}
