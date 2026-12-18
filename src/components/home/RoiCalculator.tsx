"use client";

import { useId, useState } from "react";
import { MessageCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { CloudEdge } from "@/components/home/CloudEdge";
import { Container, SplitHeading } from "@/components/home/primitives";
import { Reveal, softReveal } from "@/components/motion/MotionPrimitives";
import { useSiteData } from "@/i18n/site-data";

const usd = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

function Slider({
  label,
  value,
  display,
  min,
  max,
  step,
  onChange,
  marks,
}: {
  label: string;
  value: number;
  display: string;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  marks: readonly string[];
}) {
  const id = useId();
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="type-body-medium text-body-lg! text-ink">
          {label}
        </label>
        <output htmlFor={id} className="font-display text-figure-xs leading-none tracking-[-0.03em] text-brand-ink tabular-nums">
          {display}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="roi-range mt-4 w-full"
        style={{ "--pct": `${pct.toFixed(2)}%` } as React.CSSProperties}
      />
      <div className="mt-3 flex justify-between type-body text-ink-secondary">
        {marks.map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>
    </div>
  );
}

export function RoiCalculator() {
  const { CONTACT, ROI } = useSiteData();
  const t = useTranslations("ui.RoiCalculator");
  const [spend, setSpend] = useState(ROI.spend.initial);
  const [roas, setRoas] = useState(ROI.roas.initial);

  const gross = spend * roas;
  const lift = gross - spend;
  const agencyFee = spend * ROI.agencyRate;
  const saving = Math.max(agencyFee - ROI.flatFee, 0);
  const message = encodeURIComponent(
    t("whatsappMessage", { spend: usd(spend), roas: roas.toFixed(1) })
  );

  return (
    <section id="roi" className="relative bg-paper py-20 md:py-28">
      <CloudEdge from="canvas" to="white" />
      <Container className="relative">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <SplitHeading soft label={ROI.eyebrow} lead={ROI.heading} muted={ROI.headingMuted} />
          <Reveal {...softReveal} delay={0.1}>
            <p className="max-w-[540px] type-body text-ink-secondary lg:max-w-[440px] lg:text-body-lg! lg:leading-(--line-height-lead)!">{ROI.copy}</p>
          </Reveal>
        </div>

        <Reveal {...softReveal} delay={0.1} className="mt-12 md:mt-16">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.2fr_1fr]">
            <div className="flex flex-col gap-10 rounded-[28px] border border-line bg-paper p-7 md:p-10">
              <Slider
                label={t("monthlyAdSpend")}
                value={spend}
                display={t("perMonth", { amount: usd(spend) })}
                {...ROI.spend}
                onChange={setSpend}
                marks={[usd(ROI.spend.min), usd(25000), `${usd(ROI.spend.max)}+`]}
              />
              <Slider
                label={t("targetRoas")}
                value={roas}
                display={`${roas.toFixed(1)}x`}
                {...ROI.roas}
                onChange={setRoas}
                marks={ROI.roas.marks}
              />
              {/* Live fee comparison: bar widths follow the spend slider */}
              <div>
                <p className="type-body-medium text-body-lg! text-ink">{t("monthlyManagementFee")}</p>
                <div className="mt-5 space-y-4">
                  {[
                    { label: t("typicalAgency", { rate: Math.round(ROI.agencyRate * 100) }), value: agencyFee, bar: "bg-ink-muted/40" },
                    { label: t("adocialFlatFee"), value: ROI.flatFee, bar: "bg-brand" },
                  ].map((row) => (
                    <div key={row.label}>
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="type-body text-ink-secondary">{row.label}</span>
                        <span className="type-body-medium text-ink tabular-nums">{usd(row.value)}</span>
                      </div>
                      <div className="mt-2 h-3 overflow-hidden rounded-full bg-canvas">
                        <div
                          className={`h-full rounded-full ${row.bar} transition-[width] duration-500 ease-out motion-reduce:transition-none`}
                          style={{ width: `${Math.max((row.value / Math.max(agencyFee, ROI.flatFee)) * 100, 2)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-auto rounded-[18px] bg-canvas p-5 type-body text-ink-secondary">
                {t.rich("feeSummary", {
                  agencyFee: usd(agencyFee),
                  flatFee: usd(ROI.flatFee),
                  saving: usd(saving),
                  strong: (c) => <strong className="text-ink">{c}</strong>,
                  brand: (c) => <strong className="text-brand-ink">{c}</strong>,
                })}
              </p>
            </div>

            <div className="flex flex-col rounded-[28px] bg-brand p-7 text-white md:p-10" aria-live="polite">
              <div className="flex flex-1 flex-col">
                {/* Header: title + the inputs being projected */}
                <div className="flex items-center justify-between gap-3 border-b border-white/20 pb-5">
                  <p className="type-accent text-white">{t("projectedMonthlyReturns")}</p>
                  <span className="shrink-0 whitespace-nowrap rounded-full bg-white/15 px-3 py-1 type-label-medium text-white tabular-nums">
                    {usd(spend)} · {roas.toFixed(1)}x
                  </span>
                </div>

                <dl className="my-auto py-8">
                  <div>
                    <dt className="type-body text-white/80">{t("estimatedGrossSales")}</dt>
                    <dd className="mt-2 font-display text-figure-md leading-none tracking-[-0.05em] text-white tabular-nums">
                      {usd(gross)}
                    </dd>
                  </div>
                  <div className="mt-7 grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
                    {[
                      { label: t("marginLift"), value: `+${usd(lift)}` },
                      { label: t("returnPerDollar"), value: `$${roas.toFixed(2)}` },
                      { label: t("feeSavedVsAgency"), value: t("perMonth", { amount: usd(saving) }) },
                      { label: t("feeSavedPerYear"), value: usd(saving * 12) },
                    ].map((m) => (
                      <div
                        key={m.label}
                        className="flex items-center justify-between gap-4 rounded-[16px] bg-white/10 px-4 py-3.5 sm:block sm:rounded-[18px] sm:p-4"
                      >
                        <dt className="min-w-0 type-label text-white/80">{m.label}</dt>
                        <dd className="shrink-0 whitespace-nowrap font-display text-figure-xs leading-none tracking-[-0.04em] text-white tabular-nums sm:mt-2">
                          {m.value}
                        </dd>
                      </div>
                    ))}
                  </div>
                </dl>
              </div>
              <div>
                <Button asChild variant="ink" className="w-full hover:border-night hover:bg-night/90">
                  <a
                    href={`https://wa.me/${CONTACT.whatsappNumber}?text=${message}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    {ROI.cta}
                  </a>
                </Button>
                <p className="mt-3 text-center type-label text-white/75">{ROI.note}</p>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
