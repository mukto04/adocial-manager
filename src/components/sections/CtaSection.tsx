import { Check } from "lucide-react";
import { Button, ArrowIcon } from "@/components/ui/button";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { useSiteData } from "@/i18n/site-data";

export function CtaSection() {
  const { CONTACT, CTA } = useSiteData();
  return (
    <section id="contact" className="w-full bg-paper py-[80px] px-5 md:px-[30px] 2xl:px-0">
      <div className="mx-auto max-w-[1040px]">
        {/* White text on #1A45B8 = 8.12:1 (AAA) */}
        <div className="relative flex flex-col items-center justify-center text-center rounded-[20px] overflow-hidden min-h-[300px] md:min-h-[369px] px-6 py-14 bg-brand-strong">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(60% 80% at 50% 120%, rgba(11,22,51,0.35) 0%, rgba(11,22,51,0) 70%), radial-gradient(40% 60% at 0% 0%, rgba(11,22,51,0.35) 0%, rgba(11,22,51,0) 70%)",
            }}
          />

          <div className="relative z-10 flex flex-col items-center">
            <Reveal yOffset={30}>
              <p className="type-label-medium uppercase tracking-[0.08em] text-white mb-3">{CTA.eyebrow}</p>
              <h2 className="type-h2 text-white max-w-[640px]">
                {CTA.heading} {CTA.headingAccent}
              </h2>
              <p className="mx-auto mt-4 max-w-[560px] type-body text-white">{CTA.copy}</p>
            </Reveal>

            <Reveal yOffset={30} delay={0.08} className="mt-8 flex flex-col sm:flex-row items-center gap-3">
              <Button asChild variant="white">
                <a href={CONTACT.whatsappLink} target="_blank" rel="noopener noreferrer">
                  <span>{CTA.primary}</span>
                  <ArrowIcon />
                </a>
              </Button>
              <Button
                asChild
                variant="secondary"
                className="bg-transparent border-white text-white hover:bg-white/10 hover:text-white hover:border-white"
              >
                <a href={`mailto:${CONTACT.email}?subject=Adocial%20Strategy%20Call`}>
                  <span>{CTA.secondary}</span>
                  <ArrowIcon />
                </a>
              </Button>
            </Reveal>

            <Reveal yOffset={20} delay={0.14}>
              <ul className="mt-10 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-x-6 gap-y-2">
                {CTA.guarantees.map((g) => (
                  <li key={g} className="inline-flex items-center gap-2 type-label-medium text-white">
                    <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {g}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
