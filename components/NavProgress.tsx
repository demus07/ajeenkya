"use client";

import { useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { cx } from "./ui";

const WEEKS = 16;

// The same 16 weeks as the opening screen, filling up as you read
export function NavProgress() {
  const { scrollYProgress } = useScroll();
  const [done, setDone] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (p) => setDone(Math.round(p * WEEKS)));

  return (
    <div aria-hidden className="absolute inset-x-6 bottom-0 flex h-[3px] gap-[3px]">
      {Array.from({ length: WEEKS }, (_, i) => (
        <span key={i} className="flex-1 bg-white/10">
          <span
            className={cx(
              "block h-full origin-left bg-accent transition-transform duration-500 ease-out-quint",
              i < done ? "scale-x-100" : "scale-x-0",
            )}
          />
        </span>
      ))}
    </div>
  );
}
