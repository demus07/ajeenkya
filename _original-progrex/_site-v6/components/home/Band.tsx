import Image from "next/image";
import { coachName } from "@/content/site";
import { Unveil } from "../motion";
import { Container, cx } from "../ui";

// Edge-to-edge photo of him with one of his own lines
export function Band({ src, quote, position, ratio }: { src: string; quote: string; position: string; ratio?: string }) {
  return (
    <section className="on-photo">
      <Unveil className={cx("relative flex flex-col justify-end overflow-hidden", ratio ?? "min-h-[600px] md:min-h-[min(92svh,860px)]")}>
        <Image src={src} alt={coachName} fill sizes="100vw" className="object-cover" style={{ objectPosition: position }} />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-bg via-bg/50 via-40% to-transparent md:bg-gradient-to-r md:from-bg/95 md:via-bg/60 md:via-40% md:to-transparent md:to-75%"
        />
        <Container className="relative pb-12 pt-40 md:pb-20">
          <figure>
            <blockquote className="t-h2 max-w-[13ch]">{quote}</blockquote>
            <figcaption className="t-lead mt-6 text-muted">{coachName}</figcaption>
          </figure>
        </Container>
      </Unveil>
    </section>
  );
}
