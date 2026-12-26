"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// "Before" photo on top; moving the pointer over it paints the "after" photo in with a soft brush
export function ScratchReveal({ before, after, alt }: { before: string; after: string; alt: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const fill = useRef<(show: boolean) => void>(() => {});
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = wrap.current;
    const cv = canvas.current;
    if (!el || !cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const mask = document.createElement("canvas");
    const mctx = mask.getContext("2d")!;
    const img = new window.Image();
    img.src = after;
    let last: { x: number; y: number } | null = null;
    let dpr = 1;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const { width, height } = el.getBoundingClientRect();
      // keep what was already scratched when the box resizes
      const prev = document.createElement("canvas");
      prev.width = mask.width;
      prev.height = mask.height;
      if (mask.width) prev.getContext("2d")!.drawImage(mask, 0, 0);
      for (const c of [cv, mask]) {
        c.width = Math.round(width * dpr);
        c.height = Math.round(height * dpr);
      }
      if (prev.width) mctx.drawImage(prev, 0, 0, mask.width, mask.height);
      render();
    };

    const render = () => {
      if (!img.complete || !img.naturalWidth) return;
      const W = cv.width;
      const H = cv.height;
      ctx.clearRect(0, 0, W, H);
      // object-fit: cover
      const s = Math.max(W / img.naturalWidth, H / img.naturalHeight);
      const w = img.naturalWidth * s;
      const h = img.naturalHeight * s;
      ctx.globalCompositeOperation = "source-over";
      ctx.drawImage(img, (W - w) / 2, (H - h) / 2, w, h);
      ctx.globalCompositeOperation = "destination-in";
      ctx.drawImage(mask, 0, 0);
      ctx.globalCompositeOperation = "source-over";
    };

    const paint = (x: number, y: number) => {
      const r = 46 * dpr;
      mctx.lineCap = "round";
      mctx.lineJoin = "round";
      mctx.strokeStyle = "#000";
      mctx.lineWidth = r * 2;
      mctx.shadowColor = "#000";
      mctx.shadowBlur = r * 0.6;
      mctx.beginPath();
      mctx.moveTo(last?.x ?? x, last?.y ?? y);
      mctx.lineTo(x, y);
      mctx.stroke();
      last = { x, y };
      render();
    };

    fill.current = (show) => {
      mctx.clearRect(0, 0, mask.width, mask.height);
      if (show) {
        mctx.shadowBlur = 0;
        mctx.fillStyle = "#000";
        mctx.fillRect(0, 0, mask.width, mask.height);
      }
      render();
    };

    const onMove = (e: PointerEvent) => {
      const b = cv.getBoundingClientRect();
      paint((e.clientX - b.left) * dpr, (e.clientY - b.top) * dpr);
    };
    const onLeave = () => (last = null);

    img.onload = render;
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    cv.addEventListener("pointermove", onMove);
    cv.addEventListener("pointerleave", onLeave);
    cv.addEventListener("pointerup", onLeave);
    return () => {
      ro.disconnect();
      cv.removeEventListener("pointermove", onMove);
      cv.removeEventListener("pointerleave", onLeave);
      cv.removeEventListener("pointerup", onLeave);
    };
  }, [after]);

  return (
    <div
      ref={wrap}
      className="relative size-full touch-pan-y select-none overflow-hidden rounded-lg"
      style={{ cursor: "crosshair" }}
    >
      <Image
        src={before}
        alt={alt}
        fill
        sizes="(min-width: 1200px) 430px, (min-width: 810px) 40vw, 100vw"
        className="pointer-events-none object-cover"
        draggable={false}
      />
      {/* preload the after image so the first stroke isn't blank */}
      <link rel="preload" as="image" href={after} />
      <canvas ref={canvas} className="absolute inset-0 size-full" />
      <div className="pointer-events-none absolute inset-x-0 bottom-3 flex items-center justify-between gap-3 px-3 text-white">
        <p className="rounded-[4px] bg-ink/80 px-3 py-2">Scratch to reveal</p>
        <button
          type="button"
          aria-pressed={shown}
          onClick={() => {
            fill.current(!shown);
            setShown(!shown);
          }}
          className="pointer-events-auto min-h-11 rounded-[4px] bg-white px-4 font-medium text-ink"
        >
          {shown ? "Show before" : "Show after"}
        </button>
      </div>
    </div>
  );
}
