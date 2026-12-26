"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { SplitText } from "../motion";
import { Button, Container } from "../ui";

export function Cta() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "0%"]);

  return (
    <section ref={ref} className="relative z-10 h-[600px] overflow-hidden md:h-[720px]">
      <motion.div style={{ y }} className="absolute inset-x-0 top-0 h-[115%]">
        <Image src="/images/home/cta.png" alt="" fill sizes="100vw" className="object-cover" />
      </motion.div>
      <Container className="relative flex h-full flex-col justify-between pb-6 pt-6 text-white">
        <h2 className="t-display">
          <SplitText text={"READY  FOR"} className="block" />
          <SplitText text="REAL RESULTS?" className="block" delay={0.1} />
        </h2>
        <div>
          <Button href="/contact">Contact Us</Button>
        </div>
      </Container>
    </section>
  );
}
