"use client";

import { useCallback, useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { RotateCw, WifiOff } from "lucide-react";
import { SectionLabel } from "@/components/home/primitives";
import { ArrowBadge, Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Status = "idle" | "checking" | "stillOffline" | "restored";

export function OfflineView() {
  const t = useTranslations("ui.OfflineView");
  const [status, setStatus] = useState<Status>("idle");

  const reloadPage = useCallback(() => {
    setStatus("restored");
    window.location.reload();
  }, []);

  useEffect(() => {
    const onOnline = () => reloadPage();
    window.addEventListener("online", onOnline);
    return () => window.removeEventListener("online", onOnline);
  }, [reloadPage]);

  const handleRetry = async () => {
    if (status === "checking" || status === "restored") return;
    setStatus("checking");

    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 3500);

    try {
      const res = await fetch(window.location.href, {
        method: "HEAD",
        cache: "no-store",
        signal: controller.signal,
      });
      if (res.ok) {
        reloadPage();
        return;
      }
    } catch {
      // Network still unavailable.
    } finally {
      window.clearTimeout(timer);
    }

    setStatus("stillOffline");
  };

  const checking = status === "checking";

  return (
    <main className="flex min-h-svh w-full items-center justify-center bg-canvas px-5 py-12 text-ink">
      <section
        aria-labelledby="offline-heading"
        className="w-full max-w-[460px] rounded-[24px] border border-line bg-paper p-8 text-center shadow-[0_24px_60px_-28px_rgba(11,22,51,0.14)] dark:shadow-[0_30px_60px_-28px_rgba(0,0,0,0.85)] sm:p-10"
      >
        <div
          aria-hidden="true"
          className="mx-auto flex h-14 w-14 items-center justify-center rounded-[16px] border border-brand/20 bg-brand-tint-soft text-brand-ink"
        >
          <WifiOff className="h-6 w-6" strokeWidth={1.75} />
        </div>

        <SectionLabel className="mt-6 justify-center">{t("eyebrow")}</SectionLabel>

        <h1 id="offline-heading" className="mt-3 type-h2 text-ink">
          {t("heading")}
        </h1>

        <p className="mx-auto mt-3 max-w-[36ch] type-body text-ink-secondary">
          {t("copy")}
        </p>

        <div className="mt-8 flex justify-center">
          <Button
            type="button"
            variant="pill"
            badge="start"
            onClick={handleRetry}
            disabled={checking || status === "restored"}
          >
            <ArrowBadge>
              <RotateCw
                className={cn(
                  "h-4 w-4 transition-transform duration-500 motion-reduce:transition-none",
                  checking ? "animate-spin motion-reduce:animate-none" : "group-hover:rotate-90"
                )}
                aria-hidden="true"
              />
            </ArrowBadge>
            <span>{checking ? t("checking") : t("retry")}</span>
          </Button>
        </div>

        <p
          role="status"
          aria-live="polite"
          className="mt-4 min-h-[1.3em] type-small text-ink-muted"
        >
          {status === "stillOffline" ? t("stillOffline") : status === "restored" ? t("restored") : ""}
        </p>
      </section>
    </main>
  );
}
