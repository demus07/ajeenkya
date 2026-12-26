import { fit } from "@/content/site";
import { Check, Cross } from "../Icons";
import { Reveal } from "../motion";
import { Section, SectionHeader } from "../ui";

export function Fit() {
  const cols = [
    { title: "This is for you if", items: fit.yes, yes: true },
    { title: "Don’t join if", items: fit.no, yes: false },
  ];
  return (
    <Section id="fit">
      <Reveal>
        <SectionHeader
          n="05" label="WHO IT’S FOR"
          title="Read this before you book"
          description="I’d rather tell you now than three weeks in."
          titleAs="h2"
        />
      </Reveal>
      <div className="grid gap-8 md:grid-cols-2 md:gap-2">
        {cols.map((c) => (
          <div key={c.title}>
            <h3 className="t-lead mb-3">{c.title}</h3>
            <ul className="flex flex-col gap-2">
              {c.items.map((item, i) => (
                <li key={item}>
                  <Reveal
                    delay={i * 0.05}
                    y={30}
                    className="flex min-h-[67px] items-center gap-3 rounded-lg bg-white px-6 py-4"
                  >
                    {c.yes ? (
                      <Check className="size-3.5 shrink-0 text-accent-ink" />
                    ) : (
                      <Cross className="size-2.5 shrink-0 text-muted" />
                    )}
                    <span className={c.yes ? "" : "text-muted"}>{item}</span>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
