"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { nav } from "@/content/site";
import { BookButton } from "./BookButton";
import { NavProgress } from "./NavProgress";
import { RollText, Wordmark } from "./ui";
import { EASE } from "./motion";

export function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-4 z-50">
      <div className="mx-auto max-w-[1160px] px-4">
        <nav className="relative rounded-lg bg-ink px-6 text-white">
          <div className="flex h-[68px] items-center justify-between">
            <Link href="/" className="flex h-11 items-center">
              <Wordmark className="mt-0.5 text-[30px]" />
            </Link>

            <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-4 lg:flex">
              {nav.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="group block py-2 font-medium">
                    <RollText>{l.label}</RollText>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="hidden lg:block">
              <BookButton />
            </div>

            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="flex h-11 items-center gap-3 text-[14px] lg:hidden"
            >
              <span className="relative block h-[1.2em] overflow-hidden">
                <motion.span
                  className="flex flex-col"
                  animate={{ y: open ? "-1.2em" : 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                >
                  <span className="h-[1.2em]">Menu</span>
                  <span className="h-[1.2em]">Close</span>
                </motion.span>
              </span>
              <span className="relative block h-3 w-4">
                <motion.span
                  className="absolute left-0 top-[3px] h-[1.5px] w-4 bg-white"
                  animate={open ? { top: 5, rotate: 45 } : { top: 3, rotate: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                />
                <motion.span
                  className="absolute left-0 top-[8px] h-[1.5px] w-4 bg-white"
                  animate={open ? { top: 5, rotate: -45 } : { top: 8, rotate: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                />
              </span>
            </button>
          </div>

          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                id="mobile-menu"
                key="menu"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="overflow-hidden lg:hidden"
              >
                <ul className="flex flex-col items-center pb-6 pt-2 text-[16px] font-medium">
                  {[...nav, { label: "Book a free call", href: "/#book" }].map((l) => (
                    <li key={l.label}>
                      <Link href={l.href} onClick={() => setOpen(false)} className="group block px-4 py-3">
                        <RollText>{l.label}</RollText>
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
          <NavProgress />
        </nav>
      </div>
    </header>
  );
}
