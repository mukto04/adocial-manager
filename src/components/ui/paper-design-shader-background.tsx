"use client";

import { useEffect, useRef, useState } from "react";
import { MeshGradient } from "@paper-design/shaders-react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/providers/ThemeProvider";

const LIGHT_COLORS = ["#f3f5fa", "#cddcfc", "#eef2fb", "#b3c8f8"];
const DARK_COLORS = ["#0e1527", "#1a2b57", "#10182b", "#22397a"];

/*
 * Ambient mesh-gradient backdrop (WebGL), decorative only.
 *
 * Kept quiet on purpose:
 * - Smooth mesh, no grain: pale brand tints blended into the canvas colour,
 *   so the effect reads as light, not as coloured blobs.
 * - A radial mask clears the centre, so the headline and buttons always sit
 *   on the plain canvas; colour only drifts at the edges.
 * - Cheap to run: the gradient is soft, so it renders at low resolution and
 *   is upscaled; it slows to a crawl, pauses off screen and holds still for
 *   reduced motion.
 */
export function GradientBackground({
  className,
  colors: colorsProp,
  distortion = 0.55,
  swirl = 0.12,
  speed = 0.28,
}: {
  className?: string;
  colors?: string[];
  distortion?: number;
  swirl?: number;
  speed?: number;
}) {
  const reduce = useReducedMotion();
  const { resolved } = useTheme();
  const colors = colorsProp ?? (resolved === "dark" ? DARK_COLORS : LIGHT_COLORS);
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    io.observe(el);
    // Fade in on the next frame so the canvas never pops in.
    const raf = requestAnimationFrame(() => setReady(true));
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 transition-opacity duration-1000",
        // Clear ellipse behind the copy; colour only at the edges.
        "[mask-image:radial-gradient(52%_44%_at_50%_36%,transparent_30%,black_95%)]",
        ready ? "opacity-100" : "opacity-0",
        className,
      )}
    >
      <MeshGradient
        style={{ height: "100%", width: "100%" }}
        colors={colors}
        distortion={distortion}
        swirl={swirl}
        grainMixer={0}
        grainOverlay={0}
        speed={reduce || !visible ? 0 : speed}
        minPixelRatio={0.5}
        maxPixelCount={960 * 540}
      />
    </div>
  );
}
