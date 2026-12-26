"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { SplitText } from "./motion";
import { Container } from "./ui";

// Inner-page opener: 630px photo, big title bottom-left revealed letter by letter
export function PageHero({ image, title }: { image: string; title: string }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, reduce ? 0 : 300]);

  return (
    <section className="relative h-[480px] overflow-hidden bg-ink md:h-[630px]">
      <motion.div style={{ y }} className="absolute inset-0">
        <motion.div
          className="absolute inset-0"
          initial={reduce ? false : { opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image src={image} alt="" fill priority sizes="100vw" className="object-cover" />
        </motion.div>
        <Container className="relative flex h-full items-end pb-6">
          <h1 className="t-display text-paper">
            <SplitText text={title} by="char" onMount delay={0.3} />
          </h1>
        </Container>
      </motion.div>
    </section>
  );
}
