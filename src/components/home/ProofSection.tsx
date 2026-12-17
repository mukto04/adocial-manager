import { Reveal } from "@/components/motion/MotionPrimitives";
import { Container } from "@/components/home/primitives";
import { ProofChip } from "@/components/home/ProofChip";
import { TapeMarquee } from "@/components/home/TapeMarquee";
import { HOME } from "@/data/siteData";

// Desktop orbit positions + tilt for the four chips (order matches HOME.proof.chips).
const CHIP_LAYOUT = [
  { className: "lg:left-0 lg:top-6", rotate: 8 },
  { className: "lg:right-0 lg:top-4", rotate: -8 },
  { className: "lg:left-6 lg:top-[52%]", rotate: -5 },
  { className: "lg:right-8 lg:top-[54%]", rotate: 6 },
];

/** Floating-card stage: one headline promise, four orbiting terms, a three-term strip, then crossed channel tapes. */
export function ProofSection() {
  const { proof } = HOME;

  return (
    <section className="relative overflow-hidden bg-white pt-24 md:pt-32 pb-6 md:pb-8">
      <Container className="relative">
        <div className="relative lg:min-h-[400px]">
          {/* Centre promise */}
          <Reveal yOffset={24} duration={0.8} className="relative z-10 mx-auto flex max-w-[560px] flex-col items-center text-center">
            <h2 className="inline-flex items-center gap-2 type-label-medium uppercase text-ink">
              <span className="h-2 w-2 rounded-[2px] bg-brand" aria-hidden="true" />
              {proof.heading} {proof.headingMuted}
            </h2>
            <p className="mt-5 font-display text-figure-xl font-medium leading-none tracking-[-0.05em] text-brand-strong">
              {proof.headline.value}
            </p>
            <p className="mt-5 max-w-[400px] text-body-lg leading-relaxed text-ink-secondary text-balance">{proof.headline.label}</p>
          </Reveal>

          {/* Orbiting chips: absolute on desktop, two-column grid below */}
          <ul className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 sm:gap-8 lg:mt-0 lg:block">
            {proof.chips.map((chip, i) => (
              <li key={chip.value} className={`flex justify-center lg:absolute ${CHIP_LAYOUT[i].className}`}>
                <ProofChip {...chip} rotate={CHIP_LAYOUT[i].rotate} delay={0.15 * i} />
              </li>
            ))}
          </ul>
        </div>

        {/* Three-term strip */}
        <Reveal yOffset={20} duration={0.8} className="mx-auto mt-14 max-w-[900px] lg:mt-0">
          <dl className="grid grid-cols-1 gap-8 rounded-[24px] bg-canvas px-8 py-9 sm:grid-cols-3 sm:gap-4">
            {proof.bar.map((b) => (
              <div key={b.value} className="flex flex-col-reverse items-center text-center">
                <dt className="mt-1.5 type-body text-ink-secondary">{b.label}</dt>
                <dd className="type-stat text-ink">{b.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>

      <div className="relative mt-10 md:mt-14">
        <TapeMarquee />
      </div>
    </section>
  );
}
