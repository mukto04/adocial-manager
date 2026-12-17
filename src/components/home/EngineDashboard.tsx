import { useTranslations } from "next-intl";
import { Reveal, StaggerCard, StaggerGrid, softCard, softGrid, softReveal } from "@/components/motion/MotionPrimitives";
import { useSiteData } from "@/i18n/site-data";

/** Sample account view: KPIs plus the active campaign structure. Illustrative figures. */
export function EngineDashboard() {
  const { ENGINE } = useSiteData();
  const t = useTranslations("ui.EngineDashboard");
  return (
    <Reveal {...softReveal} className="mt-10 md:mt-20">
      <div className="overflow-hidden rounded-[24px] border border-line bg-paper shadow-[0_32px_64px_-44px_rgba(11,22,51,0.35)] md:rounded-[28px]">
        {/* Header band */}
        <div className="border-b border-line px-5 py-4 md:px-7 md:py-5">
          <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 type-label text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300 sm:order-last">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" aria-hidden="true" />
              {ENGINE.badge}
            </span>
            <p className="type-h5 text-ink sm:order-first">{ENGINE.title}</p>
          </div>
          <p className="mt-1.5 type-body-sm text-ink-muted">{ENGINE.channels.join(" · ")}</p>
        </div>

        {/* Unified hairline KPI band (clean single-column rows on mobile for zero wrap, grid on sm+) */}
        <StaggerGrid {...softGrid} className="grid grid-cols-1 gap-px border-b border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {ENGINE.kpis.map((k) => (
            <StaggerCard key={k.label} {...softCard} className="h-full bg-paper">
              <div className="flex h-full items-center justify-between gap-3 bg-canvas/35 px-5 py-4 dark:bg-paper sm:flex-col sm:items-stretch sm:justify-between md:px-6 md:py-5">
                <div className="min-w-0">
                  <p className="type-body-medium text-ink sm:text-ink-secondary">{k.label}</p>
                  <p className="mt-1 type-body-sm leading-snug sm:hidden">
                    <span className="font-medium text-emerald-700 dark:text-emerald-400">{k.delta}</span>
                    <span className="text-ink-muted"> · {k.note}</span>
                  </p>
                </div>
                <p className="shrink-0 font-display text-figure-sm leading-none tracking-[-0.04em] tabular-nums text-ink sm:mt-1.5">{k.value}</p>
                <p className="mt-2.5 hidden type-body-sm leading-snug sm:block">
                  <span className="font-medium text-emerald-700 dark:text-emerald-400">{k.delta}</span>
                  <span className="text-ink-muted"> · {k.note}</span>
                </p>
              </div>
            </StaggerCard>
          ))}
        </StaggerGrid>

        {/* Mobile campaign rows: clean 3-line hierarchy, readable 15px/16px scale, zero truncation */}
        <ul className="divide-y divide-line md:hidden" aria-label={t("caption")}>
          {ENGINE.campaigns.map((c) => (
            <li key={c.name} className="px-5 py-4">
              <div className="flex items-center justify-between gap-3">
                <span className="rounded bg-brand-tint px-2 py-0.5 type-small font-medium text-brand-ink">{c.stage}</span>
                <span className="shrink-0 type-body-medium tabular-nums text-brand-ink">{c.roas}</span>
              </div>
              <div className="mt-2 flex items-baseline justify-between gap-3">
                <p className="min-w-0 type-body-medium text-ink">{c.name}</p>
                <span className="shrink-0 type-body-sm font-medium tabular-nums text-ink-secondary">{c.spend}</span>
              </div>
              <p className="mt-1 type-body-sm text-ink-muted">{c.detail}</p>
            </li>
          ))}
        </ul>

        {/* Desktop / tablet campaign table: flush inside the outer container */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[560px] text-start">
            <caption className="sr-only">{t("caption")}</caption>
            <thead>
              <tr className="type-label text-ink-muted">
                <th scope="col" className="px-7 py-3.5 font-medium">{t("campaign")}</th>
                <th scope="col" className="px-7 py-3.5 font-medium text-end">{t("spend")}</th>
                <th scope="col" className="px-7 py-3.5 font-medium text-end">ROAS</th>
              </tr>
            </thead>
            <tbody>
              {ENGINE.campaigns.map((c) => (
                <tr key={c.name} className="border-t border-line">
                  <td className="px-7 py-4">
                    <p className="type-body-medium text-ink">
                      <span className="me-2 rounded bg-brand-tint px-1.5 py-0.5 type-small font-medium text-brand-ink">{c.stage}</span>
                      {c.name}
                    </p>
                    <p className="mt-1 type-label text-ink-muted">{c.detail}</p>
                  </td>
                  <td className="px-7 py-4 text-end type-label-medium tabular-nums text-ink-secondary">{c.spend}</td>
                  <td className="px-7 py-4 text-end type-body-medium tabular-nums text-brand-ink">{c.roas}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="border-t border-line bg-canvas/45 px-5 py-3.5 type-label text-ink-muted md:px-7">
          {ENGINE.footnote}
        </p>
      </div>
    </Reveal>
  );
}
