"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { useTheme, type ThemePreference } from "@/components/providers/ThemeProvider";
import { cn } from "@/lib/utils";

const ORDER: ThemePreference[] = ["light", "dark", "system"];
const ICON = { light: Sun, dark: Moon, system: Monitor } as const;

/** Icon button that cycles Light → Dark → System. */
export function ThemeToggle({ className }: { className?: string }) {
  const t = useTranslations("ui.ThemeToggle");
  const LABEL = { light: t("light"), dark: t("dark"), system: t("system") };
  const { theme, setTheme } = useTheme();
  const next = ORDER[(ORDER.indexOf(theme) + 1) % ORDER.length];
  const Icon = ICON[theme];
  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      aria-label={t("ariaLabel", { name: LABEL[theme], next: LABEL[next] })}
      title={t("title", { name: LABEL[theme] })}
      className={cn(
        "inline-flex h-10 w-10 items-center justify-center rounded-[10px] text-ink transition-colors hover:bg-surface cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
        className,
      )}
    >
      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
    </button>
  );
}
