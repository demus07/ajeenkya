import Image from "next/image";
import { closing, coachName, whatsappHref } from "@/content/site";
import { BookButton } from "../BookButton";
import { SplitText } from "../motion";
import { Button, Container } from "../ui";

export function Cta() {
  return (
    <section id="book" className="relative z-10 overflow-hidden bg-ink text-white">
      <div className="absolute inset-y-0 right-0 w-full md:w-[50%]">
        <Image
          src={closing.image}
          alt={coachName}
          fill
          sizes="(min-width: 810px) 50vw, 100vw"
          className="object-cover object-[50%_12%] mix-blend-lighten"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent md:bg-gradient-to-r md:from-ink md:via-transparent" />
      </div>
      <Container className="relative flex min-h-[640px] flex-col justify-end gap-8 pb-12 pt-24 md:min-h-[720px] md:justify-between md:pb-16">
        <h2 className="t-display">
          {closing.lines.map((l, i) => (
            <SplitText key={l} text={l} className="block" delay={i * 0.08} />
          ))}
        </h2>
        <div>
          <p className="t-lead max-w-[400px]">{closing.text}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <BookButton />
            <Button
              href={whatsappHref || "/#book"}
              external={Boolean(whatsappHref)}
              className="!bg-white/15 !text-white backdrop-blur-sm hover:!bg-white/25"
            >
              WhatsApp me
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
