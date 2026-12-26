"use client";

import { useInView } from "motion/react";
import { useRef } from "react";
import { mazdoori } from "@/content/site";

// Session done. Lands once, when you reach the end of the page.
export function Stamp({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const on = useInView(ref, { once: true, amount: 0.9 });
  return (
    <div ref={ref} className={className}>
      <p
        data-on={on || undefined}
        className="stamp w-fit rounded-[6px] border-[3px] border-accent px-5 pb-2 pt-3 font-display text-[30px] uppercase leading-[0.92] text-accent md:text-[40px]"
      >
        {mazdoori.line}
        <br />
        {mazdoori.done}
      </p>
    </div>
  );
}
