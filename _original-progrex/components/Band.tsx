"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ScrollChars } from "./motion";

// Full-bleed photo band: the image drifts slower than the page, the line drifts faster,
// and its letters light up one by one as it passes through
export function Band({ image, text }: { image: string; text: string }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-30%", "0%"]);
  const textY = useTransform(scrollYProgress, [0, 1], [112, -332]);
  const reveal = useTransform(scrollYProgress, [0.15, 0.6], [0, 1]);

  return (
    <section ref={ref} className="relative z-10 h-[560px] overflow-hidden md:h-[680px] lg:h-[810px]">
      <motion.div style={{ y }} className="absolute inset-x-0 top-0 h-[160%]">
        <Image src={image} alt="" fill sizes="100vw" className="object-cover" />
      </motion.div>
      <motion.h2
        style={{ y: textY }}
        className="relative flex h-full items-center justify-center px-5 text-center text-[28px] leading-[0.8] text-white md:text-[40px]"
      >
        <ScrollChars text={text} progress={reveal} />
      </motion.h2>
    </section>
  );
}
