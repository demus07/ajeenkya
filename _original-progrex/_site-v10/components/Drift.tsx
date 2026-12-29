"use client";

import { Fragment, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { Chevron, Pause, Play } from "./Icons";
import { SectionHeader, cx } from "./ui";

const REDUCE = "(prefers-reduced-motion: reduce)";
const subReduce = (cb: () => void) => {
  const m = window.matchMedia(REDUCE);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

// A strip that drifts sideways on its own and loops. It stops while someone points at it, holds it or
// tabs into it, and it is still a normal scroller: swipe, trackpad and the arrows all work.
export function Drift<T>({
  items,
  render,
  title,
  description,
  small,
  label,
  speed = 40,
  gap = "gap-2 md:gap-3",
  className,
}: {
  items: T[];
  // `copy` is true for the repeat that makes the loop seamless; keep those out of the tab order
  render: (item: T, index: number, copy: boolean) => ReactNode;
  title: string;
  description?: string;
  small?: boolean;
  label: string;
  speed?: number; // pixels a second
  gap?: string;
  className?: string;
}) {
  const strip = useRef<HTMLUListElement>(null);
  const hold = useRef({ over: false, focus: false, until: 0 });
  const [paused, setPaused] = useState(false);
  const reduce = useSyncExternalStore(subReduce, () => window.matchMedia(REDUCE).matches, () => false);

  // A short list needs two repeats, or a very wide screen reaches the end before the loop closes
  const repeats = items.length < 12 ? 2 : 1;

  // Distance from the first card to its copy
  const loop = () => {
    const el = strip.current;
    if (!el || reduce) return 0;
    const a = el.children[0] as HTMLElement | undefined;
    const b = el.children[items.length] as HTMLElement | undefined;
    return a && b ? b.offsetLeft - a.offsetLeft : 0;
  };

  useEffect(() => {
    const el = strip.current;
    if (!el || paused || reduce) return;
    const a = el.children[0] as HTMLElement;
    const b = el.children[items.length] as HTMLElement;
    let raf = 0;
    let last = 0;
    let pos = el.scrollLeft;
    let moving = false;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const h = hold.current;
      const go = !h.over && !h.focus && now > h.until;
      if (go) {
        if (!moving) pos = el.scrollLeft; // pick up wherever the visitor left it
        else pos += speed * Math.min((now - last) / 1000, 0.05);
        const w = b.offsetLeft - a.offsetLeft;
        if (w && pos >= w) pos -= w;
        el.scrollLeft = pos;
      }
      moving = go;
      last = now;
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      moving = false;
      if (e.isIntersecting) raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [paused, reduce, speed, items.length]);

  const wait = (ms: number) => {
    hold.current.until = performance.now() + ms;
  };
  const step = (d: -1 | 1) => {
    const el = strip.current;
    const card = el?.children[0] as HTMLElement | undefined;
    if (!el || !card) return;
    wait(2500);
    const w = loop();
    if (w && d < 0 && el.scrollLeft < card.offsetWidth) el.scrollLeft += w;
    if (w && d > 0 && el.scrollLeft >= w) el.scrollLeft -= w;
    el.scrollBy({ left: d * (el.children[1] as HTMLElement).offsetWidth, behavior: "smooth" });
  };

  const btn = "flex size-12 items-center justify-center border border-line transition-colors hover:bg-raised md:size-14";
  const controls = (
    <div className="flex shrink-0 gap-2">
      {!reduce && (
        <button
          type="button"
          aria-label={paused ? `Keep the ${label} moving` : `Stop the ${label} moving`}
          onClick={() => setPaused((p) => !p)}
          className={btn}
        >
          {paused ? <Play className="ml-0.5 size-4" /> : <Pause className="size-4" />}
        </button>
      )}
      <button type="button" aria-label={`Previous ${label}`} onClick={() => step(-1)} className={cx(btn, "max-md:hidden")}>
        <Chevron dir="left" className="size-9" />
      </button>
      <button type="button" aria-label={`More ${label}`} onClick={() => step(1)} className={cx(btn, "max-md:hidden")}>
        <Chevron dir="right" className="size-9" />
      </button>
    </div>
  );

  return (
    <>
      {small ? (
        <div className="mb-6 flex items-center justify-between gap-6">
          <h3 className="t-h3">{title}</h3>
          {controls}
        </div>
      ) : (
        <SectionHeader title={title} description={description} action={controls} />
      )}
      <ul
        ref={strip}
        aria-label={label}
        onPointerEnter={(e) => e.pointerType === "mouse" && (hold.current.over = true)}
        onPointerLeave={() => (hold.current.over = false)}
        onFocus={(e) => (hold.current.focus = e.target.matches(":focus-visible"))}
        onBlur={() => (hold.current.focus = false)}
        onTouchStart={() => wait(60000)}
        onTouchEnd={() => wait(3000)}
        onTouchCancel={() => wait(3000)}
        // Edge to edge, whatever the container width
        className={cx(
          "no-bar relative left-1/2 flex w-screen -translate-x-1/2 overflow-x-auto px-5 md:px-10",
          gap,
          className,
        )}
      >
        {items.map((it, i) => render(it, i, false))}
        {!reduce &&
          Array.from({ length: repeats }, (_, r) =>
            items.map((it, i) => <Fragment key={`${r}-${i}`}>{render(it, i, true)}</Fragment>),
          )}
      </ul>
    </>
  );
}
