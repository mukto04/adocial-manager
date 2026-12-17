"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Activity, CreditCard, FileText, Lock, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const ICONS: Record<string, LucideIcon> = {
  signal: Activity,
  report: FileText,
  lock: Lock,
  card: CreditCard,
};

/** Tilted stat card that bobs gently in place. */
export function ProofChip({
  icon,
  value,
  label,
  tag,
  rotate,
  delay = 0,
  className,
}: {
  icon: string;
  value: string;
  label: string;
  tag: string;
  rotate: number;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const Icon = ICONS[icon] ?? Activity;

  return (
    <motion.div
      className={cn("will-change-transform", className)}
      initial={{ opacity: 0, y: 24, rotate }}
      whileInView={{ opacity: 1, y: 0, rotate }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        animate={reduce ? undefined : { y: [0, -10, 0] }}
        transition={{ duration: 5 + delay * 2, repeat: Infinity, ease: "easeInOut", delay }}
        className="flex items-center gap-3 rounded-2xl border border-line bg-white p-2.5 pr-4 shadow-[0_18px_40px_-20px_rgba(11,22,51,0.25)]"
      >
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-tint text-brand-strong">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <span className="flex flex-col">
          <span className="type-body-medium leading-tight text-ink">{value}</span>
          <span className="type-caption text-ink-secondary">{label}</span>
        </span>
        <span className="ml-2 rounded-full bg-brand-strong px-2 py-0.5 type-caption font-medium text-white">{tag}</span>
      </motion.div>
    </motion.div>
  );
}
