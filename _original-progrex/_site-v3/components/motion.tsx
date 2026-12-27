"use client";

import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

export const EASE = [0.22, 1, 0.36, 1] as const;

// Framer-style "appear" effect: fade up 60px once the element scrolls into view
export function Reveal({
  children,
  className,
  delay = 0,
  y = 60,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

// Splits text into words or characters that blur/fade in one after another
export function SplitText({
  text,
  by = "word",
  className,
  delay = 0,
  stagger,
  onMount = false,
}: {
  text: string;
  by?: "word" | "char";
  className?: string;
  delay?: number;
  stagger?: number;
  onMount?: boolean;
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const step = stagger ?? (by === "char" ? 0.025 : 0.04);
  let i = 0;
  const unit = (content: string, key: string) => {
    const d = delay + i++ * step;
    return (
      <motion.span
        key={key}
        className="inline-block"
        initial={reduce ? false : { opacity: 0, y: "0.25em", filter: "blur(8px)" }}
        {...(onMount
          ? { animate: { opacity: 1, y: 0, filter: "blur(0px)" } }
          : { whileInView: { opacity: 1, y: 0, filter: "blur(0px)" }, viewport: { once: true } })}
        transition={{ duration: 0.7, ease: EASE, delay: d }}
      >
        {content}
      </motion.span>
    );
  };
  return (
    <span className={className} aria-label={text}>
      {words.map((w, wi) => (
        <span key={wi} aria-hidden className="inline-block whitespace-nowrap">
          {by === "char" ? [...w].map((c, ci) => unit(c, `${wi}-${ci}`)) : unit(w, `${wi}`)}
          {wi < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}

// Counts from 0 to `to` the first time it is seen
export function Counter({ to, className, duration = 2 }: { to: number; className?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration, ease: EASE, onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, to, duration]);
  return (
    <span ref={ref} className={className}>
      {n}
    </span>
  );
}

// Moves its child vertically as the wrapper passes through the viewport
export function useParallax(range: [number, number]) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], range);
  return { ref, y };
}

export function ScrollChars({ text, progress }: { text: string; progress: MotionValue<number> }) {
  const chars = [...text];
  return (
    <span aria-label={text}>
      {chars.map((c, i) => (
        <Char key={i} c={c} i={i} n={chars.length} progress={progress} />
      ))}
    </span>
  );
}

function Char({ c, i, n, progress }: { c: string; i: number; n: number; progress: MotionValue<number> }) {
  const start = i / n;
  const opacity = useTransform(progress, [start * 0.85, start * 0.85 + 0.15], [0.2, 1]);
  return (
    <motion.span aria-hidden style={{ opacity }}>
      {c}
    </motion.span>
  );
}

// Settles like a weighing scale: runs past the number, drops back, stops
export function ScaleNumber({ value, className }: { value: string; className?: string }) {
  const m = value.match(/^([^0-9]*)([0-9]+)$/);
  const target = m ? Number(m[2]) : null;
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const [n, setN] = useState<number | null>(null);

  useEffect(() => {
    if (!inView || reduce || target === null) return;
    const c = animate(0, target, {
      type: "spring",
      stiffness: 55,
      damping: 7,
      mass: 0.9,
      restDelta: 0.01,
      onUpdate: (v) => setN(Math.max(0, Math.round(v))),
      onComplete: () => setN(target),
    });
    return () => c.stop();
  }, [inView, reduce, target]);

  return (
    <span ref={ref} className={className} aria-label={value} role="img">
      {m ? `${m[1]}${n ?? target}` : value}
    </span>
  );
}

// One tick per week of a year, filled up to the length of the plan
export function WeekBars({ weeks }: { weeks: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  return (
    <div ref={ref} aria-hidden className="flex h-7 gap-[2px]">
      {Array.from({ length: 52 }, (_, i) => (
        <span key={i} className="flex-1 bg-ink/10">
          {i < weeks && (
            <span
              className="block size-full origin-bottom bg-accent-ink transition-transform duration-500 ease-out-quint"
              style={{ transform: inView ? "none" : "scaleY(0)", transitionDelay: `${i * 14}ms` }}
            />
          )}
        </span>
      ))}
    </div>
  );
}
