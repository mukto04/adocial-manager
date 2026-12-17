import { TileHero, type HeroTile } from "@/components/sections/TileHero";
import { HOME_SERVICES, SERVICES, SERVICES_PAGE } from "@/data/siteData";

const IMAGE_FIT: Record<string, string> = {
  meta: "p-7 md:p-11",
  google: "p-5 md:p-8",
  tracking: "p-2 scale-[1.15] md:p-3",
};

const TILES: HeroTile[] = SERVICES.map((s) => ({
  id: s.id,
  title: s.title.replace(" Management", ""),
  image: HOME_SERVICES.images[s.id],
  href: `#${s.id}`,
  fit: IMAGE_FIT[s.id],
}));

/** /services opening; tiles jump to each service row below. */
export function ServicesHero() {
  return (
    <TileHero
      eyebrow={SERVICES_PAGE.eyebrow}
      heading={SERVICES_PAGE.heading}
      headingMuted={SERVICES_PAGE.headingMuted}
      copy={SERVICES_PAGE.copy}
      cta={SERVICES_PAGE.cta}
      tiles={TILES}
    />
  );
}
