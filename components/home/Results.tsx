import Image from "next/image";
import { coachName, featured, quotes, results, resultsIntro, resultsNote, stories, wall as clients } from "@/content/site";
import type { Story } from "@/content/site";
import { listTransformations } from "@/lib/media";
import { QuoteTick } from "../Icons";
import { Reveal, ScaleNumber } from "../motion";
import { Label, Section } from "../ui";
import { BeforeAfter } from "./BeforeAfter";
import { TransformationWall } from "./TransformationWall";

export function Results() {
  // His clients from content/site.ts, then any file dropped into public/images/transformations
  const wall: Story[] = [
    ...clients,
    ...listTransformations().map((t) => ({ name: t.name, result: t.caption, angles: [{ label: "Front", src: t.src }] })),
  ];

  return (
    <Section id="results">
      <Reveal className="mb-10 flex flex-col gap-4 md:mb-14">
        <Label n="01">RESULTS</Label>
        <h2 className="t-h3 max-w-[1000px]">
          <span className="block text-muted">{resultsIntro.start}</span>
          <span className="mt-2 block">{resultsIntro.turn}</span>
        </h2>
      </Reveal>

      <Featured />
      {stories.slice(0, 2).map((st, i) => (
        <StoryRow key={st.name} story={st} flip={i % 2 === 0} />
      ))}
      <CoachQuote>{quotes[0]}</CoachQuote>
      {stories.slice(2).map((st, i) => (
        <StoryRow key={st.name} story={st} flip={i % 2 === 0} />
      ))}
      <CoachQuote>{quotes[1]}</CoachQuote>
      <TransformationWall items={wall} />

      <div className="mt-2 grid grid-cols-2 gap-2 md:grid-cols-3">
        {results.map((r, i) => (
          <Reveal
            key={r.name}
            delay={(i % 3) * 0.08}
            className="flex h-full min-h-[210px] flex-col justify-between gap-6 rounded-lg bg-white p-4 md:min-h-[270px] md:p-6"
          >
            <p className="t-stat flex items-baseline gap-1.5 max-md:!text-[52px]">
              <ScaleNumber value={r.value} />
              <span className="text-[24px] text-accent-ink md:text-[32px]">{r.unit}</span>
            </p>
            <div>
              <p className="t-lead max-md:!text-[16px]">{r.name}</p>
              <p className="mt-2 text-muted">{r.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <p className="t-small mt-4 max-w-[560px] text-muted">{resultsNote}</p>

    </Section>
  );
}

function Featured() {
  return (
    <div className="grid gap-2 md:grid-cols-[498fr_622fr]">
      <Reveal className="relative h-[460px] overflow-hidden rounded-lg md:h-auto md:min-h-[640px]">
        <Image
          src={featured.image}
          alt={`${featured.name} on stage at ${featured.result}`}
          fill
          sizes="(min-width: 1200px) 498px, (min-width: 810px) 45vw, 100vw"
          className="object-cover object-top"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-6 pt-24 text-white">
          <h3 className="t-h3">{featured.name}</h3>
          <p className="mt-2 text-white/80">{featured.result}</p>
        </div>
      </Reveal>
      <div className="flex flex-col gap-2">
        <div className="grid gap-2 md:grid-cols-2">
          {[
            [featured.startLabel, featured.start],
            [featured.endLabel, featured.end],
          ].map(([label, text], i) => (
            <Reveal
              key={label}
              delay={i * 0.08}
              className={`flex min-h-[150px] flex-col justify-between gap-6 rounded-lg p-6 ${i ? "bg-ink text-white" : "bg-white"}`}
            >
              <p className={i ? "tag -ml-1 w-fit" : "py-[7px] text-muted"}>{label}</p>
              <p className="t-lead">{text}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="flex flex-1 flex-col justify-between gap-8 rounded-lg bg-white p-6">
          <div className="flex gap-0.5 text-ink/25">
            <QuoteTick className="h-[22px] w-[11px]" />
            <QuoteTick className="h-[22px] w-[11px]" />
          </div>
          <blockquote className="t-lead max-w-[500px]">{featured.quote}</blockquote>
        </Reveal>
        <Reveal>
          <BeforeAfter name={featured.name} angles={[{ label: "Front", src: featured.beforeAfter }]} />
        </Reveal>
      </div>
    </div>
  );
}

function StoryRow({ story, flip }: { story: Story; flip: boolean }) {
  return (
    <div className={`mt-2 grid gap-2 ${flip ? "md:grid-cols-[1fr_640px]" : "md:grid-cols-[640px_1fr]"} max-lg:md:grid-cols-2`}>
      <Reveal className={flip ? "md:order-2" : ""}>
        <BeforeAfter name={story.name} angles={story.angles} big />
      </Reveal>
      <Reveal delay={0.08} className="flex flex-col justify-between gap-10 rounded-lg bg-white p-6 md:p-8">
        <p className="t-lead">{story.name}</p>
        <div>
          <h3 className="t-h3 text-balance">{story.result}</h3>
          {story.quote ? (
            <blockquote className="t-lead mt-5 max-w-[440px] text-muted">“{story.quote}”</blockquote>
          ) : (
            <p className="t-lead mt-5 max-w-[440px] text-muted">{story.text}</p>
          )}
        </div>
      </Reveal>
    </div>
  );
}

function CoachQuote({ children }: { children: string }) {
  return (
    <Reveal className="mt-2 rounded-lg bg-ink px-6 py-14 text-white md:px-8 md:py-20">
      <figure>
        <blockquote className="t-h3 max-w-[900px] text-balance">{children}</blockquote>
        <figcaption className="mt-6 text-accent">{coachName}</figcaption>
      </figure>
    </Reveal>
  );
}
