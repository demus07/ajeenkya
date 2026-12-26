"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { brand, coachName, nav, socials, whatsappHref } from "@/content/site";
import { ArrowLink, RollText } from "./ui";
import { EASE } from "./motion";

export function Footer() {
  const reduce = useReducedMotion();
  return (
    <footer className="relative z-10 overflow-hidden bg-ink text-white">
      <motion.div
        className="mx-auto flex max-w-[1160px] flex-col-reverse gap-12 px-4 pb-6 pt-10 md:flex-row md:items-end md:justify-between md:pt-[94px]"
        initial={reduce ? false : { opacity: 0, scale: 0.5 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1, ease: EASE }}
      >
        <div>
          {whatsappHref && (
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="group block w-fit font-medium">
              <RollText>WhatsApp me</RollText>
            </a>
          )}
          <p className="t-display mt-2 !tracking-[-0.05em]">{brand}</p>
          <p className="mt-[26px] text-white/50">© 2026 {coachName}</p>
        </div>

        <div className="flex flex-col gap-10 md:mb-[17px] md:flex-row md:gap-[79px]">
          <div className="md:w-[97px]">
            <p className="mb-2 text-white/50">Page</p>
            <ul className="flex flex-col gap-2">
              {nav.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="group block w-fit font-medium">
                    <RollText>{l.label}</RollText>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {socials.length > 0 && (
            <div className="md:w-[97px]">
              <p className="mb-2 text-white/50">Socials</p>
              <ul className="flex flex-col gap-2">
                {socials.map((s) => (
                  <li key={s.label}>
                    <ArrowLink href={s.href} external iconClassName="size-[14px]">
                      {s.label}
                    </ArrowLink>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </motion.div>
    </footer>
  );
}
