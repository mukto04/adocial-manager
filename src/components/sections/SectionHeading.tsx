import { cn } from "@/lib/utils";
import { SectionLabel } from "@/components/home/primitives";

interface SectionHeadingProps {
  eyebrow: string;
  heading: string;
  headingAccent?: string;
  copy?: string;
  align?: "center" | "left";
  as?: "h1" | "h2";
  className?: string;
}

/**
 * Eyebrow pill + two-line heading (second line in logo blue) + supporting copy.
 * The accent line is always rendered at heading size (>=36px), so #275FEB
 * (5.35:1 on white) meets WCAG AAA for large text.
 */
export function SectionHeading({
  eyebrow,
  heading,
  headingAccent,
  copy,
  align = "center",
  as: Tag = "h2",
  className,
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div
      className={cn(
        "flex flex-col",
        centered ? "items-center text-center" : "items-start text-start",
        className
      )}
    >
      <SectionLabel>{eyebrow}</SectionLabel>
      <Tag className={cn("mt-3 max-w-[640px] text-ink", Tag === "h1" ? "type-display" : "type-h2")}>
        {heading}
        {headingAccent && (
          <>
            <br />
            <span className="text-accent-large">{headingAccent}</span>
          </>
        )}
      </Tag>
      {copy && (
        <p className={cn("mt-4 max-w-[560px] type-body text-ink-secondary", centered && "mx-auto")}>
          {copy}
        </p>
      )}
    </div>
  );
}
