import { useMessages } from "next-intl";
import { getMessages } from "next-intl/server";
import * as SITE from "@/data/siteData";

/*
 * Site copy lives in src/data/siteData.ts (English, with hrefs/images/etc).
 * scripts/extract-site-strings.mjs copies its text leaves into messages/en.json
 * under "data"; each locale file translates that tree. At render time the
 * locale's "data" tree is laid over siteData, so components keep reading the
 * same shapes (HERO.copy, FAQ_ITEMS[0].answer, ...) in any language.
 */

export type SiteData = typeof SITE;

function isObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function overlay(base: unknown, tr: unknown): unknown {
  if (typeof base === "string") return typeof tr === "string" && tr !== "" ? tr : base;
  if (Array.isArray(base)) {
    if (!Array.isArray(tr)) return base;
    return base.map((b, i) => overlay(b, tr[i]));
  }
  if (isObject(base)) {
    if (!isObject(tr)) return base;
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(base)) out[k] = k in tr ? overlay(v, tr[k]) : v;
    return out;
  }
  return base;
}

// One localized copy per messages object (i.e. per locale per request/bundle).
const cache = new WeakMap<object, SiteData>();

function localize(messages: Record<string, unknown>): SiteData {
  const hit = cache.get(messages);
  if (hit) return hit;
  const data = messages.data;
  const out = (isObject(data) ? overlay({ ...SITE }, data) : SITE) as SiteData;
  cache.set(messages, out);
  return out;
}

/** Localized site copy. Works in client components and non-async server components. */
export function useSiteData(): SiteData {
  return localize(useMessages() as Record<string, unknown>);
}

/** Localized site copy for async server code (generateMetadata, async pages). */
export async function getSiteData(locale: string): Promise<SiteData> {
  return localize((await getMessages({ locale })) as Record<string, unknown>);
}
