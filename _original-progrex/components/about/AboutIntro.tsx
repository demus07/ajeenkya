"use client";

import Image from "next/image";
import { animate, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { about } from "@/content/site";
import { EASE, Reveal } from "../motion";
import { Label, Section } from "../ui";

const R = 45;
const C = 2 * Math.PI * R;

function Ring({ value }: { value: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, value, { duration: 1.6, ease: EASE, onUpdate: (v) => setN(v) });
    return () => c.stop();
  }, [inView, value]);
  return (
    <div ref={ref} className="relative size-[70px]">
      <svg viewBox="0 0 100 100" className="size-full -rotate-90" aria-hidden>
        <circle cx="50" cy="50" r={R} fill="none" stroke="rgba(0,0,0,0.12)" strokeWidth="10" />
        <circle
          cx="50"
          cy="50"
          r={R}
          fill="none"
          stroke="currentColor"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={C * (1 - n / 100)}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center font-[family-name:var(--font-inter)] text-[16px] font-semibold tracking-[-0.02em]">
        {Math.round(n)}%
      </span>
    </div>
  );
}

export function AboutIntro() {
  const max = Math.max(...about.progress.bars);
  return (
    <Section>
      <Reveal className="mb-6 flex flex-col gap-4">
        <Label>ABOUT ME</Label>
        <h3 className="t-h3 text-balance">{about.statement}</h3>
      </Reveal>
      <div className="grid gap-2 md:grid-cols-[509fr_611fr]">
        <Reveal className="relative h-[300px] overflow-hidden rounded-lg md:h-auto md:min-h-[375px]">
          <Image
            src={about.introImage}
            alt=""
            fill
            sizes="(min-width: 1200px) 509px, (min-width: 810px) 45vw, 100vw"
            className="object-cover"
          />
        </Reveal>
        <div className="flex flex-col gap-2">
          <Reveal className="rounded-lg bg-white p-6">
            <p className="t-lead">{about.results.title}</p>
            <p className="mt-4 max-w-[480px] text-balance text-muted">{about.results.text}</p>
          </Reveal>
          <div className="grid flex-1 gap-2 md:grid-cols-2">
            <Reveal className="flex min-h-[221px] flex-col justify-between gap-6 rounded-lg bg-white p-6">
              <Ring value={about.satisfaction.value} />
              <div>
                <p className="t-lead">{about.satisfaction.title}</p>
                <p className="mt-2 text-balance text-muted">{about.satisfaction.text}</p>
              </div>
            </Reveal>
            <Reveal delay={0.08} className="flex min-h-[221px] flex-col justify-end rounded-lg bg-white p-6">
              <div className="flex h-[70px] items-end gap-2">
                {about.progress.bars.map((h, i) => (
                  <motion.span
                    key={i}
                    className="w-2.5 origin-bottom rounded-t-[2px] bg-ink/90"
                    style={{ height: `${(h / max) * 100}%` }}
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: EASE, delay: 0.2 + i * 0.07 }}
                  />
                ))}
              </div>
              <p className="t-lead mt-4">{about.progress.title}</p>
              <p className="mt-2 text-balance text-muted">{about.progress.text}</p>
            </Reveal>
          </div>
        </div>
      </div>
    </Section>
  );
}
