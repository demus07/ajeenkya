import { about } from "@/content/site";
import { Check, Cross } from "../Icons";
import { Reveal } from "../motion";
import { Section, SectionHeader } from "../ui";

export function Comparison() {
  const cols = [
    { title: "Traditional coach", items: about.comparison.traditional, mine: false },
    { title: "My coaching", items: about.comparison.mine, mine: true },
  ];
  return (
    <Section>
      <Reveal>
        <SectionHeader
          label="COMPARISON"
          title="Traditional vs personalized coaching"
          description="Everything you need to understand the difference. Clear structure, real results."
          className="!mb-6"
        />
      </Reveal>
      <div className="grid gap-8 md:grid-cols-2 md:gap-2">
        {cols.map((c) => (
          <div key={c.title}>
            <p className="t-lead mb-2">{c.title}</p>
            <div className="flex flex-col gap-2">
              {c.items.map((item, i) => (
                <Reveal
                  key={item}
                  delay={i * 0.05}
                  y={30}
                  className="flex min-h-[67px] items-center gap-2.5 rounded-lg bg-white px-6"
                >
                  {c.mine ? (
                    <Check className="size-3 shrink-0 text-ink" />
                  ) : (
                    <Cross className="size-2.5 shrink-0 text-muted" />
                  )}
                  <span className={c.mine ? "text-ink" : "text-muted"}>{item}</span>
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
