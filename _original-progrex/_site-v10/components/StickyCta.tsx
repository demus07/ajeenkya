"use client";

import { useEffect, useState } from "react";
import { BookButton } from "./BookButton";
import { cx } from "./ui";

// Phones only: the booking button stays in reach, except over the hero and the start form,
// which already have their own
export function StickyCta() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const seen = new Set<Element>();
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      setOn(seen.size === 0);
    });
    document.querySelectorAll(".hero, #start").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <div
      inert={!on}
      className={cx(
        "fixed inset-x-0 bottom-0 z-40 border-t border-line bg-bg px-5 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 transition-transform duration-300 md:hidden",
        on ? "translate-y-0" : "translate-y-full",
      )}
    >
      <BookButton className="w-full" />
    </div>
  );
}
