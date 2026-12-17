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

const loadFeatures = () =>
  import("framer-motion").then((mod) => mod.domAnimation);

export function ClientProviders({ children }: { children: React.ReactNode }) {
  // Scroll reveals start hidden only once React has hydrated. Until then (or if
  // JS fails to load), globals.css keeps every [data-reveal] block visible.
  useEffect(() => {
    document.documentElement.classList.add("motion-ready");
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
