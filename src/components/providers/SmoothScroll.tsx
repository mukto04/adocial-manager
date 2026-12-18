"use client";

import { useEffect } from "react";

// Inertial smooth scrolling for desktop wheel/trackpad. Touch/mobile keeps native inertia
// to avoid main-thread RAF overhead. Lazy-loaded on idle so initial hydration stays lean.
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    const init = async () => {
      const { default: Lenis } = await import("lenis");
      if (cancelled) return;

      const lenis = new Lenis({
        autoRaf: true,
        lerp: 0.1,
        wheelMultiplier: 1,
        // Hash links (/#services etc.) glide too, clearing the fixed header.
        anchors: { offset: -96 },
        // Let scrollable overlays (mobile drawer, dialogs, dropdown listboxes) scroll natively.
        prevent: (node) =>
          node.closest?.('[role="dialog"], [role="listbox"], [data-radix-select-viewport], [data-lenis-prevent]') !== null,
      });

      // Radix Sheet locks page scroll by marking <body>; pause Lenis while locked.
      const syncLock = () => {
        if (document.body.hasAttribute("data-scroll-locked")) lenis.stop();
        else lenis.start();
      };
      const observer = new MutationObserver(syncLock);
      observer.observe(document.body, { attributes: true, attributeFilter: ["data-scroll-locked"] });

      cleanup = () => {
        observer.disconnect();
        lenis.destroy();
      };
    };

    const rIC = window.requestIdleCallback as ((cb: () => void, opts?: { timeout: number }) => number) | undefined;
    const cIC = window.cancelIdleCallback as ((id: number) => void) | undefined;
    const idleId = rIC ? rIC(() => void init(), { timeout: 600 }) : null;
    const timerId = rIC ? null : setTimeout(() => void init(), 250);

    return () => {
      cancelled = true;
      if (idleId !== null && cIC) cIC(idleId);
      if (timerId !== null) clearTimeout(timerId);
      cleanup?.();
    };
  }, []);

  return null;
}
