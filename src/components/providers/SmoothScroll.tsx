"use client";

import { useEffect } from "react";
import Lenis from "lenis";

// Inertial smooth scrolling for wheel/trackpad. Scroll-linked framer-motion
// effects read native window scroll, which Lenis drives, so they stay in sync.
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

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

    return () => {
      observer.disconnect();
      lenis.destroy();
    };
  }, []);

  return null;
}
