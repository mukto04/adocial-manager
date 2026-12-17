import { useTranslations } from "next-intl";
import { TileHero, type HeroTile } from "@/components/sections/TileHero";
import { useSiteData } from "@/i18n/site-data";

/* One transparent 3D illustration per principle, same order as STRATEGY.features. */
const PRINCIPLE_ART = [
  { image: "/images/process/stage-strategy-idea.webp", fit: "p-2 md:p-4", cutout: true },
  { image: "/images/process/stage-audit-report.webp", fit: "p-2.5 md:p-5", cutout: true },
  { image: "/images/process/stage-scale-growth.webp", fit: "p-3 md:p-6", cutout: true },
];

/** /approach opening; tiles jump to the process steps below. */
export function ApproachSection() {
  const { STRATEGY } = useSiteData();
  const t = useTranslations("ui.ApproachSection");
  const tiles: HeroTile[] = STRATEGY.features.map((f, i) => ({
    id: f.title,
    title: f.title,
    href: "#process",
    ...PRINCIPLE_ART[i],
  }));

  return (
    <TileHero
      eyebrow={STRATEGY.eyebrow}
      heading={STRATEGY.heading}
      headingMuted={STRATEGY.headingAccent}
      copy={STRATEGY.copy}
      cta={t("cta")}
      tiles={tiles}
    />
  );
}
