"use client";

import { m } from "framer-motion";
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
  const Icon = ICONS[icon] ?? Activity;

  return (
    // Tilt lives on the outer layer and never animates; entrance only fades/lifts once.
    <m.div
      className={cn("proof-chip-tilt", className)}
      style={{ rotate }}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Bob runs as a compositor-only CSS animation (see .proof-chip-bob) so it stays smooth while scrolling. */}
      <div
        style={{ animationDuration: `${6 + delay * 4}s`, animationDelay: `${-delay * 6}s` }}
        className="proof-chip-bob flex items-center gap-3 rounded-2xl border border-line bg-paper p-2.5 pr-4 shadow-[0_18px_40px_-20px_rgba(11,22,51,0.25)]"
      >
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-tint text-brand-ink">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <span className="flex flex-col">
          <span className="type-body-medium leading-tight text-ink">{value}</span>
          <span className="type-caption text-ink-secondary">{label}</span>
        </span>
        <span className="ml-2 rounded-full bg-brand-strong px-2 py-0.5 type-caption font-medium text-white">{tag}</span>
      </div>
    </m.div>
  );
}
