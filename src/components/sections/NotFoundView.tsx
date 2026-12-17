import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Button, ArrowIcon } from "@/components/ui/button";
import { SectionLabel } from "@/components/home/primitives";

export function NotFoundView() {
  const t = useTranslations("ui.NotFoundView");
  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteHeader />
      <main>
        <section className="w-full bg-paper py-24 md:py-32 px-5 md:px-[30px]">
          <div className="mx-auto max-w-[640px] flex flex-col items-center text-center">
            <p className="font-display font-semibold leading-none tracking-[-0.06em] text-brand text-figure-xl">
              404
            </p>
            <SectionLabel className="mt-6">{t("eyebrow")}</SectionLabel>
            <h1 className="mt-4 type-h2 text-ink">{t("heading")}</h1>
            <p className="mt-4 max-w-[440px] type-body text-ink-secondary">
              {t("copy")}
            </p>
            <div className="mt-8">
              <Button asChild variant="primary">
                <Link href="/">
                  <ArrowIcon direction="left" />
                  <span>{t("backHome")}</span>
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
