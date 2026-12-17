"use client";

import { useSiteData } from "@/i18n/site-data";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { SectionHeading } from "@/components/sections/SectionHeading";

export function FaqSection() {
  const { FAQ_INTRO, FAQ_ITEMS } = useSiteData();
  return (
    <section
      id="faq"
      className="w-full bg-paper py-[80px] px-5 md:px-[30px] 2xl:px-0 scroll-mt-12"
    >
      <div className="mx-auto max-w-[1320px] grid grid-cols-1 lg:grid-cols-[424px_1fr] 2xl:grid-cols-[424px_650px] lg:justify-between gap-10 lg:gap-12 items-start">
        <Reveal className="lg:sticky lg:top-24 self-start">
          <SectionHeading align="left" {...FAQ_INTRO} />
        </Reveal>

        <Reveal yOffset={50} delay={0.08}>
          <Accordion type="single" collapsible defaultValue="faq-1" className="flex flex-col gap-6">
            {FAQ_ITEMS.map((item) => (
              <AccordionItem key={item.id} value={item.id}>
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent>{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
