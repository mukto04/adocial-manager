"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { AnimatePresence, m } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { ArrowBadge, Button } from "@/components/ui/button";
import { CloudEdge } from "@/components/home/CloudEdge";
import { Container, SplitHeading } from "@/components/home/primitives";
import { Reveal, softReveal } from "@/components/motion/MotionPrimitives";
import { Link } from "@/i18n/navigation";
import { useSiteData } from "@/i18n/site-data";

// 3D art per service tab (transparent cut-outs in /public/images/engage).
const ART: Record<string, string> = {
  meta: "/images/engage/meta.png",
  google: "/images/engage/google.png",
  tracking: "/images/engage/tracking.png",
};

/** Service cards (tabs) beside a white detail panel with price, scope and terms. */
export function EngageTabs() {
  const { CTA, HOME, SERVICES } = useSiteData();
  const t = useTranslations("ui.EngageTabs");
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const service = SERVICES[active];

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const delta = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const next = (i + delta + SERVICES.length) % SERVICES.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section className="relative bg-canvas py-20 md:py-28">
      <CloudEdge from="white" to="canvas" />
      <Container className="relative">
        <SplitHeading soft label={HOME.engage.eyebrow} lead={HOME.engage.heading} muted={HOME.engage.headingMuted} />

        <Reveal {...softReveal} delay={0.2} className="mt-12 md:mt-16">
          {/* Service cards stand on the page; the detail panel is its own dark card. */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,340px)_1fr] xl:grid-cols-[minmax(0,400px)_1fr]">

            <div role="tablist" aria-label={t("servicesLabel")} aria-orientation="vertical" className="flex flex-col gap-3">
              {SERVICES.map((s, i) => {
                const selected = i === active;
                return (
                  <button
                    key={s.id}
                    ref={(el) => {
                      tabs.current[i] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`engage-tab-${s.id}`}
                    aria-selected={selected}
                    aria-controls="engage-panel"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActive(i)}
                    onKeyDown={(e) => onKeyDown(e, i)}
                    className={cn(
                      "group relative flex flex-1 cursor-pointer items-center gap-4 rounded-[22px] border p-5 text-start transition-[background-color,border-color,color] duration-300",
                      selected
                        ? "border-brand-tint bg-paper text-ink shadow-[0_10px_28px_-20px_rgba(11,22,51,0.35)]"
                        : "border-line bg-paper text-ink hover:border-line-strong"
                    )}
                  >
                    <Image
                      src={ART[s.id]}
                      alt=""
                      width={56}
                      height={56}
                      className={cn(
                        "h-14 w-14 shrink-0 object-contain drop-shadow-[0_10px_14px_rgba(11,22,51,0.22)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                        selected ? "-rotate-6 scale-105" : "group-hover:-rotate-3"
                      )}
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block type-body-medium">{s.title}</span>
                      <span className="mt-0.5 block type-body-sm text-ink-secondary">
                        {s.platform}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors",
                        selected ? "border-brand bg-brand text-white" : "border-line-strong text-transparent"
                      )}
                    >
                      <Check className="h-3.5 w-3.5" />
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              id="engage-panel"
              role="tabpanel"
              aria-labelledby={`engage-tab-${service.id}`}
              className="relative isolate overflow-hidden rounded-[28px] border border-line bg-paper p-6 md:p-9"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-40 -right-32 -z-10 h-[380px] w-[380px] rounded-full bg-brand-tint-soft blur-[100px]"
              />
              <AnimatePresence mode="wait" initial={false}>
                <m.div
                  key={service.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="flex h-full flex-col"
                >
                  {/* Title + price */}
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="type-h3 text-ink">{service.title}</h3>
                      <p className="mt-1 type-body-sm text-ink-muted">{service.platform}</p>
                    </div>
                    <div className="sm:text-end">
                      <p className="type-label text-ink-muted">{HOME.engage.priceLead}</p>
                      <p className="type-h3 text-brand-ink">{HOME.engage.priceStrong}</p>
                    </div>
                  </div>

                  <p className="mt-5 max-w-[620px] type-body text-ink-secondary">{service.description}</p>

                  <div className="my-7 h-px bg-line" />

                  <p className="type-label-medium uppercase text-ink-muted">{HOME.engage.included}</p>
                  <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                    {[...service.tags, ...CTA.guarantees].map((t) => (
                      <li key={t} className="flex items-start gap-3 type-body text-ink">
                        <span className="mt-[3px] flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-tint-soft text-brand-ink">
                          <Check className="h-3 w-3" aria-hidden="true" />
                        </span>
                        {t}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-col gap-5 pt-8 sm:flex-row sm:items-center sm:justify-between">
                    <Button asChild variant="pill" badge="end">
                      <Link href="/contact">
                        {HOME.engage.cta}
                        <ArrowBadge />
                      </Link>
                    </Button>
                    <p className="max-w-[360px] type-label text-ink-muted">{HOME.engage.priceUnit.replace(/^\/ /, "")}</p>
                  </div>
                </m.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
