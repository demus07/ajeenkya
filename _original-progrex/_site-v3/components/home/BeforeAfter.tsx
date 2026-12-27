"use client";

import Image from "next/image";
import { useState } from "react";
import { cx } from "../ui";

// His before and after, side by side in one photo, with a switch when there is more than one angle
export function BeforeAfter({
  name,
  angles,
  big,
}: {
  name?: string;
  angles: { label: string; src: string }[];
  big?: boolean;
}) {
  const [active, setActive] = useState(0);
  return (
    <div className="relative aspect-[1080/918] overflow-hidden rounded-lg bg-ink">
      {angles.map((a, i) => (
        <Image
          key={a.src}
          src={a.src}
          alt={i === active ? `${name ?? "Client"}, before and after, ${a.label.toLowerCase()} view` : ""}
          fill
          sizes={big ? "(min-width: 1200px) 640px, (min-width: 810px) 50vw, 100vw" : "(min-width: 1200px) 620px, (min-width: 810px) 50vw, 100vw"}
          className={cx("object-cover transition-opacity duration-500", i === active ? "opacity-100" : "opacity-0")}
        />
      ))}
      <span className="tag absolute left-3 top-3 !bg-ink/85 !text-white max-md:!px-3 max-md:!py-1.5 max-md:text-[12px]">Before</span>
      <span className="tag absolute right-3 top-3 max-md:!px-3 max-md:!py-1.5 max-md:text-[12px]">After</span>
      {angles.length > 1 && (
        <div className="absolute inset-x-0 bottom-3 flex justify-center">
          <div role="group" aria-label="Photo angle" className="flex rounded-[4px] bg-ink/85 p-1">
            {angles.map((a, i) => (
              <button
                key={a.label}
                type="button"
                aria-pressed={i === active}
                onClick={() => setActive(i)}
                className={cx(
                  "min-h-9 rounded-[3px] px-3.5 text-[14px] font-medium transition-colors",
                  i === active ? "bg-accent text-ink" : "text-white hover:bg-white/15",
                )}
              >
                {a.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
