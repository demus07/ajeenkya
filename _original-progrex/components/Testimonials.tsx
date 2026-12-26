import Image from "next/image";
import type { Testimonial } from "@/content/site";
import { Reveal } from "./motion";
import { Section, SectionHeader } from "./ui";

export function Testimonials({ items }: { items: Testimonial[] }) {
  return (
    <Section>
      <Reveal>
        <SectionHeader
          label="TESTIMONIALS"
          title="What clients say"
          description="Real feedback from clients who followed the program and saw measurable results."
        />
      </Reveal>
      <div className="grid gap-2 md:grid-cols-3">
        {items.map((t, i) => (
          <Reveal
            key={t.name + i}
            delay={(i % 3) * 0.08}
            className="flex min-h-[220px] flex-col justify-between gap-10 rounded-lg bg-white p-6 md:min-h-[336px]"
          >
            <div>
              <Image
                src={t.avatar}
                alt={t.name}
                width={49}
                height={49}
                className="size-[49px] rounded-[4px] object-cover"
              />
              <p className="t-lead text-balance mt-6">{t.quote}</p>
            </div>
            <div>
              <p>{t.name}</p>
              <p className="t-small mt-1 text-muted">{t.role}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
