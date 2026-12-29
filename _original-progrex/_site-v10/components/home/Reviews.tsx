"use client";

import { reviews } from "@/content/site";
import { BookButton } from "../BookButton";
import { Drift } from "../Drift";
import { Section } from "../ui";

export function Reviews() {
  return (
    <Section id="reviews" className="overflow-x-clip !pt-0">
      <Drift
        title="And in writing"
        description="Word for word, the way they wrote it."
        label="written reviews"
        items={reviews}
        speed={28}
        gap="gap-0"
        className="border-y border-line"
        render={(r, _, copy) => (
          <li
            key={r.name + copy}
            aria-hidden={copy || undefined}
            className="w-[82vw] max-w-[440px] shrink-0 border-r border-line md:w-[440px]"
          >
            <figure className="flex h-full flex-col justify-between gap-8 px-6 py-8 md:p-9">
              <blockquote>
                {r.title && <p className="t-h3 mb-4 !text-[22px]">{r.title}</p>}
                <p>{r.quote}</p>
              </blockquote>
              <figcaption className="font-semibold">{r.name}</figcaption>
            </figure>
          </li>
        )}
      />
      <BookButton className="mt-10 max-md:w-full" />
    </Section>
  );
}
