"use client";

import Image from "next/image";
import { useState } from "react";
import type { Transformation } from "@/lib/media";
import { Reveal } from "../motion";
import { RollText } from "../ui";

const FIRST = 9;

// Before/after photos, straight from public/images/transformations
export function TransformationWall({ items }: { items: Transformation[] }) {
  const [all, setAll] = useState(false);
  const shown = all ? items : items.slice(0, FIRST);

  return (
    <div className="mb-2">
      <ul className="grid grid-cols-2 gap-2 md:grid-cols-3">
        {shown.map((t, i) => (
          <li key={t.src}>
            <Reveal delay={(i % 3) * 0.06} className="overflow-hidden rounded-lg bg-white">
              <div className="relative aspect-square">
                <Image
                  src={t.src}
                  alt={`${t.name}, before and after`}
                  fill
                  sizes="(min-width: 1200px) 371px, (min-width: 810px) 33vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="p-4 md:p-6">
                <p className="t-lead max-md:text-[16px]">{t.name}</p>
                {t.caption && <p className="mt-1 text-muted">{t.caption}</p>}
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
      {!all && items.length > FIRST && (
        <button
          type="button"
          onClick={() => setAll(true)}
          className="group mt-2 flex h-[54px] w-full items-center justify-center rounded-lg bg-ink font-medium text-white"
        >
          <RollText>{`Show all ${items.length} transformations`}</RollText>
        </button>
      )}
    </div>
  );
}
