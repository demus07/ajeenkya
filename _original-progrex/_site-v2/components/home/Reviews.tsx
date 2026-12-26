import { reviews } from "@/content/site";
import { Reveal } from "../motion";
import { Section, SectionHeader } from "../ui";

export function Reviews() {
  return (
    <Section id="reviews">
      <Reveal>
        <SectionHeader
          n="03" label="REVIEWS"
          title="And in writing"
          description="Word for word, the way they wrote it."
          titleAs="h2"
        />
      </Reveal>
      <div className="flex snap-x snap-mandatory gap-2 overflow-x-auto [scrollbar-width:none] max-md:-mx-4 max-md:scroll-px-4 max-md:px-4 md:grid md:grid-cols-3 md:overflow-visible [&::-webkit-scrollbar]:hidden">
        {reviews.map((r, i) => (
          <Reveal key={r.name} delay={(i % 3) * 0.08} className="rounded-lg bg-white max-md:w-[80vw] max-md:shrink-0 max-md:snap-start">
            <figure className="flex h-full flex-col justify-between gap-10 p-6 md:min-h-[300px]">
              <blockquote>
                {r.title && <p className="t-lead mb-4 text-balance">{r.title}</p>}
                <p className="leading-[1.4]">{r.quote}</p>
              </blockquote>
              <figcaption className="text-muted">{r.name}</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
