import Image from "next/image";
import { featured, results, resultsIntro, resultsNote } from "@/content/site";
import { listTransformations } from "@/lib/media";
import { QuoteTick } from "../Icons";
import { Reveal, ScaleNumber } from "../motion";
import { Label, Section } from "../ui";
import { TransformationWall } from "./TransformationWall";

export function Results() {
  const wall = listTransformations();

  return (
    <Section id="results">
      <Reveal className="mb-10 flex flex-col gap-4 md:mb-14">
        <Label n="01">RESULTS</Label>
        <h2 className="t-h3 max-w-[1000px]">
          <span className="block text-muted">{resultsIntro.start}</span>
          <span className="mt-2 block">{resultsIntro.turn}</span>
        </h2>
      </Reveal>

      {wall.length > 0 && <TransformationWall items={wall} />}

      <Featured />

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

      {wall.length === 0 && process.env.NODE_ENV === "development" && <WallPlaceholder />}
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
        <div className="grid grid-cols-2 gap-2">
          {featured.gallery.map((src, i) => (
            <Reveal key={src} delay={i * 0.08} className="relative h-[190px] overflow-hidden rounded-lg md:h-[260px]">
              <Image
                src={src}
                alt={`${featured.name} ${i ? "on stage" : "training in the gym"}`}
                fill
                sizes="(min-width: 1200px) 310px, 50vw"
                className="object-cover object-top"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}

// Development only: shows where the before/after wall lands. Never ships.
function WallPlaceholder() {
  return (
    <div className="mt-10 rounded-lg border border-dashed border-ink/30 p-6">
      <p className="t-lead">Before and after wall</p>
      <p className="mt-2 max-w-[620px] text-muted">
        Waiting on Ajeenkya’s photos. Drop them into public/images/transformations, named like “Khushi Sharma - 10 kg in
        6 months.jpg”, and they appear right under the headline above. This box only shows on localhost.
      </p>
      <div className="mt-6 grid grid-cols-2 gap-2 md:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className={`grid aspect-square grid-cols-2 gap-px ${i > 1 ? "max-md:hidden" : ""}`}>
            <span className="flex items-end rounded-l-lg bg-ink/[0.06] p-3 text-muted">Before</span>
            <span className="flex items-end rounded-r-lg bg-ink/[0.12] p-3">After</span>
          </div>
        ))}
      </div>
    </div>
  );
}
