import { Check } from "lucide-react";
import { useSiteData, type SiteData } from "@/i18n/site-data";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { PlatformIcon } from "@/components/sections/PlatformIcon";

function PlatformChip({ p }: { p: SiteData["AD_PLATFORMS"][number] }) {
  return (
    <div className="flex shrink-0 items-center gap-3 rounded-full border border-line bg-paper py-2 ps-2 pe-5">
      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface">
        <PlatformIcon id={p.id} />
      </span>
      <span className="flex flex-col text-start">
        <span className="type-body-medium leading-tight text-ink">{p.name}</span>
        <span className="type-caption text-ink-secondary">{p.spec}</span>
      </span>
      <span className="ms-1 rounded-full bg-surface-strong px-2.5 py-0.5 type-caption font-medium text-brand-ink">
        {p.tag}
      </span>
    </div>
  );
}

export function PlatformsSection() {
  const { AD_PLATFORMS, PLATFORMS_INTRO, PLATFORM_TRUST } = useSiteData();
  const repeated = [...AD_PLATFORMS, ...AD_PLATFORMS, ...AD_PLATFORMS, ...AD_PLATFORMS];

  return (
    <section aria-label={PLATFORMS_INTRO.eyebrow} className="w-full bg-paper py-[60px] overflow-hidden">
      <Reveal yOffset={30} className="mx-auto max-w-[1320px] px-5 md:px-[30px] 2xl:px-0">
        <p className="text-center type-label-medium uppercase tracking-[0.08em] text-brand-ink">
          {PLATFORMS_INTRO.eyebrow}
        </p>
        <p className="mt-2 text-center type-lead text-ink-secondary mb-8 md:mb-10">
          {PLATFORMS_INTRO.copy}
        </p>
      </Reveal>

      {/* Desktop & tablet: infinite marquee with edge vignette, pauses on hover */}
      <Reveal yOffset={30} delay={0.06} className="hidden md:block marquee-wrapper overflow-hidden">
        <div
          style={{
            maskImage: "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
            WebkitMaskImage: "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
          }}
        >
          <ul className="animate-marquee-logos flex items-center gap-5">
            {repeated.map((p, idx) => (
              <li key={`${p.id}-${idx}`} aria-hidden={idx >= AD_PLATFORMS.length ? true : undefined}>
                <PlatformChip p={p} />
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      {/* Mobile: vertical list */}
      <Reveal yOffset={30} delay={0.06} className="md:hidden flex flex-col items-center gap-3 px-5">
        {AD_PLATFORMS.map((p) => (
          <PlatformChip key={p.id} p={p} />
        ))}
      </Reveal>

      <Reveal yOffset={20} delay={0.1} className="mx-auto max-w-[1320px] px-5 md:px-[30px] 2xl:px-0">
        <ul className="mx-auto mt-10 flex w-fit max-w-full flex-col items-start gap-x-8 gap-y-3 sm:w-auto sm:flex-row sm:flex-wrap sm:justify-center">
          {PLATFORM_TRUST.map((item) => (
            <li key={item} className="inline-flex items-start gap-2 type-label-medium text-ink">
              <Check className="mt-[0.2em] h-4 w-4 shrink-0 text-brand-ink" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
