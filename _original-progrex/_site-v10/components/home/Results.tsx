import { results, resultsIntro, resultsNote, stories, wall as clients, type Story } from "@/content/site";
import { listTransformations } from "@/lib/media";
import { ScaleNumber } from "../motion";
import { Section } from "../ui";
import { StoryRail } from "./StoryRail";
import { Wall } from "./Wall";

export function Results() {
  // His clients from content/site.ts, then any file dropped into public/images/transformations
  const wall: Story[] = [
    ...clients,
    ...listTransformations().map((t) => ({ name: t.name, result: t.caption, angles: [{ label: "Front", src: t.src }] })),
  ];

  return (
    <Section id="results" className="overflow-x-clip">
      <StoryRail title={resultsIntro.title} description={resultsIntro.text} stories={stories} />
      <div className="mt-16 md:mt-24">
        <Wall items={wall} />
      </div>
      <dl className="mt-16 grid grid-cols-2 border-t border-line md:mt-24 md:grid-cols-3">
        {results.map((r) => (
          <div key={r.name} className="border-b border-line py-6 pr-4 md:py-8 md:pr-10">
            <dt className="t-stat flex items-baseline gap-1.5">
              <ScaleNumber value={r.value} />
              <span className="text-[0.5em] normal-case">{r.unit}</span>
            </dt>
            <dd className="mt-4">
              <p className="font-semibold">{r.name}</p>
              <p className="t-small mt-1 max-w-[34ch] text-muted">{r.text}</p>
            </dd>
          </div>
        ))}
      </dl>
      <p className="t-small mt-5 max-w-[60ch] text-muted">{resultsNote}</p>
    </Section>
  );
}
