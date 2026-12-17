import { cn } from "@/lib/utils";
import { Reveal, softReveal } from "@/components/motion/MotionPrimitives";

/** Page-width wrapper shared by every home section. */
export function Container({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-[1320px] px-5 md:px-[30px] 2xl:px-0", className)}>
      {children}
    </div>
  );
}

/** Small pill label with a brand dot. */
export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3.5 py-1 type-label-medium text-ink",
        className
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
      {children}
    </p>
  );
}

/**
 * Section label above every section title: small square brand dot plus an
 * uppercase label ("■ INTEGRATIONS"). `tone="dark"` for ink backgrounds.
 */
export function SectionLabel({
  children,
  className,
  tone = "light",
  as: Tag = "p",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "light" | "dark";
  as?: "p" | "span";
}) {
  return (
    <Tag
      className={cn(
        "inline-flex items-center gap-2 type-label-medium uppercase",
        tone === "dark" ? "text-white" : "text-ink",
        className
      )}
    >
      <span
        className={cn("h-2 w-2 shrink-0 rounded-[2px]", tone === "dark" ? "bg-night-tint" : "bg-brand")}
        aria-hidden="true"
      />
      {children}
    </Tag>
  );
}

/**
 * Two-line section heading: first line in ink, second muted. Each line rises
 * in on view (Torque-style split heading). `label` adds a SectionLabel above.
 */
export function SplitHeading({
  lead,
  muted,
  as: Tag = "h2",
  className,
  align = "left",
  soft = false,
  label,
}: {
  lead: string;
  muted: string;
  as?: "h1" | "h2";
  className?: string;
  align?: "left" | "center";
  /** Use the SOFT_REVEAL motion: both lines rise together as one block. */
  soft?: boolean;
  label?: string;
}) {
  const lineMotion = soft ? softReveal : { yOffset: 20, duration: 0.7 };
  if (label) {
    return (
      <div className={cn("flex flex-col", align === "center" ? "items-center" : "items-start", className)}>
        {Tag === "h1" ? (
          <SectionLabel>{label}</SectionLabel>
        ) : (
          <Reveal {...lineMotion}>
            <SectionLabel>{label}</SectionLabel>
          </Reveal>
        )}
        <SplitHeading lead={lead} muted={muted} as={Tag} align={align} soft={soft} className="mt-5" />
      </div>
    );
  }
  if (Tag === "h1") {
    return (
      <h1
        className={cn(
          "type-h2 text-balance text-ink",
          align === "center" && "text-center",
          className
        )}
      >
        <span className="block">{lead}</span>
        <span className="block text-ink-muted">{muted}</span>
      </h1>
    );
  }
  return (
    <Tag
      className={cn(
        "type-h2 text-balance text-ink",
        align === "center" && "text-center",
        className
      )}
    >
      <Reveal as="span" {...lineMotion} className="block">
        {lead}
      </Reveal>
      <Reveal as="span" {...lineMotion} delay={soft ? 0 : 0.08} className="block text-ink-muted">
        {muted}
      </Reveal>
    </Tag>
  );
}
