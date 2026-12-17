import Image from "next/image";
import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { ArrowBadge, Button } from "@/components/ui/button";
import { Container } from "@/components/home/primitives";
import { CloudEdge } from "@/components/home/CloudEdge";
import { Reveal, softReveal } from "@/components/motion/MotionPrimitives";
import { ORBIT_CTA } from "@/data/siteData";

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

/** Label that rolls up to a second copy on hover, one letter after another. */
function RollingLabel({ text }: { text: string }) {
  return (
    <span className="relative inline-flex overflow-hidden" aria-label={text}>
      {Array.from(text).map((ch, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="relative inline-block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full motion-reduce:transition-none"
          style={{ transitionDelay: `${i * 18}ms` }}
        >
          {ch === " " ? " " : ch}
          <span className="absolute left-0 top-full">{ch === " " ? " " : ch}</span>
        </span>
      ))}
    </span>
  );
}

/** `afterWhite` blends in from a white section above (adds top space + seam). */
export function OrbitCta({ afterWhite = false }: { afterWhite?: boolean }) {
  const { tiles } = ORBIT_CTA;
  const step = 360 / tiles.length;

  return (
    <section
      aria-labelledby="orbit-cta-heading"
      className={`relative w-full bg-canvas pb-20 md:pb-28${afterWhite ? " pt-20 md:pt-28" : ""}`}
    >
      {afterWhite && <CloudEdge from="white" to="canvas" />}
      <Container>
        <div className="relative isolate flex flex-col items-center overflow-hidden rounded-[30px] bg-brand-tint-soft px-5 pt-56 pb-40 text-center md:pt-[310px] md:pb-[130px]">
          {/* Ring: centred, 16px from the top, clipped by the card. The copy sits
              low enough to stay inside the ring's clear middle (radius 0.4 × ring width). */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-4 left-1/2 -z-10 aspect-square w-[clamp(1000px,calc(100%-80px),1200px)] -translate-x-1/2"
          >
            <div className="relative h-full w-full animate-[orbit-spin_82s_linear_infinite] will-change-transform motion-reduce:animate-none">
              {tiles.map((src, i) => (
                <div
                  key={src + i}
                  className="absolute top-0 left-[45%] aspect-square w-[10%] overflow-hidden rounded-[25%] bg-white shadow-[0_18px_40px_-24px_rgba(11,22,51,0.45)]"
                  style={{ transformOrigin: "50% 500%", transform: `rotate(${i * step}deg)` }}
                >
                  <Image src={src} alt="" fill sizes="120px" className="object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* Progressive blur over the clipped lower arc. */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-56">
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
            <p className="mx-auto mt-5 max-w-[440px] type-body-medium text-ink-secondary">{ORBIT_CTA.copy}</p>
          </Reveal>

          <Reveal {...softReveal} delay={0.2} className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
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
        </div>
      </Container>
    </section>
  );
}
