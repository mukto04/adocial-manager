import { ShieldCheck } from "lucide-react";
import { Reveal, StaggerCard, StaggerGrid, softCard, softGrid, softReveal } from "@/components/motion/MotionPrimitives";
import { ENGINE } from "@/data/siteData";

/** Sample account view: KPIs plus the active campaign structure. Illustrative figures. */
export function EngineDashboard() {
  return (
    <Reveal {...softReveal} className="mt-14 md:mt-20">
      <div className="rounded-[28px] border border-white bg-white/85 p-4 md:p-6 shadow-[0_40px_80px_-50px_rgba(11,22,51,0.4)] backdrop-blur-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 px-2 pb-4">
          <p className="type-body-medium text-ink">{ENGINE.title}</p>
          <div className="flex flex-wrap items-center gap-2">
            {ENGINE.channels.map((c) => (
              <span key={c} className="rounded-full border border-line bg-surface px-3 py-1 type-caption text-ink-secondary">
                {c}
              </span>
            ))}
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 type-caption text-emerald-700">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
              {ENGINE.badge}
            </span>
          </div>
        </div>

        <StaggerGrid {...softGrid} className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {ENGINE.kpis.map((k) => (
            <StaggerCard key={k.label} {...softCard}>
              <div className="h-full rounded-[18px] surface-glow border border-white p-4 md:p-5">
                <p className="type-label text-ink-secondary">{k.label}</p>
                <p className="mt-2 font-display text-figure-sm leading-none tracking-[-0.04em] text-ink">{k.value}</p>
                <p className="mt-2 type-caption">
                  <span className="text-emerald-700">{k.delta}</span>
                  <span className="text-ink-secondary"> · {k.note}</span>
                </p>
              </div>
            </StaggerCard>
          ))}
        </StaggerGrid>

        <div className="mt-3 overflow-x-auto rounded-[18px] border border-line bg-white">
          <table className="w-full min-w-[560px] text-left">
            <caption className="sr-only">Active campaign structure</caption>
            <thead>
              <tr className="type-caption text-ink-secondary">
                <th scope="col" className="px-4 py-3 font-medium">Campaign</th>
                <th scope="col" className="px-4 py-3 font-medium text-right">Spend</th>
                <th scope="col" className="px-4 py-3 font-medium text-right">ROAS</th>
              </tr>
            </thead>
            <tbody>
              {ENGINE.campaigns.map((c) => (
                <tr key={c.name} className="border-t border-line">
                  <td className="px-4 py-3">
                    <p className="type-body-sm text-ink">
                      <span className="mr-2 rounded-md bg-brand-tint px-1.5 py-0.5 type-caption text-brand-deep">{c.stage}</span>
                      {c.name}
                    </p>
                    <p className="mt-1 type-caption text-ink-secondary">{c.detail}</p>
                  </td>
                  <td className="px-4 py-3 text-right type-body-sm text-ink tabular-nums">{c.spend}</td>
                  <td className="px-4 py-3 text-right type-body-medium text-brand-strong tabular-nums">{c.roas}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 flex items-center gap-2 px-2 type-label text-ink-secondary">
          <ShieldCheck className="h-4 w-4 text-brand" aria-hidden="true" />
          {ENGINE.footnote}
        </p>
      </div>
    </Reveal>
  );
}
