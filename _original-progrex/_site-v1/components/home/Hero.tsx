"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { hero, heroClients } from "@/content/site";
import { BookButton } from "../BookButton";
import { EASE } from "../motion";
import { ArrowLink, Container } from "../ui";

// Full-viewport opener made of clients, side by side. The coach is nowhere in it on purpose.
export function Hero() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, reduce ? 0 : 200]);

  const item = (i: number) => ({
    initial: reduce ? false : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: EASE, delay: 0.35 + i * 0.1 },
  });

  return (
    <section className="relative h-svh min-h-[660px] overflow-hidden bg-ink">
      <motion.div style={{ y }} className="absolute inset-x-0 top-0 h-[62%] md:h-full">
        <div className="grid h-full grid-cols-3 gap-[2px]">
          {heroClients.map((c, i) => (
            <motion.div
              key={c.name}
              className="relative overflow-hidden"
              initial={reduce ? false : { clipPath: "inset(100% 0% 0% 0%)" }}
              animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
              transition={{ duration: 1, ease: EASE, delay: i * 0.12 }}
            >
              <Image
                src={c.image}
                alt={`${c.name}, coached by Ajeenkya`}
                fill
                priority
                sizes="(min-width: 810px) 34vw, 70vw"
                className="object-cover"
                style={{ objectPosition: c.position }}
              />
            </motion.div>
          ))}
        </div>
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-ink via-ink/40 to-transparent md:h-[78%] md:from-15% md:via-ink/70 md:via-45%"
        />
        <motion.ul
          {...item(3)}
          className="absolute inset-x-0 bottom-3 grid grid-cols-3 text-[13px] font-medium text-white md:bottom-auto md:top-[100px] md:text-[16px]"
        >
          {heroClients.map((c) => (
            <li key={c.name} className="px-3 [text-shadow:0_1px_10px_rgb(0_0_0/0.65)] md:px-6">
              {c.name}
            </li>
          ))}
        </motion.ul>
      </motion.div>

      <Container className="relative flex h-full flex-col justify-end pb-8 text-white md:pb-12">
        <h1 className="t-display">
          {hero.lines.map((line, i) => (
            <motion.span key={line} className="block max-md:text-[42px]" {...item(i)}>
              {line}
            </motion.span>
          ))}
        </h1>
        <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <motion.p className="max-w-[480px]" {...item(2)}>
            {hero.text}
          </motion.p>
          <motion.div className="flex items-center gap-5" {...item(3)}>
            <BookButton />
            <ArrowLink href="/#results">See the results</ArrowLink>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
