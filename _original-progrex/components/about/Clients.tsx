import Image from "next/image";
import { about } from "@/content/site";
import { Reveal } from "../motion";
import { Section, SectionHeader } from "../ui";

export function Clients() {
  return (
    <Section>
      <Reveal>
        <SectionHeader
          label="CLIENTS"
          title="Working with dedicated individuals"
          description="Working with individuals and professionals committed to real, lasting results."
          className="!mb-6"
        />
      </Reveal>
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
        {about.logos.map((src, i) => (
          <Reveal
            key={src}
            delay={(i % 4) * 0.05}
            y={30}
            className="flex h-[89px] items-center justify-center rounded-lg bg-white px-6"
          >
            <span className="relative block h-[27px] w-full">
              <Image src={src} alt="Client logo" fill sizes="228px" className="object-contain" />
            </span>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
