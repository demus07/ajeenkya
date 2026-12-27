import Image from "next/image";
import { steps } from "@/content/site";
import { Check } from "./Icons";
import { Section, SectionHeader } from "./ui";

export function Process() {
  return (
    <Section id="how">
      <SectionHeader title="How it works" description="One call to see if it fits. Then one every week." />
      <ol className="grid gap-14 md:grid-cols-3 md:gap-6">
        {steps.map((s, i) => (
          <li key={s.tab} className="flex flex-col">
            <div className="relative aspect-[4/5] overflow-hidden bg-raised">
              <Image
                src={s.image}
                alt=""
                fill
                sizes="(min-width: 810px) 900px, 100vw"
                className="object-cover"
                style={{ objectPosition: s.position }}
              />
            </div>
            <h3 className="t-h3 mt-6">
              {i + 1}. {s.title}
            </h3>
            <p className="mt-3 text-muted">{s.text}</p>
            {s.note && <p className="mt-5 border-t border-line pt-5 text-[19px] font-bold">{s.note}</p>}
            {s.list.length > 0 && (
              <ul className="mt-5 flex flex-col gap-2 border-t border-line pt-5">
                {s.list.map((li) => (
                  <li key={li} className="flex items-baseline gap-3">
                    <Check className="size-3 shrink-0 text-accent-text" />
                    {li}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}
