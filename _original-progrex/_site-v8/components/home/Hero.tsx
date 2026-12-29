"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import type { CSSProperties } from "react";
import { hero, heroClients } from "@/content/site";
import { BookButton } from "../BookButton";
import { Button, Container } from "../ui";

const i = (n: number) => ({ "--i": n }) as CSSProperties;

// Full-viewport opener made of clients, side by side. The coach comes on the next screen.
// Entrance timing lives in globals.css so it can wait for the opening screen.
export function Hero() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, reduce ? 0 : 160]);

  // On phones the photos and the copy stack: the photos take whatever height the copy leaves
  return (
    <section className="hero on-photo relative flex h-svh min-h-[660px] flex-col overflow-hidden md:block">
      <motion.div style={{ y }} className="relative min-h-[200px] flex-1 md:absolute md:inset-0">
        <ul className="hero-panels flex h-full gap-[2px]">
          {heroClients.map((c, n) => (
            <li key={c.name} className="hero-panel relative flex-1 overflow-hidden" style={i(n)}>
              <Image
                src={c.image}
                alt={`${c.name}, coached by Ajeenkya`}
                fill
                priority
                sizes="(min-width: 810px) 45vw, 70vw"
                className="object-cover max-md:!object-top"
                style={{ objectPosition: c.position }}
              />
              <div aria-hidden className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-bg/90 to-transparent" />
              <div
                aria-hidden
                className="absolute -inset-x-px bottom-0 h-[45%] bg-gradient-to-t from-bg via-bg/40 to-transparent md:h-[85%] md:from-10% md:via-bg/70 md:via-45%"
              />
              <span className="absolute bottom-3 left-3 text-[13px] font-semibold [text-shadow:0_1px_10px_rgb(0_0_0/0.8)] md:bottom-auto md:left-5 md:top-[92px] md:text-[15px]">
                {c.name}
              </span>
            </li>
          ))}
        </ul>
      </motion.div>

      <Container className="pointer-events-none relative flex flex-col justify-end pb-8 pt-6 md:h-full md:pb-14 md:pt-0">
        <h1 className="t-display">
          {hero.lines.map((l, n) => (
            <span key={l} className="hero-item block" style={i(n)}>
              {l}
            </span>
          ))}
        </h1>
        <div className="mt-6 flex flex-col gap-7 md:mt-9 md:flex-row md:items-end md:justify-between">
          <p className="hero-item t-lead max-w-[48ch] max-md:!text-[16px]" style={i(2)}>
            {hero.text}
          </p>
          <div className="hero-item pointer-events-auto flex shrink-0 gap-2" style={i(3)}>
            <BookButton className="whitespace-nowrap max-md:flex-1 max-md:!px-4" />
            <Button href="/#results" variant="line" className="max-md:flex-1 max-md:!px-3">
              See results
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
