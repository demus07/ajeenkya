import Image from "next/image";
import { beyond } from "@/content/site";
import { BookButton } from "../BookButton";
import { Container } from "../ui";

// Teaser for the April 2027 client calendar shoot
export function Beyond() {
  return (
    <section id="calendar" className="on-photo">
      <div className="grid lg:grid-cols-2">
        <div className="grid h-[420px] grid-cols-3 gap-[2px] md:h-[600px] lg:order-2 lg:h-[780px]">
          {beyond.images.map((src, i) => (
            <div key={src} className="relative overflow-hidden">
              <Image
                src={src}
                alt="Client portfolio shoot"
                fill
                // Cropped from the sides, so the photo renders far wider than its column
                sizes="(min-width: 1200px) 640px, (min-width: 810px) 500px, 340px"
                className="object-cover"
                style={{ objectPosition: i === 1 ? "62% 20%" : "40% 20%" }}
              />
            </div>
          ))}
        </div>
        <Container className="flex flex-col justify-center py-16 lg:mr-0 lg:max-w-[660px] lg:pr-16">
          <h2 className="t-h2">{beyond.lines.join(" ")}</h2>
          <p className="t-lead mt-6 max-w-[44ch] text-muted">{beyond.text}</p>
          <p className="t-lead mt-4 max-w-[44ch] text-muted">{beyond.note}</p>
          <BookButton className="mt-9 self-start max-md:w-full">{beyond.cta}</BookButton>
        </Container>
      </div>
    </section>
  );
}
