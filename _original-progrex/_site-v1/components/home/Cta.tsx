import Image from "next/image";
import { closing, contact, whatsappHref } from "@/content/site";
import { BookButton } from "../BookButton";
import { SplitText } from "../motion";
import { Button, Container } from "../ui";

export function Cta() {
  const missing = [!contact.bookingUrl && "booking link", !contact.whatsapp && "WhatsApp number"].filter(Boolean);

  return (
    <section id="book" className="relative z-10 overflow-hidden bg-[#020202] text-white">
      <div className="absolute inset-y-0 right-0 w-full md:w-[62%]">
        <Image
          src={closing.image}
          alt=""
          fill
          sizes="(min-width: 810px) 62vw, 100vw"
          className="object-cover object-[60%_20%]"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#020202] via-[#020202]/40 to-transparent md:bg-gradient-to-r md:from-[#020202] md:via-transparent" />
      </div>
      <Container className="relative flex min-h-[640px] flex-col justify-end gap-8 pb-12 pt-24 md:min-h-[720px] md:justify-between md:pb-16">
        <h2 className="t-display max-md:!text-[42px]">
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
              className="!bg-white/15 !text-white backdrop-blur-sm"
            >
              WhatsApp me
            </Button>
          </div>
          {missing.length > 0 && process.env.NODE_ENV === "development" && (
            <p className="t-small mt-4 text-white/60">
              Localhost note: the {missing.join(" and ")} still need adding in content/site.ts.
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
