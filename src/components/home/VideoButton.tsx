"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

/*
 * Round play button + label. Opens the video in a centred modal player.
 * Nothing loads with the page: on hover/focus the poster is fetched (~20 KB)
 * so the modal paints instantly; the video itself streams once the modal
 * opens (faststart MP4 / WebM, so playback starts before the full download).
 */
export function VideoButton({
  src,
  webm,
  poster,
  label,
}: {
  src: string;
  webm?: string;
  poster?: string;
  label: string;
}) {
  const [open, setOpen] = useState(false);
  const t = useTranslations("ui.VideoButton");

  const warmPoster = () => {
    if (poster) new window.Image().src = poster;
  };

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <Button type="button" variant="ghost" badge="start" onPointerEnter={warmPoster} onFocus={warmPoster}>
          <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-paper shadow-[0_8px_20px_-12px_rgba(26,69,184,0.6)] transition-transform duration-300 group-hover:scale-105">
            {/* soft pulse ring */}
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-full border border-brand/40 animate-ping [animation-duration:2.4s] motion-reduce:hidden"
            />
            <svg viewBox="0 0 24 24" className="ml-0.5 h-4 w-4 text-brand-ink" fill="currentColor" aria-hidden="true">
              <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" />
            </svg>
          </span>
          {label}
        </Button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[110] bg-night/70 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed left-1/2 top-1/2 z-[120] w-[min(92vw,1080px)] -translate-x-1/2 -translate-y-1/2 outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95"
        >
          <Dialog.Title className="sr-only">{label}</Dialog.Title>
          <video
            controls
            autoPlay
            playsInline
            preload="auto"
            poster={poster}
            width={1280}
            height={720}
            className="aspect-video w-full rounded-[18px] bg-black shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)]"
          >
            {webm && <source src={webm} type="video/webm" />}
            <source src={src} type="video/mp4" />
          </video>
          <Dialog.Close
            aria-label={t("closeVideo")}
            className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
