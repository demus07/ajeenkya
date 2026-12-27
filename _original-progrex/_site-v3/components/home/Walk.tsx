"use client";

import Image from "next/image";
import { coachName, reels, walk } from "@/content/site";
import { Reveal } from "../motion";
import { Section, SectionHeader, cx } from "../ui";
import { PlayMark, useVideoModal } from "./VideoRow";

// His own shoots. Two of them already carry his quotes, so they run uncropped.
const photos = [
  { src: "/images/portfolio/sea.jpg", cls: "col-span-2 aspect-[3/2] lg:col-span-4", sizes: "(min-width: 1200px) 750px, 100vw" },
  { src: "/images/portfolio/hoodie.jpg", cls: "aspect-[2/2.715] lg:col-span-2 lg:aspect-auto", sizes: "(min-width: 1200px) 400px, 50vw" },
  { src: "/images/portfolio/beach.jpg", cls: "aspect-[2/2.715] lg:col-span-2 lg:aspect-[2/3]", sizes: "(min-width: 1200px) 370px, 50vw" },
  { src: "/images/portfolio/studio-tee.jpg", cls: "aspect-[2/3] lg:col-span-2", sizes: "(min-width: 1200px) 420px, 60vw" },
];

export function Walk() {
  const { show, modal } = useVideoModal();
  return (
    <Section id="walk">
      <Reveal>
        <SectionHeader n="10" label="WALK THE TALK" title={walk.title} description={walk.description} titleAs="h2" />
      </Reveal>
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-6">
        {photos.map((p, i) => (
          <Reveal key={p.src} delay={(i % 3) * 0.06} className={cx("relative overflow-hidden rounded-lg", p.cls)}>
            <Image src={p.src} alt={`${coachName}, portfolio shoot`} fill sizes={p.sizes} className="object-cover" />
          </Reveal>
        ))}
        {reels.map((r, i) => (
          <Reveal key={r.title} delay={(i % 3) * 0.06} className="aspect-[2/3] lg:col-span-2">
            <button
              type="button"
              data-cursor="Play"
              onClick={(e) =>
                show(
                  {
                    id: r.title,
                    poster: r.poster,
                    embed: r.instagram
                      ? `https://www.instagram.com/reel/${r.instagram}/embed`
                      : `https://drive.google.com/file/d/${r.drive}/preview`,
                  },
                  e.currentTarget,
                )
              }
              className="group relative block size-full overflow-hidden rounded-lg bg-ink text-left"
            >
              <Image
                src={r.poster}
                alt=""
                fill
                sizes="(min-width: 1200px) 450px, 60vw"
                className="object-cover object-top transition-transform duration-700 ease-out-quint group-hover:scale-[1.03]"
              />
              <span className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/80 to-transparent" />
              <PlayMark />
              <span className="absolute bottom-3 left-[64px] right-2 flex h-11 items-center font-medium leading-[1.15] text-white">{r.title}</span>
            </button>
          </Reveal>
        ))}
      </div>
      {modal}
    </Section>
  );
}
