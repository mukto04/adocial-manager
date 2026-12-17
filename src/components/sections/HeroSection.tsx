import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Button, ArrowIcon } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { RotatingWord } from "@/components/sections/RotatingWord";
import { useSiteData } from "@/i18n/site-data";

export function HeroSection() {
  const { HERO } = useSiteData();
  const t = useTranslations("ui.HeroSection");
  return (
    <section
      id="home"
      className="sticky top-0 z-0 w-full min-h-[680px] md:min-h-[820px] 2xl:min-h-[900px] flex flex-col items-center justify-center overflow-hidden bg-paper pt-28 pb-24 2xl:pt-[160px] 2xl:pb-[140px]"
    >
      <SiteHeader overlay />

      {/* Content is SSR-visible; the CSS entrance only animates transform/opacity on load */}
      <div className="relative z-10 mx-auto max-w-[1320px] px-5 md:px-[30px] flex flex-col items-center text-center mt-8 md:mt-6">
        <div className="hero-in" style={{ animationDelay: "0.05s" }}>
          <Badge variant="pill" className="mb-3">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
            {HERO.badge}
          </Badge>
        </div>

        <h1
          className="hero-in max-w-[366px] sm:max-w-[680px] 2xl:max-w-[820px] type-display text-ink"
          style={{ animationDelay: "0.15s" }}
        >
          {HERO.headingLead}
          <br />
          <RotatingWord words={HERO.rotatingWords} />
        </h1>


        <div
          className="hero-in mt-6 flex flex-col sm:flex-row items-center gap-3"
          style={{ animationDelay: "0.4s" }}
        >
          <Button asChild variant="primary">
            <Link href={HERO.primaryCta.href}>
              <span>{HERO.primaryCta.label}</span>
              <ArrowIcon />
            </Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href={HERO.secondaryCta.href}>{HERO.secondaryCta.label}</Link>
          </Button>
        </div>

        <ul
          aria-label={t("principlesLabel")}
          className="hero-in mt-8 flex flex-wrap items-center justify-center gap-2"
          style={{ animationDelay: "0.52s" }}
        >
          {HERO.principles.map((p) => (
            <li
              key={p}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-paper/80 px-3.5 py-1.5 type-label-medium text-ink"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
              {p}
            </li>
          ))}
        </ul>
        <p className="hero-in mt-4 type-label text-ink-secondary" style={{ animationDelay: "0.6s" }}>
          {HERO.note}
        </p>
      </div>
    </section>
  );
}
