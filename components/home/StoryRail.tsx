"use client";

import { useRef } from "react";
import type { Story } from "@/content/site";
import { RailButtons } from "../RailButtons";
import { SectionHeader } from "../ui";
import { BeforeAfter } from "./BeforeAfter";

// One client at a time, told big. Swipe on a phone, arrows on a computer.
export function StoryRail({ title, description, stories }: { title: string; description: string; stories: Story[] }) {
  const rail = useRef<HTMLUListElement>(null);
  return (
    <>
      <SectionHeader title={title} description={description} action={<RailButtons target={rail} label="clients" />} />
      <ul
        ref={rail}
        tabIndex={0}
        aria-label="Client stories"
        className="no-bar -mr-5 flex snap-x snap-mandatory gap-5 overflow-x-auto pr-5 max-md:-ml-5 max-md:scroll-px-5 max-md:pl-5 md:-mr-10 md:gap-10 md:pr-10"
      >
        {stories.map((s) => (
          <li
            key={s.name}
            className="grid w-[86vw] shrink-0 snap-start content-start gap-5 md:w-[min(1080px,88%)] md:grid-cols-[1.55fr_1fr] md:gap-10"
          >
            <BeforeAfter name={s.name} angles={s.angles} />
            <div className="flex flex-col md:pb-14 md:pt-1">
              <h3 className="t-h3 md:!text-[clamp(30px,3.1vw,46px)]">{s.result}</h3>
              {s.text && <p className="t-lead mt-4 text-muted">{s.text}</p>}
              {s.quote && <blockquote className="t-lead mt-4">“{s.quote}”</blockquote>}
              <p className="mt-5 font-semibold md:mt-auto">{s.name}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
