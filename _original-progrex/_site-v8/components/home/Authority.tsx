import Image from "next/image";
import { coach, coachName } from "@/content/site";
import { BookButton } from "../BookButton";
import { Unveil } from "../motion";
import { Container } from "../ui";

// The second screen. His portrait takes half the page, his own before sits in the corner of it.
export function Authority() {
  return (
    <section id="coach" className="on-photo relative overflow-hidden">
      <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-[52%]">
        <Unveil className="relative h-[112vw] max-h-[720px] lg:h-full lg:max-h-none">
          <Image
            src={coach.portrait}
            alt={coachName}
            fill
            sizes="(min-width: 1200px) 60vw, 100vw"
            className="object-cover object-[50%_14%]"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-bg via-transparent via-35% to-transparent lg:bg-gradient-to-r lg:from-bg lg:via-bg/20 lg:via-30%"
          />
          <figure className="absolute bottom-5 right-5 w-[104px] md:bottom-10 md:right-10 md:w-[170px]">
            <div className="relative aspect-[3/4]">
              <Image src={coach.before} alt={`${coachName} before he started`} fill sizes="170px" className="object-cover" />
            </div>
            <figcaption className="t-small mt-2 font-semibold">Me, before</figcaption>
          </figure>
        </Unveil>
      </div>
      <Container className="relative">
        <div className="flex flex-col justify-center pb-20 pt-8 lg:min-h-[min(100svh,980px)] lg:w-[56%] lg:py-28">
          <p className="t-lead font-semibold">{coachName}</p>
          <p className="t-lead text-muted">{coach.role}</p>
          <h2 className="t-h2 mt-6 max-w-[15ch] md:mt-8">{coach.title}</h2>
          <p className="t-lead mt-6 max-w-[42ch] text-muted">{coach.text}</p>
          <dl className="mt-10 max-w-[560px] border-t border-line">
            {coach.record.map((r) => (
              <div key={r.label} className="grid grid-cols-[116px_1fr] items-baseline gap-4 border-b border-line py-4 md:grid-cols-[170px_1fr]">
                <dt className="t-h3">{r.value}</dt>
                <dd className="text-muted">{r.label}</dd>
              </div>
            ))}
          </dl>
          <BookButton className="mt-10 self-start max-md:w-full">Book a free call with me</BookButton>
        </div>
      </Container>
    </section>
  );
}
