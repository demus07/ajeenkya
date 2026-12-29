"use client";

import type { RefObject } from "react";
import { Chevron } from "./Icons";

// Previous / next for any sideways strip
export function RailButtons({ target, label }: { target: RefObject<HTMLElement | null>; label: string }) {
  return (
    <div className="flex gap-2 max-md:hidden">
      {([-1, 1] as const).map((d) => (
        <button
          key={d}
          type="button"
          aria-label={d < 0 ? `Previous ${label}` : `More ${label}`}
          onClick={() => {
            const el = target.current;
            el?.scrollBy({ left: d * (el.firstElementChild?.clientWidth ?? 300), behavior: "smooth" });
          }}
          className="flex size-14 items-center justify-center border border-line transition-colors hover:bg-raised"
        >
          <Chevron dir={d < 0 ? "left" : "right"} className="size-9" />
        </button>
      ))}
    </div>
  );
}
