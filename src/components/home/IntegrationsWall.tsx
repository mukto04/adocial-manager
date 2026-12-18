import { Container, SplitHeading } from "@/components/home/primitives";
import { BrandMark } from "@/components/home/BrandMark";
import { CloudEdge } from "@/components/home/CloudEdge";
import { Check } from "lucide-react";
import { useTranslations } from "next-intl";
import type { HOME } from "@/data/siteData";
import { useSiteData } from "@/i18n/site-data";

type Item = (typeof HOME.integrations.items)[number];

function Tile({ item }: { item: Item }) {
  return (
    <li
      tabIndex={0}
      aria-label={item.name}
      className="group relative size-[68px] sm:size-[72px] md:size-[80px] lg:size-[86px] 2xl:size-[90px] rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
    >
      {/* Label: anchored above the tile, arrow pointing down; tilted -26deg low at rest, springs upright on hover/focus. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2"
      >
        <span className="flex origin-[50%_100%] flex-col items-center opacity-0 -rotate-[26deg] translate-y-7 -translate-x-3.5 transition-[opacity,transform] duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:rotate-0 group-hover:translate-y-0 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:rotate-0 group-focus-visible:translate-y-0 group-focus-visible:translate-x-0 motion-reduce:transition-none">
          <span className="whitespace-nowrap rounded-full bg-brand-strong px-4 py-1.5 type-caption font-medium text-white">
            {item.name}
          </span>
          <svg
            width="14"
            height="7"
            viewBox="0 0 14 7"
            className="-mt-px text-brand-ink"
            aria-hidden="true"
          >
            <path
              d="M0 0h14L8.2 6.1a1.6 1.6 0 0 1-2.4 0L0 0z"
              fill="currentColor"
            />
          </svg>
        </span>
      </span>

      {/* Tile surface: lifts to white on hover while the mark takes its brand colour */}
      <span className="relative flex size-full items-center justify-center overflow-hidden rounded-xl border border-line bg-canvas transition-colors duration-[400ms] ease-out group-hover:border-line-strong group-hover:bg-paper group-hover:shadow-[0_8px_24px_-12px_rgba(11,22,51,0.25)] group-focus-visible:bg-paper">
        <span
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.1] [background-image:radial-gradient(var(--ink-muted)_0.75px,transparent_0.75px)] [background-size:6px_6px]"
        />
        <BrandMark
          id={item.id}
          className="relative size-6 text-ink transition-[color,transform] duration-[400ms] ease-out group-hover:scale-110 group-hover:text-(--brand-c) group-focus-visible:text-(--brand-c) sm:size-7 md:size-8 2xl:size-9"
        />
      </span>
    </li>
  );
}

/** Staggered two-row wall of platform tiles; 4-3-4-3 balanced weave on mobile, single 7-column wave from sm to desktop. */
export function IntegrationsWall() {
  const { HOME, PLATFORM_TRUST } = useSiteData();
  const t = useTranslations("ui.IntegrationsWall");
  const { eyebrow, heading, headingMuted, items } = HOME.integrations;

  return (
    <section className="relative overflow-x-clip bg-paper py-24 md:py-32">
      <CloudEdge from="canvas" to="white" />
      <Container>
        <div className="flex flex-col items-center text-center">
          <SplitHeading
            label={eyebrow}
            lead={heading}
            muted={headingMuted}
            align="center"
          />
        </div>

        {/* Single 14-item list: 4-3-4-3 centered weave on mobile (<640px) and 7×2 staggered wave on sm+. */}
        <ul
          aria-label={t("supportedPlatforms")}
          className="mx-auto mt-14 flex max-w-[308px] flex-wrap justify-center gap-3 sm:mt-20 sm:grid sm:max-w-[900px] sm:grid-flow-col sm:grid-rows-2 sm:justify-center sm:gap-3 md:mt-24 md:gap-4 lg:gap-5 2xl:gap-[25px] max-sm:[&>li:nth-child(5)]:ms-6 max-sm:[&>li:nth-child(7)]:me-6 sm:[&>li:nth-child(4n+3)]:translate-y-6 sm:[&>li:nth-child(4n+4)]:translate-y-6 md:[&>li:nth-child(4n+3)]:translate-y-7 md:[&>li:nth-child(4n+4)]:translate-y-7 lg:[&>li:nth-child(4n+3)]:translate-y-8 lg:[&>li:nth-child(4n+4)]:translate-y-8 2xl:[&>li:nth-child(4n+3)]:translate-y-[34px] 2xl:[&>li:nth-child(4n+4)]:translate-y-[34px]"
        >
          {items.map((item) => (
            <Tile key={item.id} item={item} />
          ))}
        </ul>

        <ul
          aria-label={t("howWeWork")}
          className="mx-auto mt-16 flex w-fit max-w-full flex-col items-start gap-x-8 gap-y-3 sm:w-auto sm:max-w-[900px] sm:flex-row sm:flex-wrap sm:justify-center md:mt-20"
        >
          {PLATFORM_TRUST.map((t) => (
            <li key={t} className="flex items-start gap-2.5 type-body text-ink-secondary">
              <Check className="mt-[0.35em] h-4 w-4 shrink-0 text-brand" strokeWidth={2.5} aria-hidden="true" />
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
