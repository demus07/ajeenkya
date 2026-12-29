"use client";

import Image from "next/image";
import { useState } from "react";
import { cx } from "../ui";

// Before and after, side by side in one photo, with a switch when there is more than one angle
export function BeforeAfter({ name, angles }: { name?: string; angles: { label: string; src: string }[] }) {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div className="relative aspect-[1080/918] overflow-hidden bg-raised">
        {angles.map((a, i) => (
          <Image
            key={a.src}
            src={a.src}
            alt={i === active ? `${name ?? "Client"}, before and after, ${a.label.toLowerCase()} view` : ""}
            fill
            sizes="(min-width: 1200px) 760px, (min-width: 810px) 60vw, 90vw"
            className={cx("object-cover transition-opacity duration-500", i === active ? "opacity-100" : "opacity-0")}
          />
        ))}
      </div>
      <div className="mt-3 flex min-h-11 items-center justify-between gap-4">
        <p className="grid flex-1 grid-cols-2 text-[15px] font-semibold">
          <span className="text-muted">Before</span>
          <span>After</span>
        </p>
        {angles.length > 1 && (
          <div role="group" aria-label="Photo angle" className="flex">
            {angles.map((a, i) => (
              <button
                key={a.label}
                type="button"
                aria-pressed={i === active}
                onClick={() => setActive(i)}
                className={cx(
                  "min-h-11 px-3 text-[15px] font-semibold underline-offset-[6px]",
                  i === active ? "underline decoration-2" : "text-muted hover:text-text",
                )}
              >
                {a.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
