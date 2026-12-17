"use client";

import Image from "next/image";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { Reveal, softReveal } from "@/components/motion/MotionPrimitives";
import { CloudEdge } from "@/components/home/CloudEdge";
import { Container, SectionLabel } from "@/components/home/primitives";
import { Link } from "@/i18n/navigation";
import { useSiteData } from "@/i18n/site-data";

/**
 * FAQ panel: title + fixed-ratio image on the left, a ruled accordion on the
 * right. Columns are top-aligned and independent, so opening a question never
 * resizes the image. Mobile stacks title, image, then questions.
 */
export function FaqBlock() {
  const { FAQ_ITEMS, HOME } = useSiteData();
  const t = useTranslations("ui.FaqBlock");
  /** The curated subset of questions, in the order listed in HOME.faq.featured. */
  const ITEMS = HOME.faq.featured
    .map((id) => FAQ_ITEMS.find((f) => f.id === id))
    .filter((f): f is (typeof FAQ_ITEMS)[number] => Boolean(f));
  return (
    <section id="faq" className="relative bg-canvas py-20 md:py-28">
      <CloudEdge from="white" to="canvas" />
      <Container className="relative">
        <Reveal
          {...softReveal}
          className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16"
        >
          {/* Left: open title + image on the canvas (no enclosing panel) */}
          <div className="flex flex-col gap-8 lg:self-start">
            <div>
            <SectionLabel>{HOME.faq.eyebrow}</SectionLabel>
            <h2 className="mt-5 type-h2 text-ink">
              {HOME.faq.heading} <span className="block text-ink-muted">{HOME.faq.headingMuted}</span>
            </h2>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] border border-line bg-paper lg:aspect-auto lg:h-[466px]">
              <Image
                src="/images/faq/faq-book.webp"
                alt=""
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-contain p-2"
              />
            </div>
          </div>

          {/* Right: one card per question; the open card turns navy */}
          <div className="flex flex-col lg:self-start">
            <AccordionPrimitive.Root type="single" collapsible defaultValue={ITEMS[0]?.id} className="flex flex-col gap-2.5">
              {ITEMS.map((item) => (
                <AccordionPrimitive.Item
                  key={item.id}
                  value={item.id}
                  className="group rounded-[20px] border border-line bg-paper text-ink transition-colors duration-300 hover:border-line-strong data-[state=open]:border-brand-deep data-[state=open]:bg-brand-deep data-[state=open]:text-white motion-reduce:transition-none"
                >
                  <AccordionPrimitive.Header>
                    <AccordionPrimitive.Trigger className="flex w-full cursor-pointer items-center justify-between gap-6 rounded-[20px] px-6 py-4 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 md:px-7">
                      <span className="type-body-medium text-body-lg!">{item.question}</span>
                      <ChevronDown
                        className="h-5 w-5 shrink-0 text-ink-muted transition-transform duration-300 group-data-[state=open]:rotate-180 group-data-[state=open]:text-white"
                        aria-hidden="true"
                      />
                    </AccordionPrimitive.Trigger>
                  </AccordionPrimitive.Header>
                  <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                    <p className="max-w-[56ch] px-6 pb-5 type-body text-white/75 md:px-7">{item.answer}</p>
                  </AccordionPrimitive.Content>
                </AccordionPrimitive.Item>
              ))}
            </AccordionPrimitive.Root>

            <p className="mt-5 px-1 type-body text-ink-secondary">
              {t("stillHaveQuestions")}{" "}
              <Link
                href="/contact"
                className="inline-flex items-center gap-1 type-body-medium text-brand-ink underline-offset-4 hover:underline"
              >
                {HOME.faq.asideCta}
                <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
              </Link>
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
