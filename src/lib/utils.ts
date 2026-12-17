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
 * Merges Tailwind CSS classes safely, resolving style conflicts.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
