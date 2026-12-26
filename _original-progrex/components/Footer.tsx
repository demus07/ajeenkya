"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { contact, footerPages, socials } from "@/content/site";
import { Wordmark } from "./Logo";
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
          <a href={contact.phoneHref} className="group block w-fit font-medium">
            <RollText>{contact.phone}</RollText>
          </a>
          <a href={contact.emailHref} className="group block w-fit font-medium">
            <RollText>{contact.email}</RollText>
          </a>
          <Wordmark className="mt-[7px] h-auto w-[300px] text-paper md:w-[360px]" />
          <p className="mt-[26px] text-white/50">{contact.credit}</p>
        </div>

        <div className="flex flex-col gap-10 md:mb-[17px] md:flex-row md:gap-[79px]">
          <div className="md:w-[97px]">
            <p className="mb-2 text-white/50">pages</p>
            <ul className="flex flex-col gap-2">
              {footerPages.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="group block w-fit font-medium">
                    <RollText>{l.label}</RollText>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:w-[97px]">
            <p className="mb-2 text-white/50">socials</p>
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
        </div>
      </motion.div>
    </footer>
  );
}
