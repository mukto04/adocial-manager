"use client";

import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, useTransition } from "react";
import { createPortal } from "react-dom";
import { useLocale, useTranslations } from "next-intl";
import { Check, ChevronDown, Globe, Search, X } from "lucide-react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { LOCALES, LOCALE_NAMES, type Locale } from "@/i18n/locales";
import { cn } from "@/lib/utils";

/** Labels shown in the picker (English for every locale). */
const ENGLISH_NAMES: Record<Locale, string> = {
  en: "English",
  es: "Spanish",
  de: "German",
  ja: "Japanese",
  fr: "French",
  pt: "Portuguese",
  ru: "Russian",
  it: "Italian",
  nl: "Dutch",
  pl: "Polish",
  tr: "Turkish",
  id: "Indonesian",
  zh: "Chinese",
  fa: "Persian",
  cs: "Czech",
  vi: "Vietnamese",
  ko: "Korean",
  ar: "Arabic",
  uk: "Ukrainian",
  hu: "Hungarian",
};

/** Extra search terms beyond the English label and code. */
const ALIASES: Partial<Record<Locale, string>> = { fa: "Farsi" };

/** Lowercase, accent-free, so "espanol" matches "Español". */
const fold = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

const PANEL_GAP = 10;
const VIEW_PAD = 16;

/**
 * Locale picker for the footer: pill trigger (styled by `.adocial-tear-lang`)
 * opening a searchable panel above it. One column on phones, two on sm+.
 * Rendered in a portal with fixed positioning so the footer's clipping can't cut it.
 */
export function LanguageSwitcher({ className }: { className?: string }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("ui.LanguageSwitcher");
  const router = useRouter();
  const pathname = usePathname();
  const [pending, startTransition] = useTransition();

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [pos, setPos] = useState<{ left: number; bottom: number; width: number } | null>(null);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const listId = useId();

  const results = useMemo(() => {
    const q = fold(query.trim());
    if (!q) return [...LOCALES];
    return LOCALES.filter((l) => [ENGLISH_NAMES[l], LOCALE_NAMES[l], ALIASES[l] ?? "", l].some((s) => fold(s).includes(q)));
  }, [query]);

  const place = useCallback(() => {
    const r = triggerRef.current?.getBoundingClientRect();
    if (!r) return;
    const width = Math.min(window.innerWidth >= 640 ? 448 : 288, window.innerWidth - VIEW_PAD * 2);
    const center = r.left + r.width / 2;
    const left = Math.max(VIEW_PAD, Math.min(center - width / 2, window.innerWidth - VIEW_PAD - width));
    setPos({ left, bottom: window.innerHeight - r.top + PANEL_GAP, width });
  }, []);

  const close = useCallback((refocus = true) => {
    setOpen(false);
    setQuery("");
    if (refocus) triggerRef.current?.focus();
  }, []);

  const choose = (next: Locale) => {
    close();
    if (next === locale) return;
    const search = window.location.search;
    startTransition(() => {
      router.replace(`${pathname}${search}`, { locale: next, scroll: false });
    });
  };

  useLayoutEffect(() => {
    if (!open) return;
    place();
    setActive(Math.max(0, LOCALES.indexOf(locale)));
    // Focus search for keyboard/mouse users; on touch it would pop the keyboard over the list.
    if (window.matchMedia("(pointer: fine)").matches) inputRef.current?.focus({ preventScroll: true });
    else panelRef.current?.focus({ preventScroll: true });
  }, [open, place, locale]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (!panelRef.current?.contains(target) && !triggerRef.current?.contains(target)) close(false);
    };
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => {
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
    };
  }, [open, place, close]);

  // Keep the keyboard-highlighted option in view.
  useEffect(() => {
    if (!open) return;
    listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const cols = window.innerWidth >= 640 ? 2 : 1;
    const last = results.length - 1;
    const move = (n: number) => {
      e.preventDefault();
      setActive((a) => Math.max(0, Math.min(last, a + n)));
    };
    switch (e.key) {
      case "ArrowDown":
        return move(cols);
      case "ArrowUp":
        return move(-cols);
      case "ArrowRight":
        if (cols > 1 && e.target !== inputRef.current) return move(1);
        return;
      case "ArrowLeft":
        if (cols > 1 && e.target !== inputRef.current) return move(-1);
        return;
      case "Home":
        if (e.target === inputRef.current) return;
        e.preventDefault();
        return setActive(0);
      case "End":
        if (e.target === inputRef.current) return;
        e.preventDefault();
        return setActive(last);
      case "Enter":
        e.preventDefault();
        if (results[active]) choose(results[active]);
        return;
      case "Escape":
        e.preventDefault();
        return close();
      case "Tab":
        return close(false);
    }
  };

  const optionId = (i: number) => `${listId}-opt-${i}`;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-label={t("label")}
        aria-haspopup="dialog"
        aria-expanded={open}
        data-state={open ? "open" : "closed"}
        disabled={pending}
        onClick={() => (open ? close() : setOpen(true))}
        className={cn(
          "adocial-tear-lang inline-flex h-auto w-fit cursor-pointer items-center justify-center gap-2 text-inherit focus:outline-none focus-visible:ring-2 focus-visible:ring-current/25",
          pending && "opacity-60",
          className,
        )}
      >
        <Globe className="h-[1.05em] w-[1.05em] shrink-0 opacity-85" aria-hidden="true" />
        <span>{ENGLISH_NAMES[locale] ?? locale}</span>
        <ChevronDown
          className={cn("h-4 w-4 shrink-0 opacity-70 transition-transform duration-200", open && "rotate-180")}
          aria-hidden="true"
        />
      </button>

      {open &&
        pos &&
        createPortal(
          <div
            ref={panelRef}
            role="dialog"
            tabIndex={-1}
            aria-label={t("label")}
            onKeyDown={onKeyDown}
            style={{ left: pos.left, bottom: pos.bottom, width: pos.width }}
            className="lang-panel-in fixed outline-none z-[200] flex max-h-[min(30rem,calc(100svh-6rem))] flex-col overflow-hidden rounded-2xl border border-line bg-paper text-ink shadow-[0_24px_56px_-16px_rgba(11,22,51,0.45)] dark:shadow-[0_24px_56px_-16px_rgba(0,0,0,0.85)]"
          >
            {/* Italic serif accent, same voice as the footer's "services" / "company" headings. */}
            <div className="flex items-baseline justify-between px-4 pt-3 pb-2.5 type-accent-sm text-ink">
              <span>{t("label")}</span>
              <span className="tabular-nums text-ink-muted">{results.length}</span>
            </div>

            <div className="px-3 pb-3">
              <label className="relative flex items-center">
                <Search className="pointer-events-none absolute start-3 h-4 w-4 text-ink-muted" aria-hidden="true" />
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActive(0);
                  }}
                  placeholder={t("search")}
                  aria-label={t("search")}
                  role="combobox"
                  aria-expanded="true"
                  aria-controls={listId}
                  aria-activedescendant={results.length ? optionId(active) : undefined}
                  autoComplete="off"
                  spellCheck={false}
                  className="h-10 w-full rounded-xl border border-line bg-canvas ps-9 pe-9 type-body-sm text-ink outline-none transition-colors placeholder:text-ink-muted focus:border-brand dark:bg-surface-strong [&::-webkit-search-cancel-button]:hidden"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      inputRef.current?.focus();
                    }}
                    aria-label={t("clear")}
                    className="absolute end-2 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-line hover:text-ink"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </label>
            </div>

            <div className="h-px bg-line" aria-hidden="true" />

            {results.length ? (
              <ul
                ref={listRef}
                id={listId}
                role="listbox"
                aria-label={t("label")}
                className="grid min-h-0 grid-cols-1 gap-1 overflow-y-auto overscroll-contain p-2 [scrollbar-width:thin] sm:grid-cols-2"
              >
                {results.map((l, i) => {
                  const selected = l === locale;
                  const highlighted = i === active;
                  return (
                    <li
                      key={l}
                      id={optionId(i)}
                      role="option"
                      aria-selected={selected}
                      data-index={i}
                      onPointerMove={() => setActive(i)}
                      onClick={() => choose(l)}
                      className={cn(
                        "flex min-h-[44px] cursor-pointer select-none items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 type-body-medium transition-colors",
                        selected ? "bg-brand-tint text-brand-ink" : highlighted ? "bg-canvas text-ink dark:bg-surface-strong" : "text-ink-secondary",
                        selected && highlighted && "bg-brand-tint/80",
                      )}
                    >
                      <span className="truncate">{ENGLISH_NAMES[l]}</span>
                      {selected && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="px-4 py-8 text-center type-body-sm text-ink-muted">{t("empty")}</p>
            )}
          </div>,
          document.body,
        )}
    </>
  );
}
