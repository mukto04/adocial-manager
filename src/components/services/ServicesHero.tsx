import { TileHero, type HeroTile } from "@/components/sections/TileHero";
import { useTranslations } from "next-intl";
import { useSiteData } from "@/i18n/site-data";

const IMAGE_FIT: Record<string, string> = {
  meta: "p-6 md:p-8 lg:p-9",
  google: "p-4 md:p-6 lg:p-7",
  tracking: "p-2 scale-[1.1] md:p-3",
};

/** /services opening; tiles jump to each service row below. */
export function ServicesHero() {
  const { HOME_SERVICES, SERVICES, SERVICES_PAGE } = useSiteData();
  const t = useTranslations("ui.ServicesHero");
  // Short tile names (the service title without "Management"), per service id.
  const TILES: HeroTile[] = SERVICES.map((s) => ({
    id: s.id,
    title: t(`tile.${s.id}`),
    image: HOME_SERVICES.images[s.id],
    href: `#${s.id}`,
    fit: IMAGE_FIT[s.id],
  }));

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
