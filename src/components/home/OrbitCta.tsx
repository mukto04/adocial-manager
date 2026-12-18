import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { CalendarDays } from "lucide-react";
import { ArrowBadge, Button } from "@/components/ui/button";
import { Container } from "@/components/home/primitives";
import { CloudEdge } from "@/components/home/CloudEdge";
import { Reveal, softReveal } from "@/components/motion/MotionPrimitives";
import { useSiteData } from "@/i18n/site-data";
import { GradientBackground } from "@/components/ui/paper-design-shader-background";

/*
 * Closing CTA with a slow ring of image tiles (motion measured from the
 * reference): 12 rounded tiles, each 10% of the ring's width, sit on the rim
 * of a square ring that starts 40px inside the card and is wider than the card
 * is tall, so the lower half is clipped. The whole ring turns linearly at
 * ~4.4°/s (one turn per 82s); tiles keep their spoke angle, so they tilt as
 * they travel. Bottom edge softens through stacked backdrop blurs. The copy
 * fades up on view, 0.1s apart.
 */

const BLUR_BANDS = [
  { blur: "blur(1px)", mask: "linear-gradient(to bottom, transparent 0%, #000 25%, #000 50%, transparent 75%)" },
  { blur: "blur(3px)", mask: "linear-gradient(to bottom, transparent 25%, #000 50%, #000 75%, transparent 100%)" },
  { blur: "blur(6px)", mask: "linear-gradient(to bottom, transparent 50%, #000 75%, #000 100%)" },
  { blur: "blur(12px)", mask: "linear-gradient(to bottom, transparent 75%, #000 100%)" },
];

// Cursive scripts (Arabic, Persian…) join letters: splitting them into spans breaks the shaping.
const JOINING_SCRIPT = /[؀-ۿݐ-ݿࢠ-ࣿﭐ-﷿ﹰ-﻿]/;

/**
 * Label that rolls up to a second copy on hover, one letter after another
 * (one word after another for joining scripts, so letters stay connected).
 */
function RollingLabel({ text }: { text: string }) {
  const units = JOINING_SCRIPT.test(text) ? text.split(/(\s+)/).filter(Boolean) : Array.from(text);
  return (
    <span className="relative inline-flex overflow-hidden" aria-label={text}>
      {units.map((ch, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="relative inline-block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full motion-reduce:transition-none"
          style={{ transitionDelay: `${i * 18}ms` }}
        >
          {ch === " " ? " " : ch}
          <span className="absolute start-0 top-full">{ch === " " ? " " : ch}</span>
        </span>
      ))}
    </span>
  );
}

/** `afterWhite` blends in from a white section above (adds top space + seam). */
export function OrbitCta({ afterWhite = false }: { afterWhite?: boolean }) {
  const { ORBIT_CTA } = useSiteData();
  const { tiles } = ORBIT_CTA;
  const step = 360 / tiles.length;
  const mid = Math.floor(tiles.length / 2);
  const mobileRows = [tiles, [...tiles.slice(mid), ...tiles.slice(0, mid)]];

  return (
    <section
      aria-labelledby="orbit-cta-heading"
      className={`relative w-full bg-canvas pb-14 md:pb-28${afterWhite ? " pt-14 md:pt-28" : ""}`}
    >
      {afterWhite && <CloudEdge from="white" to="canvas" />}
      <Container>
        <div className="relative isolate flex flex-col items-center overflow-hidden rounded-[30px] bg-brand-tint-soft dark:bg-background px-5 pt-12 pb-8 text-center md:pt-[235px] md:pb-[110px] lg:pt-[280px] lg:pb-[120px] xl:pt-[310px] xl:pb-[130px]">
          {/* Dark: same ambient blue mesh as the hero, so the closing CTA bookends the page. */}
          <GradientBackground className="hidden dark:block" />
          {/* Desktop ring: centred, 16px from the top, clipped by the card. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-4 left-1/2 -z-10 hidden aspect-square w-[clamp(660px,calc(100%-48px),1200px)] -translate-x-1/2 md:block lg:w-[clamp(860px,calc(100%-64px),1200px)]"
          >
            <div className="relative h-full w-full animate-[orbit-spin_82s_linear_infinite] will-change-transform motion-reduce:animate-none">
              {tiles.map((src, i) => (
                <div
                  key={src + i}
                  className="absolute top-0 left-[45%] aspect-square w-[10%] overflow-hidden rounded-[25%] bg-white shadow-[0_18px_40px_-24px_rgba(11,22,51,0.45)]"
                  style={{ transformOrigin: "50% 500%", transform: `rotate(${i * step}deg)` }}
                >
                  <Image src={src} alt="" width={120} height={120} className="h-full w-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* Progressive blur over the clipped lower arc (desktop). */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 hidden h-56 md:block">
            {BLUR_BANDS.map((b) => (
              <div
                key={b.blur}
                className="absolute inset-0"
                style={{ backdropFilter: b.blur, WebkitBackdropFilter: b.blur, maskImage: b.mask, WebkitMaskImage: b.mask }}
              />
            ))}
          </div>

          <Reveal {...softReveal}>
            <h2
              id="orbit-cta-heading"
              className="type-display-poster text-balance text-ink"
            >
              {ORBIT_CTA.headingLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
          </Reveal>

          <Reveal {...softReveal} delay={0.1}>
            <p className="mx-auto mt-4 max-w-[440px] type-body-medium text-ink-secondary md:mt-5">{ORBIT_CTA.copy}</p>
          </Reveal>

          <Reveal {...softReveal} delay={0.2} className="mt-7 flex flex-col items-center gap-3 sm:flex-row md:mt-9">
            <Button asChild variant="ink" badge="start">
              <Link href={ORBIT_CTA.primary.href}>
                <ArrowBadge className="text-ink">
                  <CalendarDays className="h-4 w-4" />
                </ArrowBadge>
                <RollingLabel text={ORBIT_CTA.primary.label} />
              </Link>
            </Button>

            <Button asChild variant="ghost" badge="end">
              <Link href={ORBIT_CTA.secondary.href}>
                <RollingLabel text={ORBIT_CTA.secondary.label} />
                <ArrowBadge className="text-ink" />
              </Link>
            </Button>
          </Reveal>

          {/* Mobile 2-layer opposite infinite marquee below CTA copy */}
          <div
            aria-hidden="true"
            dir="ltr"
            className="marquee-hover mt-9 -mx-5 flex w-[calc(100%+2.5rem)] flex-col gap-3 overflow-hidden md:hidden"
            style={{
              maskImage: "linear-gradient(to right, transparent, #000 10%, #000 90%, transparent)",
              WebkitMaskImage: "linear-gradient(to right, transparent, #000 10%, #000 90%, transparent)",
            }}
          >
            {mobileRows.map((row, rowIdx) => (
              <div
                key={rowIdx}
                className={`marquee-track${rowIdx === 1 ? " marquee-reverse" : ""}`}
              >
                {[0, 1].map((copy) => (
                  <div key={copy} className="flex shrink-0 items-center gap-3 pe-3">
                    {row.map((src, i) => (
                      <div
                        key={`${rowIdx}-${copy}-${i}`}
                        className="relative h-[74px] w-[74px] shrink-0 overflow-hidden rounded-[22%] bg-white shadow-[0_14px_28px_-18px_rgba(11,22,51,0.45)] dark:ring-1 dark:ring-white/10"
                      >
                        <Image src={src} alt="" width={74} height={74} className="h-full w-full object-cover" />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
