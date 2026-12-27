"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore, type RefObject } from "react";
import { createPortal } from "react-dom";
import { Cross, Play } from "../Icons";
import { EASE } from "../motion";
import { RailButtons } from "../RailButtons";
import { Section, SectionHeader } from "../ui";

export type VideoItem = { id: string; poster: string; src?: string | null; embed: string };
type Item = VideoItem;

export function PlayMark() {
  return (
    <span className="absolute bottom-3 left-3 flex size-12 items-center justify-center bg-accent text-on-accent transition-transform duration-500 ease-out-quint group-hover:scale-110">
      <Play className="ml-0.5 size-5" />
    </span>
  );
}

// Muted loop that only runs while the card is on screen
function Loop({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()),
      { threshold: 0.4 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      className="absolute inset-0 size-full object-cover"
    />
  );
}

// Portalled to <body> so it sits above the fixed nav
function VideoModal({
  open,
  closeBtn,
  onClose,
}: {
  open: Item | null;
  closeBtn: RefObject<HTMLButtonElement | null>;
  onClose: () => void;
}) {
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  if (!mounted) return null;
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Video"
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: EASE }}
          onClick={onClose}
        >
          <div
            className="relative aspect-[9/16] h-[min(86svh,calc((100vw-32px)*16/9))]"
            onClick={(e) => e.stopPropagation()}
          >
            {open.src ? (
              <video src={open.src} poster={open.poster} controls autoPlay playsInline className="size-full" />
            ) : (
              <iframe
                src={open.embed}
                title="Video"
                allow="autoplay; fullscreen"
                allowFullScreen
                className="size-full bg-black"
              />
            )}
          </div>
          <button
            ref={closeBtn}
            type="button"
            aria-label="Close video"
            onClick={onClose}
            className="absolute right-4 top-4 flex size-11 items-center justify-center bg-white text-black"
          >
            <Cross className="size-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

// Focus, Escape and scroll lock for the player, shared by the client videos and his reels
export function useVideoModal() {
  const opener = useRef<HTMLElement | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState<Item | null>(null);

  useEffect(() => {
    if (!open) return;
    closeBtn.current?.focus();
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", key);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", key);
      document.body.style.overflow = "";
      opener.current?.focus();
    };
  }, [open]);

  return {
    show: (v: Item, from: HTMLElement) => {
      opener.current = from;
      setOpen(v);
    },
    modal: <VideoModal open={open} closeBtn={closeBtn} onClose={() => setOpen(null)} />,
  };
}

export function VideoRow({ items }: { items: Item[] }) {
  const strip = useRef<HTMLUListElement>(null);
  const { show, modal } = useVideoModal();

  return (
    <Section id="videos">
      <SectionHeader
        title="Hear it from them"
        description="Recorded on their own phones, with no script."
        action={<RailButtons target={strip} label="videos" />}
      />
      <ul
        ref={strip}
        className="no-bar flex snap-x snap-mandatory gap-2 overflow-x-auto max-md:-mx-5 max-md:scroll-px-5 max-md:px-5"
      >
        {items.map((v, i) => (
          <li key={v.id} className="w-[64vw] max-w-[270px] shrink-0 snap-start md:w-[270px]">
            <button
              type="button"
              aria-label={`Play client video ${i + 1} of ${items.length}`}
              onClick={(e) => show(v, e.currentTarget)}
              className="group relative block aspect-[9/16] w-full overflow-hidden bg-surface"
            >
              <Image
                src={v.poster}
                alt=""
                fill
                sizes="270px"
                className="object-cover transition-transform duration-700 ease-out-quint group-hover:scale-[1.03]"
              />
              {v.src && <Loop src={v.src} poster={v.poster} />}
              <PlayMark />
            </button>
          </li>
        ))}
      </ul>
      {modal}
    </Section>
  );
}
