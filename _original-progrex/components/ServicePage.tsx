import Image from "next/image";
import { serviceDetails, services, type ServiceSlug } from "@/content/site";
import { ClipboardIcon, UsersIcon } from "./Icons";
import { Reveal, SplitText } from "./motion";
import { PageHero } from "./PageHero";
import { Pricing } from "./Pricing";
import { ServiceCard } from "./ServiceCard";
import { Testimonials } from "./Testimonials";
import { Label, PageBody, Section, cx } from "./ui";

function ListCard({ icon, title, items }: { icon: React.ReactNode; title: string; items: string[] }) {
  return (
    <Reveal className="flex flex-1 flex-col justify-between gap-12 rounded-lg bg-white px-6 pb-6 pt-10">
      {icon}
      <div>
        <p className="t-lead">{title}</p>
        <ul className="mt-2 text-muted">
          {items.map((i) => (
            <li key={i}>· {i}</li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

// Shared template behind /1-1-coaching, /group-coaching and /online-coaching
export function ServicePage({ slug }: { slug: ServiceSlug }) {
  const s = serviceDetails[slug];
  const others = s.others.map((o) => services.find((x) => x.slug === o)!);

  return (
    <>
      <PageHero image={s.hero} title={s.title} />
      <PageBody>
        <Section>
          <Reveal>
            <p className="text-muted">{s.kicker}</p>
          </Reveal>
          <h2 className="t-h3 mb-6 mt-4 max-w-[1000px] text-balance">
            <SplitText text={s.statement} stagger={0.02} />
          </h2>
          <div className="grid gap-2 md:grid-cols-2">
            <Reveal className="relative h-[320px] overflow-hidden rounded-lg md:h-auto md:min-h-[517px]">
              <Image
                src={s.detailImage}
                alt=""
                fill
                sizes="(min-width: 1200px) 560px, (min-width: 810px) 50vw, 100vw"
                className="object-cover"
              />
            </Reveal>
            <div className="flex flex-col gap-2">
              <ListCard icon={<ClipboardIcon className="size-6" />} title="Included Items" items={s.included} />
              <ListCard icon={<UsersIcon className="size-6" />} title="Target Audience" items={s.audience} />
            </div>
          </div>
        </Section>

        <Section>
          <div className="mb-6 flex flex-col gap-4">
            <Reveal>
              <Label>COACHING PROCESS</Label>
            </Reveal>
            <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between md:gap-6">
              <h3 className="t-h3">
                <SplitText text="Your coaching journey" />
              </h3>
              <p className="text-balance text-muted md:max-w-[340px] md:text-right">
                <SplitText text="Everything you need to understand how each program works. Clear structure, real results." stagger={0.015} />
              </p>
            </div>
          </div>
          <div className="grid gap-2 md:grid-cols-2">
            {s.process.map((p, i) => (
              <Reveal
                key={p.title}
                delay={(i % 2) * 0.08}
                className="flex min-h-[206px] flex-col justify-between gap-10 rounded-lg bg-white px-6 pb-6 pt-10"
              >
                <p className="t-lead">{String(i + 1).padStart(2, "0")}</p>
                <div>
                  <p className="t-lead">{p.title}</p>
                  <p className="mt-2 max-w-[512px] text-balance text-muted">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        <Testimonials items={s.testimonials} />

        <Section>
          <div className="mb-6 flex flex-col gap-4">
            <Reveal>
              <Label>SERVICES</Label>
            </Reveal>
            <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between md:gap-6">
              <h3 className="t-h3">
                <SplitText text="Other ways to train" />
              </h3>
              <p className="text-balance text-muted md:max-w-[340px] md:text-right">
                <SplitText text="Explore additional coaching options designed to fit different goals, styles, and levels." stagger={0.015} />
              </p>
            </div>
          </div>
          <div className={cx("grid items-start gap-6", others.length > 1 && "md:grid-cols-2")}>
            {others.map((o) => (
              <Reveal key={o.slug}>
                <ServiceCard
                  href={`/${o.slug}`}
                  title={o.title}
                  tagline={o.tagline}
                  image={o.image}
                  wide={others.length === 1}
                />
              </Reveal>
            ))}
          </div>
        </Section>

        <Pricing />
      </PageBody>
    </>
  );
}
