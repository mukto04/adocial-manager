"use client";

import { useId, useState } from "react";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CloudEdge } from "@/components/home/CloudEdge";
import { Container, SplitHeading } from "@/components/home/primitives";
import { Reveal, softReveal } from "@/components/motion/MotionPrimitives";
import { CONTACT, ROI } from "@/data/siteData";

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
        <output htmlFor={id} className="font-display text-figure-xs leading-none tracking-[-0.03em] text-brand-strong tabular-nums">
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
        style={{ background: `linear-gradient(to right, var(--brand) ${pct}%, var(--line) ${pct}%)` }}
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
  const [spend, setSpend] = useState(ROI.spend.initial);
  const [roas, setRoas] = useState(ROI.roas.initial);

  const gross = spend * roas;
  const lift = gross - spend;
  const agencyFee = spend * ROI.agencyRate;
  const saving = Math.max(agencyFee - ROI.flatFee, 0);
  const message = encodeURIComponent(
    `Hi Adocial, I'd like a plan for ${usd(spend)}/mo ad spend at a ${roas.toFixed(1)}x ROAS target.`
  );

  return (
    <section id="roi" className="relative bg-white py-20 md:py-28">
      <CloudEdge from="canvas" to="white" />
      <Container className="relative">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SplitHeading soft label={ROI.eyebrow} lead={ROI.heading} muted={ROI.headingMuted} />
          <Reveal {...softReveal} delay={0.1}>
            <p className="max-w-[440px] type-body text-ink-secondary md:text-body-lg! md:leading-(--line-height-lead)!">{ROI.copy}</p>
          </Reveal>
        </div>

        <Reveal {...softReveal} delay={0.1} className="mt-12 md:mt-16">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.2fr_1fr]">
            <div className="flex flex-col gap-10 rounded-[28px] border border-line bg-white p-7 md:p-10">
              <Slider
                label="Monthly ad spend"
                value={spend}
                display={`${usd(spend)} / mo`}
                {...ROI.spend}
                onChange={setSpend}
                marks={[usd(ROI.spend.min), usd(25000), `${usd(ROI.spend.max)}+`]}
              />
              <Slider
                label="Target ROAS"
                value={roas}
                display={`${roas.toFixed(1)}x`}
                {...ROI.roas}
                onChange={setRoas}
                marks={ROI.roas.marks}
              />
              {/* Live fee comparison: bar widths follow the spend slider */}
              <div>
                <p className="type-body-medium text-body-lg! text-ink">Monthly management fee</p>
                <div className="mt-5 space-y-4">
                  {[
                    { label: `Typical agency (${Math.round(ROI.agencyRate * 100)}% of spend)`, value: agencyFee, bar: "bg-ink-muted/40" },
                    { label: "Adocial flat fee", value: ROI.flatFee, bar: "bg-brand" },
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
                A 15% agency fee on this budget is <strong className="text-ink">{usd(agencyFee)}/mo</strong>. Adocial is a
                flat <strong className="text-ink">{usd(ROI.flatFee)}/mo</strong>, so you keep about{" "}
                <strong className="text-brand-strong">{usd(saving)}</strong> a month to reinvest in winning ads.
              </p>
            </div>

            <div className="flex flex-col rounded-[28px] bg-brand p-7 text-white md:p-10" aria-live="polite">
              <div className="flex flex-1 flex-col">
                {/* Header: title + the inputs being projected */}
                <div className="flex items-center justify-between gap-3 border-b border-white/20 pb-5">
                  <p className="type-accent text-white">Projected monthly returns</p>
                  <span className="rounded-full bg-white/15 px-3 py-1 type-label-medium text-white tabular-nums">
                    {usd(spend)} · {roas.toFixed(1)}x
                  </span>
                </div>

                <dl className="my-auto py-8">
                  <div>
                    <dt className="type-body text-white/80">Estimated gross sales</dt>
                    <dd className="mt-2 font-display text-figure-md leading-none tracking-[-0.05em] text-white tabular-nums">
                      {usd(gross)}
                    </dd>
                  </div>
                  <div className="mt-7 grid grid-cols-2 gap-3">
                    {[
                      { label: "Margin lift after ad spend", value: `+${usd(lift)}` },
                      { label: "Return per $1 spent", value: `$${roas.toFixed(2)}` },
                      { label: "Fee saved vs 15% agency", value: `${usd(saving)} / mo` },
                      { label: "Fee saved per year", value: usd(saving * 12) },
                    ].map((m) => (
                      <div key={m.label} className="rounded-[18px] bg-white/10 p-4">
                        <dt className="type-label text-white/80">{m.label}</dt>
                        <dd className="mt-2 font-display text-figure-xs leading-none tracking-[-0.04em] text-white tabular-nums">
                          {m.value}
                        </dd>
                      </div>
                    ))}
                  </div>
                </dl>
              </div>
              <div>
                <Button asChild variant="ink" className="w-full hover:border-ink hover:bg-ink/90">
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
