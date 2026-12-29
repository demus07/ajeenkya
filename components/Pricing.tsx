import Image from "next/image";
import { app, community, included, planHref, plans } from "@/content/site";
import { ArrowUpRight, Check } from "./Icons";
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
      <div className="mt-6 grid gap-8 lg:grid-cols-[2fr_1fr]">
        <ul className="grid content-start border-t border-line md:grid-cols-2 md:gap-x-8">
          {included.map((f) => (
            <li key={f} className="flex items-center gap-3 border-b border-line py-5 font-semibold">
              <Check className="size-3.5 shrink-0 text-accent-text" />
              {f}
            </li>
          ))}
        </ul>
        <a
          href={app.href}
          target="_blank"
          rel="noopener"
          className="group flex flex-col justify-between gap-6 bg-raised p-6 transition-colors hover:bg-line md:p-7"
        >
          <span>
            <Image src={app.logoOnDark} alt={app.name} width={960} height={129} sizes="240px" className="light-hidden h-auto w-[240px]" />
            <Image src={app.logoOnLight} alt={app.name} width={960} height={129} sizes="240px" className="dark-hidden h-auto w-[240px]" />
          </span>
          <span>
            <span className="block">{app.text}</span>
            <span className="mt-2 inline-flex items-center gap-1 font-bold underline underline-offset-[6px]">
              {app.link}
              <ArrowUpRight className="size-4" />
            </span>
          </span>
        </a>
      </div>
    </Section>
  );
}
