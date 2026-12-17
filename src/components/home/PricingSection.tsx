import { Link } from "@/i18n/navigation";
import { BadgeCheck, CalendarDays, Check, TrendingUp } from "lucide-react";
import { GuaranteePills } from "@/components/home/GuaranteePills";
import { cn } from "@/lib/utils";
import { Container, SplitHeading } from "@/components/home/primitives";
import { Button } from "@/components/ui/button";
import { Reveal, softReveal } from "@/components/motion/MotionPrimitives";
import { useSiteData } from "@/i18n/site-data";

export function PricingSection({ headingLevel = "h2" }: { headingLevel?: "h2" | "h1" }) {
  const { PRICING } = useSiteData();
  return (
    <section id="pricing" className="bg-canvas pt-16 pb-20 md:pt-24 md:pb-28">
      <Container>
        <SplitHeading soft as={headingLevel} label={PRICING.eyebrow} lead={PRICING.heading} muted={PRICING.headingMuted} />

        <div className="mt-12 grid grid-cols-1 gap-4 md:mt-16 md:grid-cols-2">
          {PRICING.plans.map((p, i) => (
            <Reveal key={p.id} {...softReveal} delay={i * 0.15}>
              <article
                className={cn(
                  "relative flex h-full flex-col rounded-[28px] p-6 md:p-7 xl:p-10",
                  p.featured ? "bg-brand text-white" : "border border-line bg-paper text-ink"
                )}
              >
                {/* Header row: plan type chip + optional badge, same height in both cards. */}
                <div className="flex min-h-9 flex-wrap items-center justify-between gap-3">
                  <span
                    className={cn(
                      "inline-flex h-9 items-center gap-2 rounded-full ps-1.5 pe-3.5 type-label-medium",
                      p.featured ? "bg-white/15 text-white" : "bg-canvas text-ink"
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-6 w-6 items-center justify-center rounded-full",
                        p.featured ? "bg-paper text-brand-ink" : "bg-brand-tint text-brand-ink"
                      )}
                      aria-hidden="true"
                    >
                      {p.featured ? <TrendingUp className="h-3.5 w-3.5" /> : <CalendarDays className="h-3.5 w-3.5" />}
                    </span>
                    {p.kicker}
                  </span>
                  {"badge" in p && p.badge ? (
                    <span className="inline-flex h-9 items-center gap-1.5 rounded-full bg-paper px-3.5 type-label-medium text-brand-ink">
                      <BadgeCheck className="h-4 w-4" aria-hidden="true" />
                      {p.badge}
                    </span>
                  ) : null}
                </div>
                <h3
                  className={cn(
                    "mt-6 font-accent text-plan-name font-normal italic leading-(--line-height-stat)",
                    p.featured ? "text-white" : "text-ink"
                  )}
                >
                  {p.name}
                </h3>
                <p className="mt-5 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  <span className="whitespace-nowrap font-display text-figure-lg leading-none tracking-[-0.05em]">{p.price}</span>
                  <span className={cn("type-body", p.featured ? "text-white/80" : "text-ink-secondary")}>{p.unit}</span>
                </p>
                <p className={cn("mt-5 type-body text-body-lg!", p.featured ? "text-white/85" : "text-ink-secondary")}>{p.blurb}</p>
                <ul className={cn("mt-8 space-y-4 border-t pt-8", p.featured ? "border-white/25" : "border-line")}>
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3 type-body">
                      <span
                        className={cn(
                          "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                          p.featured ? "bg-paper text-brand" : "bg-brand-tint-soft text-brand-ink"
                        )}
                        aria-hidden="true"
                      >
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-10">
                  {p.featured ? (
                    <Button asChild variant="ink" className="h-auto min-h-12 w-full whitespace-normal py-3 text-center text-balance hover:border-night hover:bg-night/90">
                      <Link href="/contact">{p.cta}</Link>
                    </Button>
                  ) : (
                    <Button asChild className="h-auto min-h-12 w-full whitespace-normal py-3 text-center text-balance shadow-none">
                      <Link href="/contact">{p.cta}</Link>
                    </Button>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Guarantees: overlapping pill row, one highlighted at a time */}
        <Reveal {...softReveal} delay={0.2}>
          <GuaranteePills items={PRICING.guarantees} />
        </Reveal>
      </Container>
    </section>
  );
}
