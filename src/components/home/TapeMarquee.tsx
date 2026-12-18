import { Asterisk } from "lucide-react";
import { useSiteData } from "@/i18n/site-data";
import { cn } from "@/lib/utils";

/*
 * Two crossed "tape" marquees: a dark band running left, a brand band
 * crossing over it running right. Decorative; list is read once via sr-only.
 */

function Tape({
  words,
  className,
  stars,
  textClass,
  reverse,
}: {
  words: readonly string[];
  className: string;
  stars: [string, string];
  textClass: string;
  reverse?: boolean;
}) {
  return (
    <div className={cn("absolute left-[-5vw] w-[110vw] overflow-hidden py-3 md:py-4", className)}>
      <ul className={cn("marquee-track marquee-fast", reverse && "marquee-reverse")} aria-hidden="true">
        {[0, 1, 2, 3].map((dup) =>
          words.map((w, i) => (
            <li
              key={`${dup}-${w}`}
              className={cn(
                "flex shrink-0 items-center gap-5 pe-5 md:gap-7 md:pe-7 font-display font-bold uppercase leading-none tracking-[-0.02em] text-marquee",
                textClass,
              )}
            >
              {w}
              <Asterisk
                className={cn("h-6 w-6 md:h-9 md:w-9 shrink-0", stars[i % 2])}
                strokeWidth={3}
              />
            </li>
          )),
        )}
      </ul>
    </div>
  );
}

export function TapeMarquee() {
  const { dark, brand } = useSiteData().HOME.tapes;

  return (
    // Tall enough that the tilted ends never reach the clip edge, even on very wide screens.
    <div className="marquee-hover relative h-[200px] sm:h-[260px] md:h-[340px] overflow-hidden">
      <p className="sr-only">{[...dark, ...brand].join(", ")}</p>
      <Tape
        words={dark}
        className="top-1/2 -translate-y-1/2 -mt-6 md:-mt-8 -rotate-[3deg] bg-night"
        textClass="text-white"
        stars={["text-brand", "text-night-tint"]}
      />
      <Tape
        words={brand}
        reverse
        className="top-1/2 -translate-y-1/2 mt-6 md:mt-8 rotate-[2.5deg] bg-brand shadow-[0_18px_40px_-18px_rgba(11,22,51,0.45)]"
        textClass="text-white"
        stars={["text-ink", "text-white"]}
      />
    </div>
  );
}
