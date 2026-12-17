import { Link } from "@/i18n/navigation";
import { ShieldCheck, Video, Zap, LockOpen, UserCheck } from "lucide-react";
import { useSiteData } from "@/i18n/site-data";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { Button, ArrowIcon } from "@/components/ui/button";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { cn } from "@/lib/utils";

const PILLAR_ICONS = { shield: ShieldCheck, video: Video, zap: Zap, user: UserCheck, unlock: LockOpen } as const;
// Bento rhythm from the reference: wide · half · half · wide
const WIDE = new Set([0, 3]);

export function PillarsSection() {
  const { PROCESS_INTRO, PROCESS_PILLARS } = useSiteData();
  return (
    <section className="w-full bg-paper py-[80px] px-5 md:px-[30px] 2xl:px-0">
      <div className="mx-auto max-w-[1320px] grid grid-cols-1 lg:grid-cols-[360px_1fr] 2xl:grid-cols-[400px_872px] lg:justify-between gap-10 lg:gap-12 items-start">
        {/* Sticky left column */}
        <Reveal className="lg:sticky lg:top-24 self-start">
          <SectionHeading
            align="left"
            eyebrow={PROCESS_INTRO.eyebrow}
            heading={PROCESS_INTRO.heading}
            headingAccent={PROCESS_INTRO.headingAccent}
            copy={PROCESS_INTRO.copy}
          />
          <div className="mt-8 flex flex-col items-start gap-4">
            <Button asChild variant="primary">
              <Link href={PROCESS_INTRO.cta.href}>
                <span>{PROCESS_INTRO.cta.label}</span>
                <ArrowIcon />
              </Link>
            </Button>
            <p className="inline-flex items-center gap-2 type-label-medium text-ink">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
              </span>
              {PROCESS_INTRO.capacity}
            </p>
          </div>
        </Reveal>

        {/* Right bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROCESS_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[pillar.icon];
            const wide = WIDE.has(idx);
            const isRightCol = idx === 2;
            return (
              <Reveal
                key={pillar.title}
                scaleFrom={0.9}
                yOffset={0}
                delay={isRightCol ? 0.08 : 0}
                className={cn(wide && "md:col-span-2")}
              >
                <article
                  className={cn(
                    "group relative flex flex-col justify-between rounded-[20px] overflow-hidden border border-line bg-surface pt-12 pb-6 px-6 min-h-[340px] sm:min-h-[380px] transition-transform duration-300 hover:-translate-y-1",
                    wide && "md:min-h-[360px]"
                  )}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 transition-transform duration-500 group-hover:scale-[1.03]"
                    style={{
                      backgroundImage:
                        "radial-gradient(60% 55% at 50% 30%, rgba(39,95,235,0.12) 0%, rgba(39,95,235,0) 70%)",
                    }}
                  />
                  <div className="relative z-10 flex items-center justify-center pb-8">
                    <span className="flex h-[112px] w-[112px] items-center justify-center rounded-[28px] border border-line bg-paper text-brand-ink shadow-[0_24px_48px_-24px_rgba(26,69,184,0.45)] transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-12 w-12" strokeWidth={1.6} aria-hidden="true" />
                    </span>
                  </div>
                  <div className="relative z-10 mt-auto">
                    <h3 className="type-h3 text-ink">{pillar.title}</h3>
                    <p className={cn("mt-2 type-body text-ink-secondary", wide ? "max-w-[450px]" : "max-w-[376px]")}>
                      {pillar.text}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
