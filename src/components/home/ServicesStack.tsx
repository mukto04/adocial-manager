"use client";

import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { m, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { SERVICES } from "@/data/siteData";
import { useSiteData } from "@/i18n/site-data";

/*
 * Home services as three tall vertical cards: illustration on top, copy below.
 * Cards slide in from the right one after another when the row enters view.
 * Reduced motion: shown in place, no slide.
 */

type Service = (typeof SERVICES)[number];

function ServiceCard({ s, i }: { s: Service; i: number }) {
  const { HOME_SERVICES } = useSiteData();
  const t = useTranslations("ui.ServicesStack");
  const image = HOME_SERVICES.images[s.id];
  return (
    <Link
      href={HOME_SERVICES.cta.href}
      className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-line bg-paper p-3 text-ink transition-colors duration-300 hover:border-line-strong focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
    >
      <span className="art-well relative block aspect-[4/3] overflow-hidden rounded-[18px] bg-canvas lg:aspect-[5/4]">
        {image && (
          <Image
            src={image}
            alt=""
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            className="object-contain p-8 mix-blend-multiply transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] motion-reduce:transition-none lg:p-10"
          />
        )}
      </span>

      <span className="flex flex-1 flex-col px-3 pt-6 pb-3 lg:px-5 lg:pt-8 lg:pb-5">
        <span className="font-display text-figure-sm leading-none tracking-[-0.05em] text-brand-ink">
          0{i + 1}
        </span>
        <span className="mt-5 block type-h3-compact text-ink">{s.title}</span>
        <span className="mt-3 block type-body text-ink-secondary">{HOME_SERVICES.short[s.id]}</span>
        <span className="mt-5 mb-8 flex flex-wrap gap-2">
          {s.tags.map((t) => (
            <span key={t} className="rounded-full border border-line bg-canvas px-3 py-1.5 type-label text-ink-secondary">
              {t}
            </span>
          ))}
        </span>
        <span className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-5">
          <span className="type-button-sm text-ink">{t("readMore")}</span>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-ink transition-colors duration-300 group-hover:border-brand-strong group-hover:bg-brand-strong dark:hover:bg-brand-deep group-hover:text-white">
            <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
          </span>
        </span>
      </span>
    </Link>
  );
}

export function ServicesStack() {
  const { SERVICES } = useSiteData();
  const reduce = useReducedMotion();
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-5">
      {SERVICES.map((s, i) => (
        <m.div
          key={s.id}
          className="h-full"
          initial={reduce ? false : { opacity: 0, x: 72 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <ServiceCard s={s} i={i} />
        </m.div>
      ))}
    </div>
  );
}
