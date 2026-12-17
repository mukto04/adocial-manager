import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center justify-center transition-colors focus:outline-none",
  {
    variants: {
      variant: {
        pill: "gap-2 bg-white border border-line rounded-full px-4 py-1.5 type-label-medium text-brand-strong",
        step: "bg-brand-strong text-white type-step rounded-[6px] px-2.5 py-1.5",
        tag: "bg-surface border border-line rounded-full px-3.5 py-1 type-label text-ink-secondary",
      },
    },
    defaultVariants: {
      variant: "pill",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
