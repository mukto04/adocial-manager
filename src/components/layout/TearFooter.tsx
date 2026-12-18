"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import PushpinTearFooter from "@/components/ui/pushpin-tear-footer";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useSiteData } from "@/i18n/site-data";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { ThemeSwitch } from "@/components/layout/ThemeToggle";


/**
 * Adocial's footer panel: the pushpin tear poster on brand-blue stock.
 * The email pill hands the address to the contact form instead of a
 * newsletter (there is no list to subscribe to).
 */
export function TearFooter() {
  const t = useTranslations("ui.TearFooter");
  const { CONTACT, FOOTER } = useSiteData();
  const router = useRouter();
  // The paper under the tear matches the canvas band of the active theme.
  const dark = useTheme().resolved === "dark";
  const year = new Date().getFullYear();
  const [services, company] = FOOTER.columns;

  return (
    <PushpinTearFooter
      className="adocial-tear"
      brand="Adocial."
      name="Adocial"
      eyebrow={t("eyebrow")}
      logoHref="/"
      logo={
        <span className="adocial-tear-logo">
          <Image src="/images/logo/favicon.png" alt="" width={100} height={84} />
        </span>
      }
      sheet={dark ? "#3282fe" : "#275feb"}
      paper={dark ? "#0e0e11" : "#f6f7f9"}
      paperInk={dark ? "#f4f4f5" : "#0b1633"}
      seed={11}
      fontSans="var(--font-sans)"
      email={CONTACT.email}
      socials={[
        { icon: "chat", label: "WhatsApp", href: CONTACT.whatsappLink },
        { icon: "mail", label: t("email"), href: `mailto:${CONTACT.email}` },
      ]}
      newsletter={{
        label: t("newsletterLabel"),
        placeholder: t("newsletterPlaceholder"),
        sentLabel: t("newsletterSent"),
      }}
      onSubscribe={(email) => router.push(`/contact?email=${encodeURIComponent(email)}`)}
      status={{ label: CONTACT.responseTime, href: "/contact" }}
      mark={t("mark")}
      aside={t("aside")}
      columns={[
        {
          title: services.title.toLowerCase(),
          links: services.links,
          cta: { label: t("auditCta"), href: "/contact" },
        },
        {
          title: company.title.toLowerCase(),
          links: company.links.filter((l) => l.href !== "/contact").slice(0, 4),
          cta: { label: t("talkCta"), href: "/contact" },
        },
      ]}
      chat={{ label: t("chat"), href: CONTACT.whatsappLink }}
      sideLinks={[
        { icon: "shield", label: t("privacy"), href: "/legal", image: "/images/footer/privacy.webp" },
        { icon: "doc", label: t("terms"), href: "/legal", image: "/images/footer/terms.webp" },
      ]}
      copyright={t("copyright", { year })}
      footExtra={<LanguageSwitcher />}
      footEnd={<ThemeSwitch />}
      credit={FOOTER.tagline}
      handle={{ label: t("bookCall"), href: "/contact" }}
    />
  );
}
