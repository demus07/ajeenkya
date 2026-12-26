import { community, included, plans } from "@/content/site";
import { BookButton } from "./BookButton";
import { CheckCircle } from "./Icons";
import { Reveal, WeekBars } from "./motion";
import { Section, SectionHeader } from "./ui";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export function Pricing() {
  return (
    <Section id="plans">
      <Reveal>
        <SectionHeader
          n="07"
          label="PLANS"
          title="Three plans. Same coaching."
          description="You only choose how long. I don’t do monthly plans."
          titleAs="h2"
        />
      </Reveal>
      <Reveal className="mb-2 flex flex-col gap-6 rounded-lg bg-ink p-6 text-white md:flex-row md:items-end md:justify-between md:p-8">
        <div>
          <p className="tag -ml-1 w-fit">{community.title}</p>
          <p className="t-h3 mt-6">
            <span className="block">{community.lines[0]}</span>
            <span className="block text-accent">{community.lines[1]}</span>
          </p>
        </div>
        <p className="t-lead max-w-[330px] text-white/80">{community.text}</p>
      </Reveal>
      <div className="grid gap-2 md:grid-cols-3">
        {plans.map((p, i) => (
          <Reveal key={p.weeks} delay={i * 0.08} className="flex flex-col rounded-lg bg-white p-6">
            <h3 className="t-lead">{p.weeks} weeks</h3>
            <div className="mt-6">
              <WeekBars weeks={p.weeks} />
            </div>
            <p className="t-stat mt-8">{inr(p.price)}</p>
            <p className="mt-2 text-muted">about {inr(Math.round(p.price / p.weeks))} a week</p>
            <div className="dotted mt-6" />
            <p className="mb-8 mt-6 leading-[1.35]">{p.text}</p>
            <BookButton variant="dark" className="mt-auto w-full">{`Start with ${p.weeks} weeks`}</BookButton>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-2 rounded-lg bg-white p-6">
        <h3 className="t-lead">Every plan includes</h3>
        <ul className="mt-6 grid gap-x-6 gap-y-3 md:grid-cols-3">
          {included.map((f) => (
            <li key={f} className="flex items-center gap-2.5">
              <CheckCircle className="size-4 shrink-0" />
              {f}
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
