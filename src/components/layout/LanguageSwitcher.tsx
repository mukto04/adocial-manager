"use client";

import { useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Globe } from "lucide-react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { LOCALES, LOCALE_NAMES, type Locale } from "@/i18n/locales";
import { cn } from "@/lib/utils";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

/**
 * Custom shadcn/Radix locale picker: pill trigger styled via `.adocial-tear-lang`
 * (overriding `.tpf` button reset) with a scrollable 20-language menu.
 */
export function LanguageSwitcher({ className }: { className?: string }) {
  const locale = useLocale();
  const t = useTranslations("ui.LanguageSwitcher");
  const router = useRouter();
  const pathname = usePathname();
  const [pending, startTransition] = useTransition();

  return (
    <Select
      value={locale}
      disabled={pending}
      onValueChange={(next) => {
        const query = window.location.search;
        startTransition(() => {
          router.replace(`${pathname}${query}`, { locale: next as Locale, scroll: false });
        });
      }}
    >
      <SelectTrigger
        aria-label={t("label")}
        className={cn(
          "adocial-tear-lang h-auto w-fit justify-center gap-2 text-inherit focus:outline-none focus:ring-2 focus:ring-current/25",
          pending && "opacity-60",
          className,
        )}
      >
        <Globe className="h-[1.05em] w-[1.05em] shrink-0 opacity-85" aria-hidden="true" />
        <SelectValue>{LOCALE_NAMES[locale as Locale] ?? locale}</SelectValue>
      </SelectTrigger>

      <SelectContent
        side="top"
        align="center"
        sideOffset={10}
        collisionPadding={16}
        className="max-h-[min(22rem,60svh)] min-w-[13.5rem] w-max max-w-[calc(100vw-2rem)] rounded-2xl border border-line bg-paper/95 text-ink shadow-[0_24px_56px_-16px_rgba(11,22,51,0.5)] backdrop-blur-xl sm:min-w-[15rem]"
      >
        <div className="flex items-center justify-between border-b border-line px-3.5 py-2.5 type-caption uppercase tracking-[0.08em] text-ink-muted">
          <span>{t("label")}</span>
          <span className="tabular-nums text-ink-secondary">{LOCALES.length}</span>
        </div>
        {LOCALES.map((l) => (
          <SelectItem
            key={l}
            value={l}
            lang={l}
            className="min-h-[44px] rounded-xl py-2.5 ps-3.5 pe-9 type-body-medium text-ink transition-colors focus:bg-brand-tint-soft focus:text-brand-ink data-[state=checked]:bg-brand-tint-soft/75 data-[state=checked]:text-brand-ink"
          >
            {LOCALE_NAMES[l]}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
