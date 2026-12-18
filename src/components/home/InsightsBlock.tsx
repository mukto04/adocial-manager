import { Reveal, StaggerCard, StaggerGrid, softCard, softGrid, softReveal } from "@/components/motion/MotionPrimitives";
import { BookShelf } from "@/components/home/BookShelf";
import { CloudEdge } from "@/components/home/CloudEdge";
import { Container, SplitHeading } from "@/components/home/primitives";
import { useSiteData } from "@/i18n/site-data";

/** Two thinking cards, each topped by a shelf of book spines (label + steps) that drop in. */
export function InsightsBlock() {
  const { INSIGHTS, INSIGHTS_INTRO } = useSiteData();
  return (
    <section id="insights" className="relative bg-canvas py-14 md:py-28">
      <CloudEdge from="white" to="canvas" />
      <Container className="relative">
        {/* Same header as the other sections: stacked cleanly on mobile/tablet, split heading + companion on lg+. */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <SplitHeading soft label={INSIGHTS_INTRO.eyebrow} lead={INSIGHTS_INTRO.heading} muted={INSIGHTS_INTRO.headingAccent} />
          <Reveal {...softReveal} delay={0.1} className="max-w-[540px] lg:max-w-[400px]">
            <p className="type-body text-ink-secondary">{INSIGHTS_INTRO.copy}</p>
          </Reveal>
        </div>

        <StaggerGrid {...softGrid} className="mt-8 md:mt-16 grid grid-cols-1 md:grid-cols-2 gap-4">
          {INSIGHTS.map((item, i) => (
            <StaggerCard key={item.label} {...softCard}>
              <article className="flex h-full flex-col rounded-[24px] border border-line bg-paper p-3">
                <BookShelf label={item.label} steps={item.chips} delay={i * 0.25} backdrop={i === 0 ? "20% 16%" : "60% 88%"} />
                <div className="px-4 pt-6 pb-5 md:px-5 md:pt-7 md:pb-6">
                  <h3 className="type-h3-compact text-ink">{item.title}</h3>
                  <p className="mt-3 type-body text-ink-secondary">{item.text}</p>
                </div>
              </article>
            </StaggerCard>
          ))}
        </StaggerGrid>
      </Container>
    </section>
  );
}
