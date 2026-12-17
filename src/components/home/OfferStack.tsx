"use client";

import { useEffect, useRef, useState } from "react";
import { Link } from "@/i18n/navigation";
import { m, useMotionValue, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { Container, SplitHeading } from "@/components/home/primitives";
import { Button, ArrowBadge } from "@/components/ui/button";
import { SOFT_REVEAL } from "@/components/motion/MotionPrimitives";
import type { ServiceItem } from "@/data/siteData";
import { useSiteData } from "@/i18n/site-data";

/*
 * Stacking cards: each card pins a little lower than the previous one, and
 * every card already pinned shrinks slightly as later cards slide over it.
 * Transform-only, driven by one scroll value for the whole stack.
 */

function StackCard({
  service,
  index,
  total,
  progress,
}: {
  service: ServiceItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const targetScale = 1 - (total - 1 - index) * 0.05;
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);
  const featured = index === 1;
  const reduce = useReducedMotion();

  return (
    <div
      className="mb-4 lg:mb-0 lg:sticky lg:h-[86svh] lg:min-h-[560px] flex items-start motion-reduce:static motion-reduce:h-auto motion-reduce:min-h-0 motion-reduce:mb-4"
      style={{ top: `calc(96px + ${index * 22}px)` }}
    >
      <m.article
        style={{ scale }}
        // Cards slide in from alternating sides (±150px) as they enter.
        initial={reduce ? false : { opacity: 0, x: index % 2 === 0 ? -150 : 150 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0, margin: SOFT_REVEAL.margin }}
        transition={{ duration: reduce ? 0 : 0.7, ease: SOFT_REVEAL.ease }}
        className={cn(
          "w-full origin-top rounded-[28px] border p-6 shadow-[0_12px_28px_-20px_rgba(11,22,51,0.18)] will-change-transform md:p-10 motion-reduce:!transform-none",
          featured
            ? "bg-brand-tint border-brand-tint text-ink"
            : "bg-paper border-line text-ink"
        )}
      >
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-8 lg:gap-12">
          <div className="flex flex-col">
            <div className="flex items-baseline justify-between gap-4">
              <span
                className={cn(
                  "font-display text-figure-lg leading-none tracking-[-0.06em]",
                  "text-brand-ink"
                )}
              >
                0{index + 1}
              </span>
              <span
                className={cn(
                  "type-label-medium",
                  "rounded-full bg-paper px-3 py-1 text-ink-secondary"
                )}
              >
                {service.platform}
              </span>
            </div>
            <h3 className={cn("mt-6 type-h2", "text-ink")}>
              {service.title}
            </h3>
            <p
              className={cn(
                "mt-4 max-w-[520px] type-body",
                "text-ink-secondary"
              )}
            >
              {service.description}
            </p>
            <Button asChild variant="pill" badge="start" className="mt-8">
              <Link href="/contact">
                <ArrowBadge />
                <span>{service.linkLabel}</span>
              </Link>
            </Button>
          </div>

          <div
            className={cn(
              "self-start rounded-[20px] p-6 md:p-8",
              featured ? "bg-paper" : "bg-canvas"
            )}
          >
            <ul className="space-y-3">
              {service.tags.map((t) => (
                <li
                  key={t}
                  className={cn(
                    "flex items-center gap-3 type-body-medium",
                    "text-ink"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-6 w-6 items-center justify-center rounded-full",
                      "bg-brand-strong text-white"
                    )}
                  >
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </m.article>
    </div>
  );
}

export function OfferStack({ headingLevel = "h2" }: { headingLevel?: "h2" | "h1" }) {
  const { HOME, SERVICES } = useSiteData();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // Cards only stack on desktop; below lg they sit in flow at full scale.
  const [isDesktop, setIsDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  const still = useMotionValue(0);
  const progress = isDesktop ? scrollYProgress : still;

  return (
    <section id="services" className="overflow-x-clip bg-paper pt-28 pb-10 md:pt-36">
      <Container>
        <div className="max-w-[760px]">
          <SplitHeading soft as={headingLevel} label={HOME.offer.eyebrow} lead={HOME.offer.heading} muted={HOME.offer.headingMuted} />
        </div>

        <div ref={ref} className="relative mt-12 md:mt-16">
          {SERVICES.map((s, i) => (
            <StackCard
              key={s.id}
              service={s}
              index={i}
              total={SERVICES.length}
              progress={progress}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
