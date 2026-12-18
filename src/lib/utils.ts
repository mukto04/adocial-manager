import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * Font-size utility names generated from the typography tokens in
 * src/app/globals.css (`--text-*` in @theme). Keep in sync when adding a token,
 * otherwise tailwind-merge mistakes e.g. `text-plan-name` for a text colour and
 * drops it next to `text-ink`.
 */
export const FONT_SIZE_TOKENS = [
  "caption",
  "small",
  "label",
  "body-sm",
  "body",
  "body-lg",
  "quote",
  "lead",
  "micro",
  "card-title",
  "plan-name",
  "figure-xs",
  "figure-sm",
  "figure-md",
  "figure-lg",
  "figure-xl",
  "numeral",
  "marquee",
  "statement",
  "poster",
] as const;

const twMerge = extendTailwindMerge({
  extend: {
    theme: { text: [...FONT_SIZE_TOKENS] },
  },
});

/**
 * Wraps a leading figure ("+1,180%", "−64%", "<2", "$50k") in LRI…PDI marks so
 * it keeps its left-to-right order inside RTL text: without them the sign
 * drifts to the far end ("1,180%+") and "<" mirrors. No-op for LTR pages.
 */
export function isolateLeadingFigure(text: string) {
  return text.replace(/^([+\-−<>≈~]?[$€£]?\d[\d.,:]*[%kKmMxX]?\+?)/, "⁦$1⁩");
}

/**
 * Merges Tailwind CSS classes safely, resolving style conflicts.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
