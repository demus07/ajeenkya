import Image from "next/image";
import { coach, coachName } from "@/content/site";
import { QuoteTick } from "../Icons";
import { Counter, Reveal } from "../motion";
import { Section, SectionHeader } from "../ui";

export function Coach() {
  return (
    <Section id="coach">
      <Reveal>
        <SectionHeader n="09" label="YOUR COACH" title={coach.title} description={coach.description} titleAs="h2" />
      </Reveal>
      <div className="grid gap-2 md:grid-cols-[430fr_690fr]">
        <Reveal className="h-[500px] md:h-[570px]">
          <div className="grid h-full grid-cols-2 gap-[2px] overflow-hidden rounded-lg">
            {[
              ["Before", coach.before],
              ["After", coach.after],
            ].map(([label, src]) => (
              <div key={label} className="relative">
                <Image
                  src={src}
                  alt={`${coachName}, ${label.toLowerCase()}`}
                  fill
                  sizes="(min-width: 810px) 440px, 400px"
                  className="object-cover"
                />
                <span className="tag absolute bottom-3 left-3">{label}</span>
              </div>
            ))}
          </div>
        </Reveal>
        <div className="flex flex-col gap-2">
          <div className="grid flex-1 gap-2 md:grid-cols-[1fr_270px]">
            <Reveal className="flex flex-col justify-between gap-10 rounded-lg bg-white p-6">
              <div>
                <div className="flex gap-0.5 text-ink/25">
                  <QuoteTick className="h-[22px] w-[11px]" />
                  <QuoteTick className="h-[22px] w-[11px]" />
                </div>
                <p className="t-lead mt-4 max-w-[520px]">{coach.quote}</p>
              </div>
              <p>{coachName}</p>
            </Reveal>
            <Reveal delay={0.08} className="relative h-[360px] overflow-hidden rounded-lg md:h-auto">
              <Image
                src={coach.stage}
                alt={`${coachName} with his ICN competitor medal`}
                fill
                sizes="(min-width: 810px) 270px, 100vw"
                className="object-cover object-top"
              />
            </Reveal>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {coach.stats.map((s, i) => (
              <Reveal
                key={s.label}
                delay={i * 0.08}
                className="flex min-h-[130px] flex-col justify-end rounded-lg bg-white p-3 md:min-h-[190px] md:p-6"
              >
                <p className="t-stat flex items-baseline !text-[44px] md:!text-[72px]">
                  <Counter to={s.value} />
                  <span className={s.suffix.length > 1 ? "ml-1 text-[22px] md:ml-1.5 md:text-[32px]" : ""}>{s.suffix.trim()}</span>
                </p>
                <p className="text-muted max-md:text-[13px]">{s.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
