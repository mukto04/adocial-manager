"use client";

import * as React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { cn } from "@/lib/utils";

const Accordion = AccordionPrimitive.Root;

const AccordionItem = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>
>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Item
    ref={ref}
    className={cn(
      "group/faq relative rounded-[20px] overflow-hidden bg-paper border border-line transition-colors duration-300 data-[state=open]:bg-surface data-[state=open]:border-line-strong",
      className
    )}
    {...props}
  />
));
AccordionItem.displayName = "AccordionItem";

const AccordionTrigger = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Header className="flex w-full">
    <AccordionPrimitive.Trigger
      ref={ref}
      className={cn(
        "relative z-10 flex flex-1 items-center justify-between gap-4 p-6 text-start cursor-pointer transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-[20px]",
        className
      )}
      {...props}
    >
      <span className="type-h5 text-ink">
        {children}
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "relative flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full transition-all duration-300",
          "bg-paper border border-line-strong text-ink",
          "group-data-[state=open]/faq:bg-brand-strong group-data-[state=open]/faq:border-brand-strong group-data-[state=open]/faq:text-white"
        )}
      >
        <span className="block w-3.5 h-[1.75px] bg-current rounded-full" />
        <span className="absolute block w-[1.75px] h-3.5 bg-current rounded-full transition-transform duration-300 group-data-[state=open]/faq:scale-y-0" />
      </span>
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
));
AccordionTrigger.displayName = AccordionPrimitive.Trigger.displayName;

const AccordionContent = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Content
    ref={ref}
    className="relative z-10 overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
    {...props}
  >
    <div
      className={cn(
        "px-6 pb-6 pt-0 type-body text-ink-secondary max-w-[560px]",
        className
      )}
    >
      {children}
    </div>
  </AccordionPrimitive.Content>
));
AccordionContent.displayName = AccordionPrimitive.Content.displayName;

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
