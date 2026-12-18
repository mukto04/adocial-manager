import dynamic from "next/dynamic";
import { Link } from "@/i18n/navigation";
import { Button, ArrowBadge } from "@/components/ui/button";
import { useSiteData } from "@/i18n/site-data";
import { Reveal, softReveal } from "@/components/motion/MotionPrimitives";
import { SectionLabel } from "@/components/home/primitives";

// Same-size placeholder while the chunk loads: rendering nothing would drop the
// page height by a full viewport and jerk the scroll position.
const TearFooter = dynamic(() => import("@/components/layout/TearFooter").then((m) => m.TearFooter), {
  loading: () => <div className="tear-footer-ph" aria-hidden="true" />,
});

/*
 * Closing CTA band in ink navy (same as the dark cards), then the pushpin
 * tear footer overlapping it with rounded corners, one viewport tall.
 */

/** `cta={false}` drops the navy band when the page ends on its own CTA. */
export function SiteFooter({ cta = true }: { cta?: boolean }) {
  const { FOOTER } = useSiteData();
  return (
    <div className="relative w-full bg-canvas">
      {/* Closing CTA band */}
      {cta && (
      <div className="rounded-t-[28px] bg-night text-white">
        <div className="mx-auto flex max-w-[860px] flex-col items-center gap-8 px-5 pt-16 pb-28 text-center md:px-[30px] md:pt-24 md:pb-36">
          <Reveal {...softReveal}>
            <SectionLabel tone="dark">{FOOTER.ctaEyebrow}</SectionLabel>
            <h2 className="mt-5 type-h2 text-balance text-white">{FOOTER.ctaHeading}</h2>
          </Reveal>
          {/* Button follows the heading by 0.2s, as in the reference CTA. */}
          <Reveal {...softReveal} delay={0.2}>
            <Button asChild variant="pill" badge="start">
              <Link href="/contact">
                <ArrowBadge />
                <span>{FOOTER.ctaLabel}</span>
              </Link>
            </Button>
          </Reveal>
        </div>
      </div>
      )}

      {/* Footer panel: torn-poster footer, one viewport tall, overlapping the band. */}
      <div className={`${cta ? "-mt-12 " : ""}relative overflow-hidden rounded-t-[28px]`}>
        <TearFooter />
      </div>
    </div>
  );
}
