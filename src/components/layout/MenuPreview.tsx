import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { ArrowIcon } from "@/components/ui/button";
import { useSiteData } from "@/i18n/site-data";
import { cn } from "@/lib/utils";

/*
 * Right-hand card in the open menu. All previews are stacked in one box and
 * cross-fade; the hovered/focused link decides which one is visible.
 * Each card: the page's illustration as a full preview, with a compact caption bar below.
 */

const TONE = {
  deep: "bg-brand-deep",
  ink: "bg-night",
  strong: "bg-brand-strong",
} as const;

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

export function MenuPreview({
  activeHref,
  onNavigate,
}: {
  activeHref: string;
  onNavigate: () => void;
}) {
  const { MENU_PREVIEWS } = useSiteData();
  const entries = Object.entries(MENU_PREVIEWS);
  const current = MENU_PREVIEWS[activeHref] ? activeHref : "/";

  return (
    <div className="relative h-full min-h-[300px] overflow-hidden rounded-[18px] border border-line">
      {entries.map(([key, p]) => {
        const shown = key === current;
        return (
          <Link
            key={key}
            href={p.href}
            onClick={onNavigate}
            tabIndex={shown ? undefined : -1}
            aria-hidden={shown ? undefined : true}
            className={cn(
              "group absolute inset-0 flex flex-col transition-opacity duration-500",
              EASE,
              shown ? "opacity-100" : "pointer-events-none opacity-0",
            )}
          >
            {/* Full-bleed preview of the page's illustration */}
            <span
              aria-hidden="true"
              className="relative min-h-0 flex-1 overflow-hidden"
              style={{ backgroundColor: p.imageBg }}
            >
              <Image
                src={p.image}
                alt=""
                fill
                sizes="(min-width: 768px) 560px, 100vw"
                className={cn(
                  "transition-transform duration-700 group-hover:scale-[1.03]",
                  p.fit === "cover" ? "object-cover" : "object-contain",
                  EASE,
                  shown ? "scale-100" : "scale-[1.05]",
                )}
              />
            </span>

            {/* Compact caption bar */}
            <span
              className={cn(
                "flex items-center justify-between gap-4 px-5 py-4 text-white md:px-6",
                TONE[p.tone],
              )}
            >
              <span className="min-w-0">
                <span className="block type-body-medium text-white">{p.title}</span>
                <span className="mt-0.5 block type-label text-white/80">{p.cta}</span>
              </span>
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-paper text-ink transition-transform duration-300 group-hover:translate-x-0.5">
                <ArrowIcon />
              </span>
            </span>
          </Link>
        );
      })}
    </div>
  );
}
