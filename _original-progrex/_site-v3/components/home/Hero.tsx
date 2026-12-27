"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import type { CSSProperties } from "react";
import { hero, heroClients } from "@/content/site";
import { BookButton } from "../BookButton";
import { Brush } from "../Icons";
import { ArrowLink, Container } from "../ui";

const i = (n: number) => ({ "--i": n }) as CSSProperties;

// Full-viewport opener made of clients, side by side. The coach is nowhere in it on purpose.
// Entrance timing lives in globals.css so it can wait for the opening screen.
export function Hero() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, reduce ? 0 : 200]);

  // On phones the photos and the copy stack: the photos take whatever height the copy leaves,
  // so a long headline on a narrow screen can't run into the name tags
  return (
    <section className="hero relative flex h-svh min-h-[660px] flex-col overflow-hidden bg-ink md:block">
      <motion.div style={{ y }} className="relative mt-11 min-h-[200px] flex-1 md:absolute md:inset-0 md:mt-0">
        <ul className="hero-panels flex h-full gap-[2px]">
          {heroClients.map((c, n) => (
            <li key={c.name} className="hero-panel relative flex-1 overflow-hidden" style={i(n)}>
              <Image
                src={c.image}
                alt={`${c.name}, coached by Ajeenkya`}
                fill
                priority
                sizes="(min-width: 810px) 45vw, 70vw"
                className="object-cover"
                style={{ objectPosition: c.position }}
              />
              <div
                aria-hidden
                className="absolute -inset-x-px bottom-0 h-[45%] bg-gradient-to-t from-ink via-ink/40 to-transparent md:h-[82%] md:from-12% md:via-ink/70 md:via-45%"
              />
              <span className="tag absolute bottom-3 left-1.5 !bg-ink/85 max-md:!px-2.5 max-md:!py-1.5 !text-white text-[12px] md:bottom-auto md:left-5 md:top-[104px] md:text-[15px]">
                {c.name}
              </span>
            </li>
          ))}
        </ul>
      </motion.div>

      <Container className="pointer-events-none relative flex flex-col justify-end pb-8 pt-5 text-white md:h-full md:pb-12 md:pt-0">
        <h1 className="t-display">
          <span className="hero-item block" style={i(0)}>
            {hero.lines[0]}
          </span>
          <span className="hero-item relative block w-fit" style={i(1)}>
            {hero.lines[1]}
            <Brush className="brush absolute -bottom-[0.13em] left-0 h-[0.14em] w-full text-accent" />
          </span>
        </h1>
        <div className="mt-8 flex flex-col gap-6 md:mt-10 md:flex-row md:items-end md:justify-between">
          <p className="hero-item max-w-[480px] leading-[1.35]" style={i(2)}>
            {hero.text}
          </p>
          <div className="hero-item pointer-events-auto flex flex-wrap items-center gap-x-5 gap-y-2" style={i(3)}>
            <BookButton />
            <ArrowLink href="/#results" className="min-h-11">
              See the results
            </ArrowLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
