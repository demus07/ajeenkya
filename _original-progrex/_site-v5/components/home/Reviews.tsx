"use client";

import { useRef } from "react";
import { reviews } from "@/content/site";
import { BookButton } from "../BookButton";
import { RailButtons } from "../RailButtons";
import { Section, SectionHeader } from "../ui";

export function Reviews() {
  const rail = useRef<HTMLUListElement>(null);
  return (
    <Section id="reviews" className="!pt-0">
      <SectionHeader
        title="And in writing"
        description="Word for word, the way they wrote it."
        action={<RailButtons target={rail} label="reviews" />}
      />
      <ul
        ref={rail}
        tabIndex={0}
        aria-label="Written reviews"
        className="no-bar flex snap-x snap-mandatory overflow-x-auto border-y border-line max-md:-mx-5 max-md:scroll-px-5"
      >
        {reviews.map((r) => (
          <li key={r.name} className="w-[84vw] shrink-0 snap-start border-r border-line md:w-[420px]">
            <figure className="flex h-full flex-col justify-between gap-8 px-5 py-8 md:p-8">
              <blockquote>
                {r.title && <p className="t-h3 mb-4 !text-[22px]">{r.title}</p>}
                <p>{r.quote}</p>
              </blockquote>
              <figcaption className="font-semibold">{r.name}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <BookButton className="mt-10 max-md:w-full" />
    </Section>
  );
}
