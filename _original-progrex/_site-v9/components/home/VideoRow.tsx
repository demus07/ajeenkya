"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore, type RefObject } from "react";
import { createPortal } from "react-dom";
import { Cross, Play, Sound } from "../Icons";
import { EASE } from "../motion";
import { Drift } from "../Drift";
import { Section, cx } from "../ui";

export type VideoItem = { id: string; poster: string; src?: string | null; loop?: string | null; length?: string; embed: string; post?: boolean };
type Item = VideoItem;

export function PlayMark() {
  return (
    <span className="absolute bottom-3 left-3 flex size-12 items-center justify-center bg-accent text-on-accent transition-transform duration-500 ease-out-quint group-hover:scale-110">
      <Play className="ml-0.5 size-5" />
    </span>
  );
}

// Silent loop that only runs while the card is on screen. The still photo stays until it is really playing.
function Loop({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [live, setLive] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.muted = true; // browsers only allow autoplay when this is set before play()
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), {
      rootMargin: "0px 160px",
      threshold: 0.15,
    });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      preload="none"
      onPlaying={() => setLive(true)}
      className={cx("absolute inset-0 size-full object-cover transition-opacity duration-500", !live && "opacity-0")}
    />
  );
}

// Drive and Instagram take a few seconds, so the cover stays up until the player is there
function Embed({ item }: { item: Item }) {
  const [ready, setReady] = useState(false);
  return (
    <>
      {!ready && (
        <span className="absolute inset-0 overflow-hidden bg-black" aria-hidden>
          <Image src={item.poster} alt="" fill sizes="440px" className="object-contain opacity-60" />
          <span className="absolute inset-0 m-auto size-10 animate-spin rounded-full border-[3px] border-white/30 border-t-white motion-reduce:animate-none" />
        </span>
      )}
      <iframe
        src={item.embed}
        title="Video"
        allow="autoplay; fullscreen"
        allowFullScreen
        onLoad={() => setReady(true)}
        className={cx("relative size-full", !item.post && "bg-black", !ready && "opacity-0")}
      />
    </>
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
            // An Instagram post brings its own header and footer, so it gets a page-shaped box
            className={cx(
              "relative",
              open.post
                ? "h-[min(84svh,720px)] w-[min(440px,calc(100vw-32px))] bg-white"
                : "aspect-[9/16] h-[min(86svh,calc((100vw-32px)*16/9))]",
            )}
            onClick={(e) => e.stopPropagation()}
          >
            {open.src ? (
              <video src={open.src} poster={open.poster} controls autoPlay playsInline className="size-full" />
            ) : (
              <Embed key={open.id} item={open} />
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
  const { show, modal } = useVideoModal();

  return (
    <Section id="videos" className="overflow-x-clip">
      <Drift
        title="Hear it from them"
        description="Recorded on their own phones. Tap one to hear it."
        label="client videos"
        items={items}
        speed={45}
        render={(v, i, copy) => (
          <li key={v.id + copy} aria-hidden={copy || undefined} className="w-[68vw] max-w-[360px] shrink-0 md:w-[360px]">
            <button
              type="button"
              tabIndex={copy ? -1 : undefined}
              aria-label={`Play client video ${i + 1} of ${items.length} with sound, ${v.length}`}
              onClick={(e) => show(v, e.currentTarget)}
              className="group relative block aspect-[9/16] w-full overflow-hidden bg-surface"
            >
              <Image src={v.poster} alt="" fill sizes="360px" className="object-cover" />
              {v.loop && <Loop src={v.loop} />}
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/70 to-transparent p-4 pt-20 text-[15px] font-semibold text-white">
                <span className="flex items-center gap-2.5">
                  <span className="flex size-10 items-center justify-center bg-white text-black transition-colors duration-300 group-hover:bg-accent group-hover:text-on-accent">
                    <Sound className="size-5" />
                  </span>
                  Hear the story
                </span>
                <span className="pb-2 tabular-nums">{v.length}</span>
              </span>
            </button>
          </li>
        )}
      />
      {modal}
    </Section>
  );
}
