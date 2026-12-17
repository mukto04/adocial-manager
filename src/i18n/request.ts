import { getRequestConfig } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import en from "../../messages/en.json";

type Messages = typeof en;

function isObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

/** Fill any key a translation is missing with English, so a gap never breaks a page. */
function withFallback(base: unknown, over: unknown): unknown {
  if (Array.isArray(base)) {
    const arr = Array.isArray(over) ? over : [];
    return base.map((b, i) => withFallback(b, arr[i]));
  }
  if (isObject(base)) {
    const o = isObject(over) ? over : {};
    return Object.fromEntries(Object.entries(base).map(([k, v]) => [k, withFallback(v, o[k])]));
  }
  return typeof over === typeof base && over !== "" ? over : base;
}

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
  let translated: unknown = {};
  if (locale !== "en") {
    try {
      translated = (await import(`../../messages/${locale}.json`)).default;
    } catch {
      // Locale file not written yet: every key falls back to English.
    }
  }
  const messages = locale === "en" ? en : (withFallback(en, translated) as Messages);
  return { locale, messages };
});
