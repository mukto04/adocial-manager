"use client";

import { useEffect, useRef, useState } from "react";
import { m, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { ArrowUpRight, ImageIcon } from "lucide-react";
import { cn, isolateLeadingFigure } from "@/lib/utils";
import { ArrowBadge, Button } from "@/components/ui/button";
import { CloudEdge } from "@/components/home/CloudEdge";
import { Container, SplitHeading } from "@/components/home/primitives";
import { Reveal, softReveal } from "@/components/motion/MotionPrimitives";
import type { CaseStudy } from "@/data/siteData";
import { Link } from "@/i18n/navigation";
import { useSiteData } from "@/i18n/site-data";

/** "+1,180% revenue" → ["+1,180%", "revenue"] */
function splitLift(lift: string) {
  const i = lift.indexOf(" ");
  return i === -1 ? [lift, ""] : [lift.slice(0, i), lift.slice(i + 1)];
}

/*
 * Home case card: copy on one side, a visual panel on the other (sides swap
 * per card). Each card pops up as it scrolls in: it grows from 86% to full
 * size while rising and fading in, tied to scroll position and smoothed by a
 * spring. The visual slot shows `image` when a case has one, else a
 * placeholder frame.
 */
function ScrollPopActive({
  children,
  className,
}: {
  children: React.ReactNode;
  className: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.4"] });
  const p = useSpring(scrollYProgress, { stiffness: 180, damping: 28, mass: 0.6 });
  const scale = useTransform(p, [0, 1], [0.88, 1]);
  const y = useTransform(p, [0, 1], [100, 0]);
  return (
    <m.article ref={ref} style={{ scale, y }} className={className}>
      {children}
    </m.article>
  );
}

function PopCard({ c, index, total }: { c: CaseStudy; index: number; total: number }) {
  const ref = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false);
  const reduce = useReducedMotion();
  const { HOME_RESULTS } = useSiteData();
  const t = useTranslations("ui.CaseStudies");
  const [liftValue, liftLabel] = splitLift(c.lift);
  const num = String(index + 1).padStart(2, "0");

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "800px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduce]);

  const cardClass =
    "grid origin-center grid-cols-1 gap-3 rounded-[28px] border border-line bg-paper p-3 shadow-[0_24px_48px_-36px_rgba(11,22,51,0.35)] will-change-transform md:p-4 lg:grid-cols-2 lg:gap-4";

  const content = (
    <>
      {/* Copy */}
      <div className={cn("flex flex-col justify-center px-4 py-8 md:px-8 lg:py-12", index % 2 === 1 && "lg:order-last")}>
        <p className="flex items-center gap-2 type-body-sm text-ink-secondary">
          <span className="h-2 w-2 rounded-[2px] bg-brand" aria-hidden="true" />
          {/* FSI…PDI isolate the Latin client name so "Co." keeps its period in RTL. */}
          {t("caseLabel", { num, client: `⁨${c.client}⁩` })}
        </p>
        <h3 className="mt-4 max-w-[22ch] type-h3 text-ink">{c.title}</h3>

        <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {c.metrics.map((mt) => (
            <div key={mt.label} className="flex min-w-0 flex-col-reverse justify-center rounded-2xl bg-canvas px-4 py-4 max-sm:odd:last:col-span-2 sm:min-h-[112px] sm:justify-end sm:py-5">
              <dt className="mt-1 type-body-sm text-ink-muted hyphens-auto break-words">{mt.label}</dt>
              <dd className="type-h5 tabular-nums text-ink break-words">{mt.after}</dd>
            </div>
          ))}
        </dl>

        <Link
          href={HOME_RESULTS.cta.href}
          className="group mt-10 inline-flex w-fit items-center gap-2 type-body-sm font-medium text-brand-ink hover:text-brand-ink"
        >
          {t("readCase")}
          <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" aria-hidden="true" />
        </Link>
      </div>

      {/* Visual */}
      <div className="relative isolate flex min-h-[320px] flex-col overflow-hidden rounded-[22px] bg-canvas dark:bg-paper dark:bg-none bg-[radial-gradient(circle_at_55%_35%,var(--brand-tint-soft)_0%,transparent_65%)] md:min-h-[420px]">
        <span className="pointer-events-none absolute top-4 end-5 z-10 font-display type-h1 leading-none text-ink/12 dark:text-[#0b1633]/12 tabular-nums md:top-5 md:end-6" aria-hidden="true">
          {num}
        </span>

        <div className="relative flex flex-1 items-center justify-center p-6 md:p-10 dark:rounded-[22px] dark:bg-[#e4e4e7]">
          {c.image ? (
            <Image src={c.image} alt="" fill sizes="(min-width: 1024px) 560px, 90vw" className="object-contain p-6 mix-blend-multiply md:p-10" />
          ) : (
            <div className="flex aspect-[4/3] w-full max-w-[340px] flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-line-strong bg-paper/60 text-ink-muted">
              <ImageIcon className="h-7 w-7" aria-hidden="true" />
              <span className="type-label-medium">{t("caseVisual")}</span>
            </div>
          )}
        </div>

        <div className="flex items-end justify-between gap-4 border-t border-line bg-paper/80 px-5 py-4 backdrop-blur-sm dark:border-transparent dark:bg-paper dark:backdrop-blur-none md:px-6 md:py-5">
          <div>
            <p className="type-body-sm text-ink-secondary">{c.sector}</p>
            <p className="mt-1 type-h5 tabular-nums text-ink">
              {isolateLeadingFigure(liftValue)} <span className="type-body-sm text-ink-secondary">{liftLabel}</span>
            </p>
          </div>
          <div role="img" className="flex shrink-0 items-center gap-1.5 pb-1.5" aria-label={t("caseOfTotal", { index: index + 1, total })}>
            {Array.from({ length: total }, (_, d) => (
              <span key={d} aria-hidden="true" className={cn("h-1.5 rounded-full", d === index ? "w-8 bg-brand" : "w-1.5 bg-ink/20")} />
            ))}
          </div>
        </div>
      </div>
    </>
  );

  if (near && !reduce) {
    return <ScrollPopActive className={cardClass}>{content}</ScrollPopActive>;
  }

  return (
    <article ref={ref} className={cardClass}>
      {content}
    </article>
  );
}

/*
 * /results layout: one white block split in two. The page colour drips down
 * between the case list (left) and the selected case (right), and the halves
 * join again below the drip. Below lg the halves stack as two cards.
 */
const DRIP = 120; // px the page colour runs down between the halves
const GAP = 16; // px width of the drip (= grid gap)

function CaseSelector({ cases }: { cases: CaseStudy[] }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const t = useTranslations("ui.CaseStudies");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const i = Math.min(active, cases.length - 1);
  const pad = (n: number) => String(n).padStart(2, "0");

  const onKey = (e: React.KeyboardEvent, idx: number) => {
    const delta = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const next = (idx + delta + cases.length) % cases.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  // drop-shadow (not box-shadow) so the two halves and the joiner cast one outline.
  return (
    <div
      className="relative grid grid-cols-1 gap-4 [filter:drop-shadow(0_1px_1px_rgba(11,22,51,0.06))_drop-shadow(0_24px_40px_rgba(11,22,51,0.07))] lg:grid-cols-[minmax(0,340px)_1fr]"
      style={{ columnGap: GAP }}
    >
      {/* Joins the halves under the drip; its top is a half-circle cut-out, so the drip ends round. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 hidden lg:block"
        style={{
          left: `calc(min(340px, (100% - ${GAP}px) / 2) )`,
          width: GAP,
          top: DRIP - GAP / 2,
          background: `radial-gradient(circle at 50% 0, transparent ${GAP / 2 - 0.5}px, var(--paper) ${GAP / 2}px)`,
        }}
      />

      {/* Case list */}
      <div className="relative flex flex-col rounded-[28px] bg-paper p-3 text-ink lg:rounded-br-none">
        <p className="flex items-baseline justify-between px-4 pt-3 pb-5 type-accent text-ink">
          <span>{t("clientResults")}</span>
          <span className="tabular-nums">{pad(cases.length)}</span>
        </p>
        <div role="tablist" aria-label={t("caseStudies")} aria-orientation="vertical" className="flex flex-1 flex-col gap-1 [&>button:hover+button]:before:opacity-0">
          {cases.map((cs, idx) => {
            const on = idx === i;
            return (
              <button
                key={cs.client}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`case-tab-${idx}`}
                type="button"
                role="tab"
                aria-selected={on}
                aria-controls="case-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(idx)}
                onKeyDown={(e) => onKey(e, idx)}
                className={cn(
                  "group relative flex flex-1 cursor-pointer items-center rounded-[16px] px-5 py-4 text-start transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand",
                  on ? "bg-brand-tint-soft" : "hover:bg-canvas",
                  // Hairline between rows (sits in the gap), hidden next to the lit or hovered row
                  // (the line under a hovered row is hidden from the tablist).
                  // Always absolute: a static ::before would become a flex item and shove the row's text.
                  "before:absolute before:inset-x-5 before:-top-0.5 before:h-px before:bg-line before:transition-opacity before:duration-200 hover:before:opacity-0",
                  (idx === 0 || on || idx - 1 === i) && "before:opacity-0"
                )}
              >
                <span className="min-w-0 flex-1">
                  <span className={cn("block truncate type-body-medium transition-colors", on ? "text-ink" : "text-ink-secondary group-hover:text-ink")}>
                    <bdi>{cs.client}</bdi>
                  </span>
                  <span className={cn("mt-0.5 block truncate type-label tabular-nums", on ? "text-brand-ink" : "text-ink-muted")}>{isolateLeadingFigure(cs.lift)}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected case */}
      <div
        id="case-panel"
        role="tabpanel"
        aria-labelledby={`case-tab-${i}`}
        className="relative overflow-hidden rounded-[28px] bg-paper p-7 text-ink md:p-10 lg:rounded-bl-none"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-1/3 right-0 h-[70%] w-[60%] rounded-full bg-[radial-gradient(closest-side,rgba(39,95,235,0.10),transparent)] blur-2xl"
        />
        {/* Every case sits in the same grid cell, so the panel is always as tall as the
            longest case: switching tabs never changes the height or shifts the page.
            Only the active case is visible; the rest are hidden from AT and focus. */}
        <div className="relative grid h-full [grid-template-areas:'case']">
          {cases.map((cs, idx) => {
            const on = idx === i;
            return (
              <m.div
                key={cs.client}
                aria-hidden={!on}
                inert={!on}
                initial={false}
                animate={on ? { opacity: 1, y: 0 } : { opacity: 0, y: reduce ? 0 : 8 }}
                transition={{ duration: on ? 0.3 : 0, ease: [0.22, 1, 0.36, 1] }}
                className={cn("relative flex h-full flex-col [grid-area:case]", !on && "invisible pointer-events-none")}
              >
                <CaseBody c={cs} index={idx} total={cases.length} />
              </m.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function CaseBody({ c, index: i, total }: { c: CaseStudy; index: number; total: number }) {
  const { PROOF } = useSiteData();
  const t = useTranslations("ui.CaseStudies");
  const [liftValue, liftLabel] = splitLift(c.lift);
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <>
            <div className="flex items-center justify-between gap-4">
              {/* Same shiny pill as the services eyebrows: glass, brand shadow, light sweep. */}
              <span className="eyebrow-sheen relative inline-flex min-w-0 items-center gap-2 overflow-hidden rounded-full border border-paper bg-gradient-to-b from-paper to-brand-tint-soft py-1.5 pe-4 ps-3 type-label-medium text-ink shadow-[0_8px_24px_-12px_rgba(26,69,184,0.5),inset_0_1px_0_rgba(255,255,255,1)] ring-1 ring-brand-tint">
                <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                  <span className="absolute inset-0 rounded-full bg-brand opacity-40 blur-[3px]" />
                  <span className="relative h-2 w-2 rounded-full bg-brand" />
                </span>
                <span className="truncate">{c.sector}</span>
              </span>
              <span className="shrink-0 whitespace-nowrap type-label tabular-nums text-ink-muted">
                {t("caseCounter", { current: pad(i + 1), total: pad(total) })}
              </span>
            </div>

            <h3 className="mt-8 type-h3 text-ink"><bdi>{c.client}</bdi></h3>
            <p className="mt-2 max-w-[52ch] type-body text-ink-secondary">{c.title}</p>

            <p className="mt-8 flex flex-wrap items-baseline gap-x-3">
              <span className="type-display tabular-nums text-ink">{isolateLeadingFigure(liftValue)}</span>
              <span className="type-body-medium text-ink-muted">{liftLabel}</span>
            </p>

            <dl className="mt-10 grid grid-cols-1 gap-6 border-y border-line py-6 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-line">
              {c.metrics.map((mt) => (
                <div key={mt.label} className="sm:px-6 sm:first:ps-0 sm:last:pe-0">
                  <dt className="type-label text-ink-muted">{mt.label}</dt>
                  <dd className="mt-2 flex items-baseline gap-2">
                    <span className="type-h4 tabular-nums text-ink">{mt.after}</span>
                    <span className="type-label tabular-nums text-brand-ink">{mt.change}</span>
                  </dd>
                  <dd className="mt-0.5 type-label tabular-nums text-ink-muted">{t("fromBefore", { before: mt.before })}</dd>
                </div>
              ))}
            </dl>

            <dl className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-8">
              <div>
                <dt className="type-label-medium text-ink-muted">{PROOF.challengeLabel}</dt>
                <dd className="mt-1.5 type-body-sm text-ink-secondary">{c.challenge}</dd>
              </div>
              <div>
                <dt className="type-label-medium text-brand-ink">{PROOF.solutionLabel}</dt>
                <dd className="mt-1.5 type-body-sm text-ink">{c.solution}</dd>
              </div>
            </dl>

            <figure className="mt-8 max-w-[60ch] border-s-2 border-brand-tint ps-4">
              <blockquote className="type-body text-ink">&ldquo;{c.quote}&rdquo;</blockquote>
              <figcaption className="mt-3 type-label text-ink-muted">
                {c.author} · {c.role}
              </figcaption>
            </figure>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6 lg:mt-auto lg:pt-10">
              <Button asChild variant="pill" badge="end">
                <Link href="/contact">
                  {PROOF.cta}
                  <ArrowBadge />
                </Link>
              </Button>
              <p className="max-w-[34ch] type-label text-ink-muted">{PROOF.ownership}</p>
            </div>
    </>
  );
}

/**
 * `preview`: the home teaser — first three cases as stacking cards, links to /results.
 * Full mode: every case in the tabbed selector (the /results page).
 */
export function CaseStudies({ preview = false, headingLevel = "h2" }: { preview?: boolean; headingLevel?: "h2" | "h1" }) {
  const { CASE_STUDIES, HOME_RESULTS, PROOF } = useSiteData();
  const shown = CASE_STUDIES.slice(0, 3);

  return (
    <section id="proof" className={cn("relative overflow-x-clip bg-canvas", preview ? "py-20 md:py-28" : "pt-16 pb-20 md:pt-24 md:pb-28")}>
      {/* Only the home teaser follows another section; on /results this is the first section. */}
      {preview && <CloudEdge from="white" to="canvas" />}
      <Container className="relative">
        <div
          className={cn(
            "flex flex-col gap-6",
            preview
              ? "md:flex-row md:items-end md:justify-between"
              : "lg:flex-row lg:items-end lg:justify-between lg:gap-12",
          )}
        >
          <SplitHeading soft as={headingLevel} label={PROOF.eyebrow} lead={PROOF.heading} muted={PROOF.headingMuted} />
          {!preview && (
            <Reveal {...softReveal} delay={0.1}>
              <p className="max-w-[42ch] type-body text-ink-secondary lg:text-end">{PROOF.copy}</p>
            </Reveal>
          )}
          {preview && (
            <Reveal {...softReveal} delay={0.1}>
              <Button asChild variant="ink">
                <Link href={HOME_RESULTS.cta.href}>
                  {HOME_RESULTS.cta.label}
                  <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                </Link>
              </Button>
            </Reveal>
          )}
        </div>

        {preview ? (
          <div className="mt-12 flex flex-col gap-6 md:mt-16 md:gap-8">
            {shown.map((c, i) => (
              <PopCard key={c.client} c={c} index={i} total={shown.length} />
            ))}
          </div>
        ) : (
          <div className="mt-12 md:mt-16">
            <CaseSelector cases={CASE_STUDIES} />
          </div>
        )}
      </Container>
    </section>
  );
}
