import { services } from "@/content/site";
import { Reveal } from "../motion";
import { ServiceCard } from "../ServiceCard";
import { Section, SectionHeader } from "../ui";

export function Services() {
  return (
    <Section id="service">
      <Reveal>
        <SectionHeader
          label="Services"
          title="Coaching Services"
          description="Everything you need to start your training journey. Clear coaching, real results."
        />
      </Reveal>
      <div className="grid items-start gap-2 md:grid-cols-3">
        {services.map((s, i) => (
          <Reveal key={s.slug} delay={i * 0.08}>
            <ServiceCard href={`/${s.slug}`} title={s.title} tagline={s.tagline} image={s.image} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
