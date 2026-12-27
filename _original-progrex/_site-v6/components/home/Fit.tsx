import { fit } from "@/content/site";
import { Check, Cross } from "../Icons";
import { Section, SectionHeader } from "../ui";

export function Fit() {
  const cols = [
    { title: "This is for you if", items: fit.yes, yes: true },
    { title: "Don’t join if", items: fit.no, yes: false },
  ];
  return (
    <Section id="fit" className="!pt-0">
      <SectionHeader title="I don’t take everyone" description="I’d rather tell you now than three weeks in." />
      <div className="grid gap-12 md:grid-cols-2 md:gap-10">
        {cols.map((c) => (
          <div key={c.title}>
            <h3 className="t-h3 mb-5">{c.title}</h3>
            <ul className="border-t border-line">
              {c.items.map((item) => (
                <li key={item} className="flex items-baseline gap-4 border-b border-line py-4">
                  {c.yes ? (
                    <Check className="size-3.5 shrink-0 text-accent-text" />
                  ) : (
                    <Cross className="size-3 shrink-0 text-muted" />
                  )}
                  <span className={c.yes ? "font-semibold" : "text-muted"}>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
