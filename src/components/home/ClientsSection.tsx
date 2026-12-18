"use client";

import { m, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  CodeXml,
  Globe,
  GraduationCap,
  MapPin,
  Rocket,
  ShoppingBag,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import { ArrowBadge, Button } from "@/components/ui/button";
import { CloudEdge } from "@/components/home/CloudEdge";
import { Container, SplitHeading } from "@/components/home/primitives";
import type { ClientIconId, ClientSegment } from "@/data/siteData";
import { Link } from "@/i18n/navigation";
import { useSiteData } from "@/i18n/site-data";

/*
 * "Who we work with": heading on top, then a 3-column grid of illustrated
 * segment cards (art on top, numbered title + copy below). 7 segments + 1 CTA:
 * the CTA spans two columns to close the last desktop row. 2 columns on
 * tablet, single column on phones.
 */

const EASE = [0.22, 1, 0.36, 1] as const;

const ICONS: Record<ClientIconId, LucideIcon> = {
  store: ShoppingBag,
  pin: MapPin,
  rocket: Rocket,
  spark: Sparkles,
  code: CodeXml,
  globe: Globe,
  course: GraduationCap,
};

function ClientCard({ segment, index }: { segment: ClientSegment; index: number }) {
  const Icon = ICONS[segment.icon];
  return (
    <article className="group flex h-full flex-col rounded-[24px] bg-canvas p-3">
      <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-[18px] bg-[radial-gradient(60%_70%_at_50%_45%,var(--brand-tint-soft),transparent)]">
        {segment.image ? (
          <Image
            src={segment.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 380px, (min-width: 768px) 45vw, 90vw"
            className={`object-contain transition-transform duration-500 group-hover:scale-[1.04] ${segment.imageInset === "extra" ? "p-10 md:p-12" : segment.imageInset ? "p-9 md:p-10" : "p-6"}`}
          />
        ) : (
          <span
            aria-hidden="true"
            className="flex h-20 w-20 items-center justify-center rounded-[24px] bg-paper text-brand-ink shadow-[0_16px_32px_-18px_rgba(39,95,235,0.45)] transition-transform duration-500 group-hover:scale-[1.06]"
          >
            <Icon className="h-9 w-9" strokeWidth={1.6} />
          </span>
        )}
      </div>
      <div className="px-3 pt-6 pb-4 md:px-4">
        <h3 className="type-h5 text-ink">
          <span className="me-2 tabular-nums text-ink-muted">{String(index + 1).padStart(2, "0")}</span>
          {segment.title}
        </h3>
        <p className="mt-2 type-body text-ink-secondary">{segment.copy}</p>
      </div>
    </article>
  );
}

function Cell({ index, children, className }: { index: number; children: React.ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <m.li
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: reduce ? 0 : 0.6, delay: reduce ? 0 : (index % 3) * 0.08, ease: EASE }}
      className={className ?? "h-full"}
    >
      {children}
    </m.li>
  );
}

export function ClientsSection() {
  const { CLIENTS, SERVICES_PAGE } = useSiteData();
  return (
    <section aria-labelledby="clients-heading" className="relative bg-paper py-20 md:py-28">
      <CloudEdge from="canvas" to="white" />
      <Container className="relative">
        <div id="clients-heading" className="max-w-[640px]">
          <SplitHeading soft label={CLIENTS.eyebrow} lead={CLIENTS.heading} muted={CLIENTS.headingMuted} />
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-3 md:mt-16 md:grid-cols-2 lg:grid-cols-3 lg:gap-4">
          {CLIENTS.segments.map((s, i) => (
            <Cell key={s.title} index={i}>
              <ClientCard segment={s} index={i} />
            </Cell>
          ))}
          <Cell index={CLIENTS.segments.length} className="h-full lg:col-span-2">
            <div className="grid h-full grid-cols-1 gap-3 rounded-[24px] bg-brand p-3 text-white lg:grid-cols-[1.1fr_1fr]">
              {/* Art panel: matches ClientCard panel below lg; splits right side at 2-col lg+. */}
              <div className="relative aspect-[16/10] overflow-hidden rounded-[18px] bg-paper dark:bg-[radial-gradient(circle_at_45%_32%,rgba(50,130,254,0.16)_0%,var(--bg-canvas)_82%)] lg:order-last lg:aspect-auto lg:min-h-[240px]">
                <Image
                  src="/images/clients/chat-bubbles.webp"
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 360px, (min-width: 768px) 45vw, 90vw"
                  className="object-contain p-5 md:p-6 lg:p-8"
                />
              </div>
              <div className="flex flex-col px-4 pt-3 pb-4 lg:justify-center lg:px-7 lg:py-7">
                <p className="type-h3 text-white lg:max-w-[16ch]">{SERVICES_PAGE.clientsCta.title}</p>
                <p className="mt-3 max-w-[44ch] type-body text-white/90">{SERVICES_PAGE.clientsCta.text}</p>
                <Button asChild variant="white" badge="start" className="mt-8 focus-visible:ring-white focus-visible:ring-offset-brand">
                  <Link href="/contact">
                    <ArrowBadge className="bg-brand text-white">
                      <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
                    </ArrowBadge>
                    {SERVICES_PAGE.cta}
                  </Link>
                </Button>
              </div>
            </div>
          </Cell>
        </ul>
      </Container>
    </section>
  );
}
