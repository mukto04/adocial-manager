"use client";

import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useRef } from "react";
import { m, useInView, useReducedMotion, type Transition } from "framer-motion";
import { Container, SectionLabel } from "@/components/home/primitives";
import { Button, ArrowBadge } from "@/components/ui/button";
import { useLocale } from "next-intl";
import { useSiteData } from "@/i18n/site-data";
import { splitWords } from "@/lib/words";
import { SPRING_FAST, SPRING_POP } from "./ServiceVisuals";

/*
 * Closing call to action (Growza-style): kicker, a heading and copy that
 * resolve word by word out of a blur, the call button, and three service
 * tiles fanned up from the bottom edge over a soft brand glow.
 */

const WORD_STEP = 0.017;
const WORD_TWEEN = { duration: 1, ease: [0.22, 1, 0.36, 1] } as const;

/* Fan order, measured: centre first, then left, then right. */
const FAN = [
  { rotate: -8, delay: 0.38, className: "-mr-6 translate-y-10 md:-mr-10 md:translate-y-14" },
  { rotate: 0, delay: 0.17, className: "z-10" },
  { rotate: 8, delay: 0.6, className: "-ml-6 translate-y-10 md:-ml-10 md:translate-y-14" },
];

function BlurWords({ text, start, blur, show, reduce }: { text: string; start: number; blur: number; show: boolean; reduce: boolean }) {
  const { words, joiner } = splitWords(text, useLocale());
  return (
    <>
      {words.map((w, i) => (
        <span key={`${w}-${i}`}>
          <m.span
            className="inline-block"
            initial={{ opacity: 0, filter: `blur(${blur}px)` }}
            animate={show ? { opacity: 1, filter: "blur(0px)" } : undefined}
            transition={reduce ? { duration: 0 } : { ...WORD_TWEEN, delay: start + i * WORD_STEP }}
          >
            {w}
          </m.span>
          {i < words.length - 1 ? joiner : null}
        </span>
      ))}
    </>
  );
}

export function ServicesCta() {
  const { HOME_SERVICES, SERVICES, SERVICES_CTA } = useSiteData();
  const locale = useLocale();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -100px 0px" });
  const reduce = !!useReducedMotion();
  const show = inView || reduce;
  const d = (delay: number, base: Transition): Transition => (reduce ? { duration: 0 } : { ...base, delay });

  const lead = splitWords(SERVICES_CTA.headingLead, locale).words.length;
  const tiles = [SERVICES[0], SERVICES[1], SERVICES[2]];

  return (
    <section aria-labelledby="services-cta-title" className="bg-paper py-20 md:py-28">
      <Container>
        <div
          ref={ref}
          className="relative overflow-hidden rounded-[32px] border border-line bg-paper px-5 pt-16 text-center md:pt-20"
        >

          <div className="relative">
            <m.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={show ? { opacity: 1, scale: 1 } : undefined}
              transition={d(0.17, SPRING_POP)}
              className="flex justify-center"
            >
              <SectionLabel>{SERVICES_CTA.eyebrow}</SectionLabel>
            </m.div>

            <h2 id="services-cta-title" className="mx-auto mt-5 max-w-[640px] type-h1 text-balance text-ink">
              <BlurWords text={SERVICES_CTA.headingLead} start={0} blur={10} show={show} reduce={reduce} />{" "}
              <span className="font-[family-name:var(--font-accent-family)] font-normal text-brand italic">
                <BlurWords text={SERVICES_CTA.headingAccent} start={lead * WORD_STEP} blur={10} show={show} reduce={reduce} />
              </span>{" "}
              <BlurWords
                text={SERVICES_CTA.headingTail}
                start={(lead + 1) * WORD_STEP}
                blur={10}
                show={show}
                reduce={reduce}
              />
            </h2>

            <p className="mx-auto mt-5 max-w-[520px] type-body text-ink-secondary">
              <BlurWords text={SERVICES_CTA.copy} start={0} blur={5} show={show} reduce={reduce} />
            </p>

            <m.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={show ? { opacity: 1, scale: 1 } : undefined}
              transition={d(0.57, SPRING_POP)}
              className="mt-8 inline-flex"
            >
              <Button asChild variant="pill" badge="start">
                <Link href={SERVICES_CTA.cta.href}>
                  <ArrowBadge />
                  <span>{SERVICES_CTA.cta.label}</span>
                </Link>
              </Button>
            </m.div>

            <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
              {SERVICES_CTA.kicker.map((k, i) => (
                <m.li
                  key={k}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={show ? { opacity: 1, scale: 1 } : undefined}
                  transition={d(0.7 + i * 0.05, SPRING_POP)}
                  className="flex items-center gap-2 type-label-medium text-ink-muted"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
                  {k}
                </m.li>
              ))}
            </ul>

            <div className="mt-12 flex items-start justify-center md:mt-14" aria-hidden="true">
              {tiles.map((s, i) => (
                <div key={s.id} className={FAN[i].className}>
                  <m.div
                    initial={{ opacity: 0, y: 80, rotate: FAN[i].rotate }}
                    animate={show ? { opacity: 1, y: 0, rotate: FAN[i].rotate } : undefined}
                    transition={d(FAN[i].delay, SPRING_FAST)}
                    className="art-well relative -mb-10 h-[180px] w-[148px] overflow-hidden rounded-[16px] border border-line bg-canvas shadow-[0_24px_48px_-24px_rgba(11,22,51,0.35)] md:-mb-14 md:h-[302px] md:w-[250px]"
                  >
                    <Image
                      src={HOME_SERVICES.images[s.id]}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 250px, 148px"
                      className="object-contain p-6 mix-blend-multiply md:p-10"
                    />
                  </m.div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
