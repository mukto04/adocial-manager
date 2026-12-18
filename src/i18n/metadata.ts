import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { LOCALES, type Locale } from "@/i18n/locales";

export type PageKey = "home" | "services" | "approach" | "results" | "pricing" | "contact" | "legal" | "notFound" | "offline";

/** "/pricing" in `de` → "/de/pricing"; English keeps unprefixed URLs. */
export function localizedPath(locale: string, path: string) {
  if (locale === "en") return path;
  return `/${locale}${path === "/" ? "" : path}`;
}

/** Localized title/description plus canonical + hreflang alternates for a page. */
export async function pageMetadata(locale: string, key: PageKey, path: string): Promise<Metadata> {
  const t = await getTranslations({ locale: locale as Locale, namespace: "meta" });
  const languages: Record<string, string> = Object.fromEntries(LOCALES.map((l) => [l, localizedPath(l, path)]));
  languages["x-default"] = path;
  return {
    // Home already carries the full brand title; skip the "%s | Adocial" template.
    title: key === "home" ? { absolute: t("home.title") } : t(`${key}.title`),
    description: t(`${key}.description`),
    alternates: { canonical: localizedPath(locale, path), languages },
  };
}
