"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore, type RefObject } from "react";
import { createPortal } from "react-dom";
import { Chevron, Cross } from "../Icons";
import { EASE, Reveal } from "../motion";
import { Container, SectionHeader } from "../ui";

export type VideoItem = { id: string; poster: string; src?: string | null; embed: string };
type Item = VideoItem;

export function PlayMark() {
  return (
    <span className="absolute bottom-3 left-3 flex size-11 items-center justify-center rounded-[4px] bg-accent text-ink transition-transform duration-500 ease-out-quint group-hover:scale-110">
      <svg viewBox="0 0 24 24" className="ml-0.5 size-5" fill="currentColor" aria-hidden>
        <path d="M7 4.5v15l12-7.5z" />
      </svg>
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
          className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/95 p-4"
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
              <video src={open.src} poster={open.poster} controls autoPlay playsInline className="size-full rounded-lg" />
            ) : (
              <iframe
                src={open.embed}
                title="Video"
                allow="autoplay; fullscreen"
                allowFullScreen
                className="size-full rounded-lg bg-black"
              />
            )}
          </div>
          <button
            ref={closeBtn}
            type="button"
            aria-label="Close video"
            onClick={onClose}
            className="absolute right-4 top-4 flex size-11 items-center justify-center rounded-[4px] bg-white text-ink"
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

  const scroll = (dir: number) =>
    strip.current?.scrollBy({ left: dir * strip.current.clientWidth * 0.7, behavior: "smooth" });


  return (
    <section id="videos" className="scroll-mt-24 overflow-hidden py-20 md:py-24">
      <Container>
        <Reveal>
          <SectionHeader
            n="02" label="VIDEOS"
            title="Hear it from them"
            description="Recorded on their own phones, in selfie mode, with no script."
            titleAs="h2"
          />
        </Reveal>
        <Reveal>
          <ul
            ref={strip}
            className="flex snap-x snap-mandatory gap-2 overflow-x-auto [scrollbar-width:none] max-md:-mx-4 max-md:scroll-px-4 max-md:px-4 [&::-webkit-scrollbar]:hidden"
          >
            {items.map((v, i) => (
              <li key={v.id} className="w-[62vw] max-w-[250px] shrink-0 snap-start md:w-[219px]">
                <button
                  type="button"
                  data-cursor="Play"
                  aria-label={`Play client video ${i + 1} of ${items.length}`}
                  onClick={(e) => show(v, e.currentTarget)}
                  className="group relative block aspect-[9/16] w-full overflow-hidden rounded-lg bg-ink"
                >
                  <Image
                    src={v.poster}
                    alt=""
                    fill
                    sizes="250px"
                    className="object-cover transition-transform duration-700 ease-out-quint group-hover:scale-[1.03]"
                  />
                  {v.src && <Loop src={v.src} poster={v.poster} />}
                  <PlayMark />
                </button>
              </li>
            ))}
          </ul>
        </Reveal>
        <div className="mt-6 flex justify-center gap-6">
          {([-1, 1] as const).map((d) => (
            <button
              key={d}
              type="button"
              aria-label={d < 0 ? "Previous videos" : "More videos"}
              onClick={() => scroll(d)}
              className="flex size-11 items-center justify-center rounded-[4px] bg-ink text-white transition-opacity hover:opacity-80"
            >
              <Chevron dir={d < 0 ? "left" : "right"} className="size-10" />
            </button>
          ))}
        </div>
      </Container>

      {modal}
    </section>
  );
}
