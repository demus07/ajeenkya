"use client";

import { animate, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

export const EASE = [0.22, 1, 0.36, 1] as const;

// Big photos open from the bottom edge once. Text never waits for an animation.
export function Unveil({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={`unveil ${className ?? ""}`}
      initial={{ clipPath: "inset(18% 0% 0% 0%)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1.1, ease: EASE }}
    >
      {children}
    </motion.div>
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
        <span key={i} className="flex-1 bg-raised">
          {i < weeks && (
            <span
              className="block size-full origin-bottom bg-accent-text transition-transform duration-500 ease-out-quint"
              style={{ transform: inView ? "none" : "scaleY(0)", transitionDelay: `${i * 14}ms` }}
            />
          )}
        </span>
      ))}
    </div>
  );
}
