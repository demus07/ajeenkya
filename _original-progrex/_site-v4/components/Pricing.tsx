import { community, included, planHref, plans } from "@/content/site";
import { Check } from "./Icons";
import { WeekBars } from "./motion";
import { Button, Section, SectionHeader } from "./ui";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export function Pricing() {
  return (
    <Section id="plans" className="bg-surface">
      <SectionHeader title="Three plans. Same coaching." description="You only choose how long. I don’t do monthly plans." />
      <div className="mb-14 flex flex-col gap-4 bg-accent p-6 text-on-accent md:mb-20 md:flex-row md:items-end md:justify-between md:gap-10 md:p-10">
        <div>
          <p className="font-bold">{community.title}, in every plan</p>
          <p className="t-h2 mt-3 !text-[clamp(26px,3.7vw,54px)]">{community.lines.join(" ")}</p>
        </div>
        <p className="t-lead max-w-[30ch] md:shrink-0">{community.text}</p>
      </div>
      <div className="grid gap-14 md:grid-cols-3 md:gap-0 md:divide-x md:divide-line">
        {plans.map((p) => (
          <div key={p.weeks} className="flex flex-col md:px-8 md:first:pl-0 md:last:pr-0">
            <h3 className="t-h3">{p.weeks} weeks</h3>
            <div className="mt-5">
              <WeekBars weeks={p.weeks} />
            </div>
            <p className="t-stat mt-8">{inr(p.price)}</p>
            <p className="mt-2 text-muted">about {inr(Math.round(p.price / p.weeks))} a week</p>
            <p className="mb-8 mt-5">{p.text}</p>
            <Button href={planHref(p.weeks) || "/#start"} external={Boolean(planHref(p.weeks))} className="mt-auto w-full">
              {`Start with ${p.weeks} weeks`}
            </Button>
          </div>
        ))}
      </div>
      <h3 className="t-h3 mt-16 md:mt-20">Every plan includes</h3>
      <ul className="mt-5 grid border-t border-line md:grid-cols-3 md:gap-x-8">
        {included.map((f) => (
          <li key={f} className="flex items-baseline gap-3 border-b border-line py-4 font-semibold">
            <Check className="size-3.5 shrink-0 text-accent-text" />
            {f}
          </li>
        ))}
      </ul>
    </Section>
  );
}
