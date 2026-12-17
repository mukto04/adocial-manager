import { TileHero, type HeroTile } from "@/components/sections/TileHero";
import { STRATEGY } from "@/data/siteData";

/* One illustration per principle, same order as STRATEGY.features. */
const PRINCIPLE_ART = [
  { image: "/images/process/stage-strategy.webp", fit: "p-1 md:p-2" },
  { image: "/images/process/stage-audit-report.webp", fit: "p-2.5 md:p-5" },
  { image: "/images/process/stage-scale-growth.webp", fit: "p-4 md:p-7" },
];

const TILES: HeroTile[] = STRATEGY.features.map((f, i) => ({
  id: f.title,
  title: f.title,
  href: "#process",
  ...PRINCIPLE_ART[i],
}));

/** /approach opening; tiles jump to the process steps below. */
export function ApproachSection() {
  return (
    <TileHero
      eyebrow={STRATEGY.eyebrow}
      heading={STRATEGY.heading}
      headingMuted={STRATEGY.headingAccent}
      copy={STRATEGY.copy}
      cta="Book a free strategy call"
      tiles={TILES}
    />
  );
}
