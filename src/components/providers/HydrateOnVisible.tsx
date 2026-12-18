"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};
const ARM_EVENTS = ["scroll", "wheel", "touchstart", "pointerdown", "keydown"] as const;

/**
 * Keeps a below-the-fold section as its server-rendered HTML and only hands it
 * to React when it comes near the viewport (or the visitor focuses into it).
 *
 * During hydration the wrapper hands React the server markup it finds in the
 * DOM (by `useId`) as `dangerouslySetInnerHTML`, so the HTML stays exactly as
 * served, with no hydration cost. (An empty string would make React clear it.)
 * When the section approaches, a keyed swap mounts the real client tree in its
 * place in one commit. Links in the static HTML work as plain links until then.
 */
export function HydrateOnVisible({
  children,
  className,
  rootMargin = "600px 0px",
}: {
  children: React.ReactNode;
  className?: string;
  rootMargin?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();
  // True only while this instance hydrates server HTML (React reads the server
  // snapshot then). Mounted by a client navigation there is no server HTML to
  // keep, so it renders live straight away. Latched by useState on first render.
  const hydrating = useSyncExternalStore(noopSubscribe, () => false, () => true);
  const [live, setLive] = useState(typeof window === "undefined" || !hydrating);
  // The server HTML, read once while hydrating (only needed when not live).
  const [serverHtml] = useState(() =>
    live || typeof document === "undefined" ? "" : (document.getElementById(id)?.innerHTML ?? ""),
  );

  useEffect(() => {
    if (live) return;
    const el = ref.current;
    if (!el) return;
    const wake = () => setLive(true);
    const onEntries = (entries: IntersectionObserverEntry[]) => {
      if (entries.some((e) => e.isIntersecting && e.intersectionRatio > 0)) wake();
    };
    // On screen: wake now. The look-ahead margin only arms once the visitor
    // interacts, so an idle first load hydrates nothing below the fold.
    const onScreen = new IntersectionObserver(onEntries);
    onScreen.observe(el);
    let ahead: IntersectionObserver | null = null;
    const arm = () => {
      disarm();
      ahead = new IntersectionObserver(onEntries, { rootMargin });
      ahead.observe(el);
    };
    const disarm = () => ARM_EVENTS.forEach((type) => window.removeEventListener(type, arm));
    ARM_EVENTS.forEach((type) => window.addEventListener(type, arm, { passive: true }));
    // Keyboard users tabbing into the section get the live version at once.
    el.addEventListener("focusin", wake, { once: true });
    return () => {
      onScreen.disconnect();
      ahead?.disconnect();
      disarm();
      el.removeEventListener("focusin", wake);
    };
  }, [live, rootMargin]);

  if (live) {
    return (
      // data-live: lets CSS drop content-visibility once the real tree is mounted.
      <div key="live" id={id} ref={ref} className={className} data-live="">
        {children}
      </div>
    );
  }
  return (
    <div
      key="static"
      id={id}
      ref={ref}
      className={className}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: serverHtml }}
    />
  );
}
