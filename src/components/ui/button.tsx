import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/*
 * One size for every button on the site: 48px tall, full pill, 24px side
 * padding, `type-button-sm` label. Variants change colour only. Don't override
 * height, radius or type at the call site; width (`w-full`) is fine.
 */
const buttonVariants = cva(
  "group inline-flex h-12 w-fit shrink-0 items-center justify-center gap-3 rounded-full border px-6 type-button-sm whitespace-nowrap transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-background active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-brand-strong border-brand-strong text-white hover:bg-brand-deep hover:border-brand-deep dark:bg-[#1e5ae8] dark:border-[#1e5ae8] dark:hover:bg-[#1749c4] dark:hover:border-[#1749c4] shadow-[0_10px_30px_-12px_rgba(26,69,184,0.55)]",
        secondary:
          "bg-paper border-line-strong text-ink hover:border-brand-strong hover:text-brand-ink",
        // Brand pill, usually with a white <ArrowBadge />.
        pill:
          "bg-brand border-brand text-white shadow-[0_12px_28px_-12px_rgba(39,95,235,0.6)] hover:bg-brand-strong dark:bg-[#1e5ae8] dark:border-[#1e5ae8] dark:hover:bg-[#1749c4] hover:border-brand-strong dark:hover:border-[#1749c4]",
        // Soft tinted pill with a brand border and trailing arrow.
        "pill-outline":
          "bg-brand-tint-soft border-2 border-brand text-brand-ink hover:bg-brand-tint",
        ink: "bg-night border-night text-white hover:bg-brand-strong hover:border-brand-strong dark:bg-transparent dark:border-brand dark:text-brand-ink dark:hover:bg-brand-tint dark:hover:border-brand-deep dark:hover:text-white",
        // For dark or brand-coloured surfaces.
        white: "bg-paper border-paper text-ink hover:bg-brand-tint hover:border-brand-tint dark:bg-white dark:border-white dark:text-zinc-950 dark:hover:bg-zinc-200 dark:hover:border-zinc-200",
        // Text only; same box so it lines up with its neighbours.
        ghost: "border-transparent text-ink",
      },
      // Side that holds a round badge: tighter padding so it sits concentric.
      badge: {
        start: "ps-1.5",
        end: "pe-1.5",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  }
);

export function ArrowIcon({
  direction = "right",
  className,
}: {
  direction?: "right" | "left";
  className?: string;
}) {
  const isLeft = direction === "left";
  return (
    <span
      className={cn(
        "relative inline-flex w-4 h-4 overflow-hidden items-center justify-center shrink-0 rtl:-scale-x-100",
        className
      )}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={cn(
          "w-4 h-4 transition-transform duration-300 ease-out",
          isLeft
            ? "rotate-180 group-hover:-translate-x-5"
            : "group-hover:translate-x-5"
        )}
      >
        <path
          d="M13.75 6.75L19.25 12L13.75 17.25"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M19 12H4.75"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={cn(
          "w-4 h-4 absolute transition-transform duration-300 ease-out",
          isLeft
            ? "rotate-180 translate-x-5 group-hover:translate-x-0"
            : "-translate-x-5 group-hover:translate-x-0"
        )}
      >
        <path
          d="M13.75 6.75L19.25 12L13.75 17.25"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M19 12H4.75"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

/** Round 36px badge (arrow by default); pair with the `badge` prop on Button. */
export function ArrowBadge({ className, children }: { className?: string; children?: React.ReactNode }) {
  return (
    <span
      className={cn(
        "flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-paper text-brand transition-transform duration-300 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5",
        className
      )}
      aria-hidden="true"
    >
      {children ?? <ArrowIcon />}
    </span>
  );
}

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, badge, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, badge, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
