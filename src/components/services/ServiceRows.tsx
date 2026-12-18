"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { m, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/home/primitives";
import { Button, ArrowBadge } from "@/components/ui/button";
import { useSiteData } from "@/i18n/site-data";
import { BarsVisual, GraphVisual, MergeVisual, MetricsVisual } from "./ServiceVisuals";

/*
 * Service detail rows (Growza-style): one card per service, copy and an
 * animated data visual swapping sides on every other row. Each card rises
 * 80px on a soft spring as it enters; the visual inside runs its own
 * entrance. Below lg each card stacks: visual first, then copy.
 */

type Row = { id: string; title: string; platform: string; description: string; points: string[]; stats?: { value: string; label: string }[] };

const VISUALS: Record<string, { node: React.ReactNode; align: string }> = {
  meta: { node: <MergeVisual />, align: "items-center justify-center" },
  google: { node: <BarsVisual />, align: "items-center justify-center pb-10" },
  tracking: { node: <GraphVisual />, align: "" },
  reporting: { node: <MetricsVisual />, align: "items-center justify-center pb-10" },
};

/* Card entrance: 80px rise, ~1.5s spring with ~1% overshoot (reference). */
const CARD_SPRING = { type: "spring", stiffness: 44, damping: 10.6, mass: 1 } as const;

export function ServiceRows() {
  const { SERVICE_SHOWCASE, SERVICES, SERVICES_PAGE } = useSiteData();
  const t = useTranslations("ui.ServiceRows");
  const reduce = useReducedMotion();

  const ROWS: Row[] = [
    ...SERVICES.map(({ id, title, platform, description, points, stats }) => ({ id, title, platform, description, points, stats })),
    (({ id, title, platform, description, tags }) => ({ id, title, platform, description, points: tags }))(SERVICE_SHOWCASE.reporting),
  ];

  return (
    <section aria-label={t("label")} className="bg-paper pb-20 md:pb-28">
      <Container className="flex flex-col gap-5">
        {ROWS.map((s, i) => {
          const visual = VISUALS[s.id];
          return (
            <m.article
              key={s.id}
              id={s.id}
              initial={reduce ? false : { opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -100px 0px" }}
              transition={CARD_SPRING}
              className="grid scroll-mt-28 grid-cols-1 items-center gap-8 rounded-[28px] border border-line bg-canvas p-3 md:p-4 lg:grid-cols-2 lg:items-stretch lg:gap-6"
            >
              <div
                className={cn(
                  "relative flex aspect-[4/3] overflow-hidden rounded-[22px] border border-line bg-paper bg-[radial-gradient(circle_at_50%_40%,var(--brand-tint-soft)_0%,transparent_65%)] md:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[380px]",
                  visual.align,
                  i % 2 === 1 && "lg:order-last",
                )}
              >
                {visual.node}
              </div>

              <div className="px-3 pb-5 md:px-8 lg:flex lg:flex-col lg:justify-center lg:px-6 lg:py-8 xl:px-8 xl:py-10">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-display text-figure-sm leading-none text-brand-ink">0{i + 1}</span>
                  {/* Same shiny pill as the landing hero eyebrow: glass, brand shadow, light sweep. */}
                  <span className="eyebrow-sheen relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-paper bg-gradient-to-b from-paper to-brand-tint-soft py-1.5 pr-4 pl-3 type-label-medium text-ink shadow-[0_8px_24px_-12px_rgba(26,69,184,0.5),inset_0_1px_0_rgba(255,255,255,1)] ring-1 ring-brand-tint dark:border-line-strong dark:shadow-[0_8px_24px_-12px_rgba(50,130,254,0.35),inset_0_1px_0_rgba(255,255,255,0.14)]">
                    <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                      <span className="absolute inset-0 rounded-full bg-brand opacity-40 blur-[3px]" />
                      <span className="relative h-2 w-2 rounded-full bg-brand" />
                    </span>
                    {s.platform}
                  </span>
                </div>
                <h2 className="mt-6 type-h3 text-ink">{s.title}</h2>
                <p className="mt-3 max-w-[480px] type-body text-ink-secondary">{s.description}</p>

                {s.stats && (
                  <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-4">
                    {s.stats.map((st) => (
                      <div key={st.label} className="flex flex-col-reverse">
                        <dt className="mt-1 type-label text-ink-muted">{st.label}</dt>
                        <dd className="type-h5 tabular-nums text-ink">{st.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}

                <ul className="mt-6 grid gap-3">
                  {s.points.map((point) => (
                    <li key={point} className="flex items-start gap-3 type-body-medium text-ink">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-tint text-brand-ink">
                        <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>

                <Button asChild variant="pill" badge="start" className="mt-8 w-fit">
                  <Link href="/contact">
                    <ArrowBadge />
                    <span>{SERVICES_PAGE.cta}</span>
                  </Link>
                </Button>
              </div>
            </m.article>
          );
        })}
      </Container>
    </section>
  );
}
