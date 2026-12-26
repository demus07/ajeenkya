import Image from "next/image";
import { coach } from "@/content/site";
import { QuoteTick } from "../Icons";
import { Counter, Reveal } from "../motion";
import { Button, Section, SectionHeader } from "../ui";

export function Coach() {
  return (
    <Section>
      <Reveal>
        <SectionHeader
          label="About me"
          title="Built for real change"
          description="I love combining strength training, smart nutrition, and accountability to deliver lasting results."
        />
      </Reveal>
      <div className="grid gap-2 md:grid-cols-[373fr_747fr]">
        <Reveal className="relative h-[420px] overflow-hidden rounded-lg md:h-auto md:min-h-[484px]">
          <Image
            src={coach.image}
            alt={coach.name}
            fill
            sizes="(min-width: 1200px) 373px, (min-width: 810px) 33vw, 100vw"
            className="object-cover"
          />
        </Reveal>
        <div className="flex flex-col gap-2">
          <Reveal className="flex min-h-[301px] flex-col justify-between gap-10 rounded-lg bg-white p-6">
            <div>
              <div className="flex gap-0.5 text-ink/25">
                <QuoteTick className="h-[22px] w-[11px]" />
                <QuoteTick className="h-[22px] w-[11px]" />
              </div>
              <p className="t-lead text-balance mt-3 max-w-[480px]">{coach.quote}</p>
            </div>
            <div className="flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
              <p>{coach.name}</p>
              <Button href="/contact" variant="dark">
                Contact Us
              </Button>
            </div>
          </Reveal>
          <div className="grid gap-2 md:grid-cols-3">
            {coach.stats.map((s, i) => (
              <Reveal
                key={s.label}
                delay={i * 0.08}
                className="flex min-h-[175px] flex-col justify-end rounded-lg bg-white px-6 pb-6"
              >
                <p className="t-stat flex gap-1 pl-1">
                  <Counter to={s.value} />
                  <span>{s.suffix}</span>
                </p>
                <p className="text-muted">{s.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
