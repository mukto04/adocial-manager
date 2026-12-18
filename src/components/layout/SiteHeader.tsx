"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { ArrowUpRight, Mail } from "lucide-react";
import { MenuPreview } from "@/components/layout/MenuPreview";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { useSiteData } from "@/i18n/site-data";
import { cn } from "@/lib/utils";

/*
 * Compact centred bar: mark left, wordmark centre, menu toggle right.
 * Opening the menu morphs the bar itself: it widens, then grows downward to
 * reveal links, a call-to-action card and a meta row. CSS transitions only
 * (max-width, padding, grid rows, opacity/transform), so it reverses cleanly.
 */

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

function MenuGlyph({ open }: { open: boolean }) {
  const bar = cn("absolute left-0 h-[1.5px] w-full rounded-full bg-ink duration-300", EASE);
  return (
    <span aria-hidden="true" className="relative block h-4 w-[22px]">
      {/* Three bars; outer two cross into an X, middle one collapses. */}
      <span className={cn(bar, "transition-[top,transform]", open ? "top-[7px] rotate-45" : "top-[1px]")} />
      <span className={cn(bar, "top-[7px] transition-[opacity,transform]", open ? "scale-x-0 opacity-0" : "scale-x-100 opacity-100")} />
      <span className={cn(bar, "transition-[top,transform]", open ? "top-[7px] -rotate-45" : "top-[13px]")} />
    </span>
  );
}

export function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const t = useTranslations("ui.SiteHeader");
  const { CONTACT, MOBILE_DRAWER_LINKS, SITE_META } = useSiteData();
  const [open, setOpen] = useState(false);
  // Menu preview images load on first intent (hover/focus/open), not on every page load.
  const [previewReady, setPreviewReady] = useState(false);
  const warm = () => setPreviewReady(true);
  const pathname = usePathname();
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  // Link whose preview card is shown; null = the current page's.
  const [preview, setPreview] = useState<string | null>(null);
  // Menu highlight: measured position of the lit row inside the list.
  const listRef = useRef<HTMLUListElement>(null);
  const [hl, setHl] = useState<{ top: number; height: number } | null>(null);
  const litHref = preview ?? pathname;
  useLayoutEffect(() => {
    const measure = () => {
      const row = listRef.current?.querySelector<HTMLElement>(`a[data-href="${litHref}"]`);
      // Measure the <li>: it is transformed by the reveal, so it is the link's offsetParent.
      const li = row?.closest("li");
      setHl(li ? { top: li.offsetTop, height: li.offsetHeight } : null);
    };
    measure();
    // The list resizes while the bar widens (and on viewport changes), so keep the pill in sync.
    const list = listRef.current;
    if (!list) return;
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, [litHref, open]);
  const close = () => setOpen(false);

  // Close on route change.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Each time the menu opens, start from the current page's preview.
  useEffect(() => {
    if (open) setPreview(null);
  }, [open]);

  // While open: lock page scroll (SmoothScroll pauses Lenis on this attribute),
  // close on Escape, keep Tab focus inside the panel.
  useEffect(() => {
    if (!open) return;
    const body = document.body;
    const prevOverflow = body.style.overflow;
    body.style.overflow = "hidden";
    body.setAttribute("data-scroll-locked", "1");

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const items = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href]:not([tabindex="-1"]), button:not([disabled])',
      );
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);

    return () => {
      body.style.overflow = prevOverflow;
      body.removeAttribute("data-scroll-locked");
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Body content fades/rises in after the bar has started opening; leaves fast.
  const reveal = (delay: number) => ({
    className: cn(
      "transition-[opacity,transform] motion-reduce:transition-none",
      EASE,
      open ? "opacity-100 translate-y-0 duration-500" : "opacity-0 translate-y-2 duration-150",
    ),
    style: { transitionDelay: open ? `${delay}ms` : "0ms" },
  });

  return (
    <header
      className={cn(
        "w-full z-[100]",
        // Fixed bar is out of flow; reserve its height on non-overlay pages.
        overlay ? "absolute top-0 left-0 right-0" : "relative h-[84px] md:h-[96px]",
      )}
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={close}
        className={cn(
          "fixed inset-0 z-[90] bg-night/45 transition-opacity duration-500",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />

      <div className="fixed inset-x-0 top-0 z-[100] px-3 pt-3 md:pt-5 pointer-events-none">
        <div
          ref={panelRef}
          role={open ? "dialog" : undefined}
          aria-modal={open || undefined}
          aria-label={open ? t("siteNavigation") : undefined}
          className={cn(
            "pointer-events-auto mx-auto w-full border bg-paper transition-[max-width,padding,border-radius,box-shadow,border-color,background-color] duration-[650ms] motion-reduce:transition-none",
            EASE,
            open
              ? "max-w-[1120px] max-h-[calc(100svh-24px)] overflow-y-auto overscroll-contain rounded-[20px] border-transparent p-5 md:p-7 shadow-[0_40px_80px_-30px_rgba(11,22,51,0.45)]"
              : "max-w-[400px] rounded-[16px] border-line bg-paper/90 px-4 py-1.5 backdrop-blur-md shadow-[0_12px_32px_-20px_rgba(11,22,51,0.35)]",
          )}
        >
          {/* Top row: stays put, stretches with the bar */}
          <div className="grid grid-cols-[1fr_auto_1fr] items-center">
            <Link
              href="/"
              aria-label={t("home")}
              onClick={close}
              className="justify-self-start inline-flex items-center rounded-lg"
            >
              <Image
                src="/images/logo/favicon.png"
                alt=""
                width={100}
                height={84}
                priority
                className="h-7 w-auto object-contain"
              />
            </Link>
            <Link href="/" tabIndex={-1} aria-hidden="true" onClick={close}>
              <Image
                src="/images/logo/logo.png"
                alt=""
                width={300}
                height={78}
                priority
                className="h-[26px] md:h-7 w-auto object-contain dark:brightness-[1.35]"
              />
            </Link>
            <div className="justify-self-end -me-2 flex items-center gap-0.5">
            <ThemeToggle />
            <button
              ref={toggleRef}
              type="button"
              onClick={() => {
                warm();
                setOpen((v) => !v);
              }}
              onPointerEnter={warm}
              onFocus={warm}
              aria-label={open ? t("closeMenu") : t("openMenu")}
              aria-expanded={open}
              aria-controls="site-menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] text-ink transition-colors hover:bg-surface cursor-pointer"
            >
              <MenuGlyph open={open} />
            </button>
            </div>
          </div>

          {/* Expanding body: grid-rows 0fr → 1fr animates to content height */}
          <div
            className={cn(
              "grid transition-[grid-template-rows] duration-[650ms] motion-reduce:transition-none",
              EASE,
              open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
            )}
          >
            <div id="site-menu" inert={!open} className="-mx-4 min-h-0 overflow-hidden px-4">
              <div className="grid gap-8 pt-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:gap-12 md:pt-10">
                {/*
                 * One row is highlighted at a time (hovered/focused link, else the
                 * current page): it sits on a soft pill with an arrow; the others
                 * step back to muted ink. No dividers.
                 */}
                <nav aria-label={t("primaryNavigation")}>
                  <ul ref={listRef} className="relative -mx-1 flex flex-col gap-1 md:-mx-4">
                    {/* One shared concentric pill + circle arrow that glides to the lit row. */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute inset-x-0 top-0 flex items-center justify-end rounded-full bg-canvas pe-1.5 transition-[transform,height,opacity] duration-500 motion-reduce:transition-none",
                        EASE,
                        hl ? "opacity-100" : "opacity-0",
                      )}
                      style={hl ? { transform: `translateY(${hl.top}px)`, height: hl.height } : undefined}
                    >
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-strong text-white md:h-10 md:w-10">
                        <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
                      </span>
                    </span>
                    {MOBILE_DRAWER_LINKS.map((item, i) => {
                      const active = pathname === item.href;
                      const lit = litHref === item.href;
                      const r = reveal(220 + i * 45);
                      return (
                        <li key={item.label} className={r.className} style={r.style}>
                          <Link
                            href={item.href}
                            onClick={close}
                            onMouseEnter={() => setPreview(item.href)}
                            onFocus={() => setPreview(item.href)}
                            aria-current={active ? "page" : undefined}
                            data-href={item.href}
                            className="relative flex items-center gap-4 rounded-full py-2.5 ps-4 pe-14 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                          >
                            <span
                              className={cn(
                                "flex-1 whitespace-nowrap type-h5 transition-[color,transform] duration-300 motion-reduce:transition-none",
                                EASE,
                                lit ? "text-ink" : "text-ink-muted",
                              )}
                            >
                              {item.label}
                              {active && (
                                <span className="ms-3 inline-block h-2 w-2 -translate-y-1 rounded-full bg-brand align-middle" aria-hidden="true" />
                              )}
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </nav>

                <div {...reveal(300)} className={cn(reveal(300).className, "hidden h-full md:block")}>
                  {(previewReady || open) && <MenuPreview activeHref={preview ?? pathname} onNavigate={close} />}
                </div>
              </div>

              <div
                {...reveal(420)}
                className={cn(
                  reveal(420).className,
                  "mt-6 grid gap-4 border-t border-line pt-5 md:mt-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:items-center md:gap-12 md:pt-6",
                )}
              >
                <span className="type-accent-sm text-ink-secondary">{SITE_META.tagline}</span>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="inline-flex items-center gap-2 rounded-full border border-line bg-canvas px-3.5 py-2 type-label-medium text-ink transition-colors hover:border-brand/40 hover:text-brand-ink"
                  >
                    <Mail className="h-3.5 w-3.5 text-brand-ink" aria-hidden="true" />
                    {CONTACT.email}
                  </a>
                  <Link
                    href="/contact"
                    onClick={close}
                    className="inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-2 type-label-medium text-white shadow-[0_10px_24px_-12px_rgba(39,95,235,0.65)] transition-colors hover:bg-brand-strong"
                  >
                    {t("letsTalk")}
                    <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
