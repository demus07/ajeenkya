"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { nav } from "@/content/site";
import { BookButton } from "./BookButton";
import { LookPicker, ModeToggle } from "./LookSwitch";
import { NavProgress } from "./NavProgress";
import { Wordmark, cx } from "./ui";

// Clear over the hero photos, solid once you scroll
export function Nav() {
  const [open, setOpen] = useState(false);
  const [top, setTop] = useState(true);
  useEffect(() => {
    const on = () => setTop(window.scrollY < 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const clear = top && !open;

  return (
    <header
      className={cx(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        clear ? "on-photo !bg-transparent" : "bg-bg text-text",
      )}
    >
      <nav className="mx-auto flex h-[72px] max-w-[1320px] items-center justify-between gap-6 px-5 md:px-10">
        <Link href="/" className="flex h-11 items-center" aria-label="Coach Ajeenkya, home">
          <Wordmark className="text-[21px] md:text-[26px]" />
        </Link>
        <ul className="hidden items-center gap-7 lg:flex">
          {nav.map((l) => (
            <li key={l.label}>
              <Link
                href={l.href}
                className="flex h-11 items-center text-[15px] font-semibold underline-offset-[6px] hover:underline"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-1">
          <div className="hidden md:block">
            <LookPicker />
          </div>
          <ModeToggle />
          <BookButton className="ml-3 !min-h-11 !px-5 !text-[15px] max-md:hidden" />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex h-11 items-center pl-2 text-[15px] font-semibold lg:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </nav>
      {open && (
        <div id="mobile-menu" className="border-t border-line px-5 pb-6 pt-2 md:px-10 lg:hidden">
          <ul>
            {nav.map((l) => (
              <li key={l.label}>
                <Link href={l.href} onClick={() => setOpen(false)} className="t-h3 flex min-h-[54px] items-center">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="-ml-3 mt-3 md:hidden">
            <LookPicker labels />
          </div>
        </div>
      )}
      <NavProgress />
    </header>
  );
}
