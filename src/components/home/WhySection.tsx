import Image from "next/image";
import { useTranslations } from "next-intl";
import { Check, X } from "lucide-react";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { PillarCarousel } from "@/components/approach/PillarCarousel";
import { CloudEdge } from "@/components/home/CloudEdge";
import { Container, SplitHeading } from "@/components/home/primitives";
import { useSiteData } from "@/i18n/site-data";

/*
 * Why us: the four pillars (one open card at a time), then a full-width navy comparison. Each comparison row pairs the typical
 * agency habit with what Adocial does instead, divided by hairlines.
 */
export function WhySection() {
  const { COMPARISON, HOME } = useSiteData();
  const t = useTranslations("ui.WhySection");
  return (
    <section className="relative overflow-x-clip bg-canvas py-14 md:py-28">
      <CloudEdge from="white" to="canvas" />
      <Container className="relative">
        <PillarCarousel
          header={<SplitHeading label={HOME.why.eyebrow} lead={HOME.why.heading} muted={HOME.why.headingMuted} />}
        />

        {/* Visible gap above matches the section's bottom padding (80 / 112px). Below lg the
            carousel adds 8px of scroll padding, so take that off; on lg the cards end ~28px
            above the carousel box, so add that back. */}
        <Reveal yOffset={24} duration={0.6} className="mt-12 md:mt-[104px] lg:mt-[140px]">
          <div className="overflow-hidden rounded-[24px] bg-night p-6 text-white md:p-10">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-12">
              <div className="flex flex-col">
                <h3 className="type-h3 text-white">{COMPARISON.heading}</h3>
                <p className="mt-3 max-w-[360px] type-body text-white/75">{COMPARISON.copy}</p>
                {/* Glass cubes: transparent cut-out, so it sits straight on the navy card. */}
                <Image
                  src="/images/patterns/comparison-cubes.webp"
                  alt=""
                  width={607}
                  height={611}
                  sizes="(min-width: 1024px) 280px, 180px"
                  className="mt-8 h-[180px] w-auto self-center lg:mt-auto lg:h-[260px] lg:pt-6"
                />
              </div>

              <div className="relative">
                {/* Adocial column panel: runs from the second column to the card's right, bottom (and on lg, top) edges */}
                <div
                  aria-hidden="true"
                  className="absolute -top-3 -right-6 -bottom-6 left-[calc(50%_-_12px)] hidden bg-brand sm:block md:-right-10 md:-bottom-10 lg:-top-10"
                />

                <div className="relative hidden grid-cols-2 gap-6 pb-3 sm:grid">
                  <p className="type-accent text-white/60">{t("typicalAgencies")}</p>
                  <p className="type-accent text-white">Adocial</p>
                </div>
                <ul className="relative divide-y divide-white/12 border-t border-white/12 sm:divide-white/15 sm:border-white/15">
                  {COMPARISON.other.map((other, i) => (
                    <li key={other} className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-2 sm:gap-6">
                      <span className="flex items-center gap-3 type-body text-white/70">
                        <X className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span className="sr-only">{t("typicalAgenciesSr")}</span>
                        {other}
                      </span>
                      <span className="flex items-center gap-3 type-body-medium text-white">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand sm:bg-paper sm:text-brand">
                          <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                        </span>
                        <span className="sr-only">Adocial:</span>
                        {COMPARISON.ours[i]}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
