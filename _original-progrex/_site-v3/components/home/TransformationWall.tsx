"use client";

import { useState } from "react";
import type { Story } from "@/content/site";
import { Reveal } from "../motion";
import { RollText } from "../ui";
import { BeforeAfter } from "./BeforeAfter";

const FIRST = 6;

export function TransformationWall({ items }: { items: Story[] }) {
  const [all, setAll] = useState(false);
  const shown = all ? items : items.slice(0, FIRST);

  return (
    <div className="mt-2">
      <ul className="grid gap-2 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((t, i) => (
          <li key={t.angles[0].src}>
            <Reveal delay={(i % 3) * 0.06}>
              <BeforeAfter name={t.name} angles={t.angles} />
              {t.name && (
                <p className="px-1 pb-4 pt-3 font-medium">
                  {t.name}
                  {t.result && <span className="text-muted">, {t.result}</span>}
                </p>
              )}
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
          <RollText>{`Show ${items.length - FIRST} more`}</RollText>
        </button>
      )}
    </div>
  );
}
