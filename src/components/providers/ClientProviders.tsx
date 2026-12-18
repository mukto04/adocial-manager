"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";
import { LazyMotion, MotionConfig } from "framer-motion";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { ThemeProvider } from "@/components/providers/ThemeProvider";

const Toaster = dynamic(
  () => import("react-hot-toast").then((mod) => mod.Toaster),
  { ssr: false }
);

const USER_SCROLL_EVENTS = ["wheel", "touchstart", "keydown", "pointerdown"] as const;

const loadFeatures = () =>
  new Promise<typeof import("framer-motion")["domAnimation"]>((resolve) => {
    const load = () => import("framer-motion").then((mod) => resolve(mod.domAnimation));
    const rIC =
      typeof window !== "undefined"
        ? (window.requestIdleCallback as ((cb: () => void, opts?: { timeout: number }) => number) | undefined)
        : undefined;
    if (rIC) rIC(load, { timeout: 600 });
    else setTimeout(load, 250);
  });

export function ClientProviders({ children }: { children: React.ReactNode }) {
  // Scroll reveals start hidden only once React has hydrated. Until then (or if
  // JS fails to load), globals.css keeps every [data-reveal] block visible.
  useEffect(() => {
    document.documentElement.classList.add("motion-ready");
  }, []);

  // Landing on /#section: the browser jumps before content-visibility sections
  // and late-hydrated sections settle their real heights, so re-align to the
  // target a couple of times, unless the visitor has started scrolling.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const align = () =>
      document.getElementById(id)?.scrollIntoView({ behavior: "instant", block: "start" });
    const timers = [100, 600, 1500].map((ms) => window.setTimeout(align, ms));
    const stop = () => {
      timers.forEach((t) => window.clearTimeout(t));
      USER_SCROLL_EVENTS.forEach((type) => window.removeEventListener(type, stop));
    };
    USER_SCROLL_EVENTS.forEach((type) => window.addEventListener(type, stop, { passive: true }));
    return stop;
  }, []);

  return (
    <ThemeProvider>
    <LazyMotion features={loadFeatures}>
      <MotionConfig reducedMotion="user">
        <SmoothScroll />
        {children}
        <Toaster
          position="bottom-center"
          toastOptions={{
            style: {
              background: "#0b1633",
              color: "#ffffff",
              borderRadius: "999px",
              fontSize: "var(--font-label)",
              fontWeight: 500,
              padding: "12px 24px",
              border: "1px solid #0b1633",
              boxShadow: "0 20px 40px -16px rgba(11,22,51,0.45)",
            },
          }}
        />
      </MotionConfig>
    </LazyMotion>
    </ThemeProvider>
  );
}
