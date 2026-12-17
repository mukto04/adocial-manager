import { cn } from "@/lib/utils";

/* Small puffs straddling the seam, sized in % so they scale with width. */
const PUFFS = [
  { left: "-4%", width: "26%" },
  { left: "20%", width: "24%" },
  { left: "42%", width: "26%" },
  { left: "64%", width: "24%" },
  { left: "84%", width: "24%" },
] as const;

const FADE_FROM = { white: "from-white", canvas: "from-canvas" } as const;
const FADE_TO = { white: "to-white", canvas: "to-canvas" } as const;
const PUFF = { white: "bg-white", canvas: "bg-canvas" } as const;

type Tone = keyof typeof FADE_FROM;

/**
 * Blends only the joint between two sections: a narrow band centred on the
 * boundary (half over the previous section, half over this one) that fades
 * `from` → `to`, with a few soft puffs. Each section keeps its own colour.
 * Place as the first child of a `relative` section. Decorative only.
 */
export function CloudEdge({ from, to, className }: { from: Tone; to: Tone; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-x-0 top-0 h-14 overflow-x-clip -translate-y-1/2 md:h-16", className)}
    >
      <div className={cn("absolute inset-0 bg-gradient-to-b", FADE_FROM[from], FADE_TO[to])} />
      {PUFFS.map((p, i) => (
        <span
          key={i}
          className={cn("absolute top-[10%] h-[60%] rounded-full blur-xl", PUFF[from])}
          style={{ left: p.left, width: p.width }}
        />
      ))}
    </div>
  );
}
