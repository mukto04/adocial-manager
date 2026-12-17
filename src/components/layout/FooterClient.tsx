"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useTranslations } from "next-intl";

/** Live studio time (London). Renders a stable placeholder until mounted to avoid hydration drift. */
export function StudioClock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Europe/London",
      timeZoneName: "short",
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="tabular-nums" suppressHydrationWarning>
      {time ?? "--:--"}
    </span>
  );
}

export function BackToTop() {
  const t = useTranslations("ui.FooterClient");
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="group inline-flex items-center gap-3 type-body-sm text-ink-secondary transition-colors hover:text-ink"
    >
      {t("backToTop")}
      <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-line-strong transition-colors duration-300 group-hover:border-ink group-hover:bg-night group-hover:text-white">
        <ArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden="true" />
      </span>
    </button>
  );
}
