"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/providers/ThemeProvider";

// WebGL mesh: its chunk loads only once the visitor interacts (see below).
const MeshGradient = dynamic(
  () => import("@paper-design/shaders-react").then((m) => m.MeshGradient),
  { ssr: false },
);

const LIGHT_COLORS = ["#f3f5fa", "#cddcfc", "#eef2fb", "#b3c8f8"];
const DARK_COLORS = ["#09090b", "#0f1a2d", "#121215", "#102440"];

// Interactions that upgrade the static backdrop to the live WebGL mesh.
const WAKE_EVENTS = ["pointermove", "pointerdown", "touchstart", "wheel", "keydown", "scroll"] as const;

/*
 * Ambient mesh-gradient backdrop, decorative only.
 *
 * Kept quiet on purpose:
 * - Smooth mesh, no grain: pale brand tints blended into the canvas colour,
 *   so the effect reads as light, not as coloured blobs.
 * - A radial mask clears the centre, so the headline and buttons always sit
 *   on the plain canvas; colour only drifts at the edges.
 * - Cheap first paint: a static CSS gradient in the same tints renders with
 *   the HTML. Compiling the WebGL shader blocks the main thread for hundreds
 *   of ms on many GPUs, so the live mesh only loads after the first
 *   interaction (pointer, touch, wheel, key or scroll), then fades in on top.
 * - Cheap to run: low resolution, upscaled; pauses off screen and holds still
 *   for reduced motion.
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
  const [mountShader, setMountShader] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    io.observe(el);

    const rIC = window.requestIdleCallback as ((cb: () => void, opts?: { timeout: number }) => number) | undefined;
    const cIC = window.cancelIdleCallback as ((id: number) => void) | undefined;
    let idleId: number | null = null;
    let timerId: ReturnType<typeof setTimeout> | null = null;

    const wake = () => {
      WAKE_EVENTS.forEach((type) => window.removeEventListener(type, wake));
      const start = () => setMountShader(true);
      if (rIC) idleId = rIC(start, { timeout: 400 });
      else timerId = setTimeout(start, 50);
    };
    WAKE_EVENTS.forEach((type) => window.addEventListener(type, wake, { passive: true }));

    return () => {
      io.disconnect();
      WAKE_EVENTS.forEach((type) => window.removeEventListener(type, wake));
      if (idleId !== null && cIC) cIC(idleId);
      if (timerId !== null) clearTimeout(timerId);
    };
  }, []);

  // Fade the canvas in a frame after it mounts, over the static fallback.
  useEffect(() => {
    if (!mountShader) return;
    const raf = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(raf);
  }, [mountShader]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 -z-10",
        // Clear ellipse behind the copy; colour only at the edges.
        "[mask-image:radial-gradient(52%_44%_at_50%_36%,transparent_30%,black_95%)]",
        className,
      )}
    >
      {/* Static stand-in: the mesh tints as soft corner washes. */}
      <div
        className={cn(
          "absolute inset-0",
          "bg-[radial-gradient(60%_55%_at_8%_18%,#cddcfc_0%,transparent_70%),radial-gradient(55%_50%_at_92%_12%,#b3c8f8_0%,transparent_70%),radial-gradient(60%_55%_at_85%_88%,#cddcfc_0%,transparent_70%),radial-gradient(55%_50%_at_12%_90%,#b3c8f8_0%,transparent_70%)]",
          "dark:bg-[radial-gradient(60%_55%_at_8%_18%,rgba(50,130,254,0.14)_0%,transparent_70%),radial-gradient(55%_50%_at_92%_12%,rgba(50,130,254,0.22)_0%,transparent_70%),radial-gradient(60%_55%_at_85%_88%,rgba(50,130,254,0.14)_0%,transparent_70%),radial-gradient(55%_50%_at_12%_90%,rgba(50,130,254,0.22)_0%,transparent_70%)]",
        )}
      />
      {mountShader && (
        <div className={cn("absolute inset-0 transition-opacity duration-700", ready ? "opacity-100" : "opacity-0")}>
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
      )}
    </div>
  );
}
