"use client";

import Image from "next/image";
import { coach, coachName, reels, walk } from "@/content/site";
import { Section, SectionHeader, cx } from "../ui";
import { PlayMark, useVideoModal } from "./VideoRow";

const photos = [
  { src: "/images/portfolio/beach.jpg", cls: "aspect-[2/3]" },
  { src: "/images/portfolio/studio-tee.jpg", cls: "aspect-[2/3]" },
];

export function Walk() {
  const { show, modal } = useVideoModal();
  return (
    <Section id="walk">
      <SectionHeader title={walk.title} description={walk.description} />
      <div className="grid gap-2 lg:grid-cols-[1.08fr_1fr]">
        <div className="grid grid-cols-2 gap-[2px]">
          {[
            ["Before", coach.before],
            ["After", coach.after],
          ].map(([label, src]) => (
            <div key={label} className="relative max-lg:aspect-[3/4]">
              <Image src={src} alt={`${coachName}, ${label.toLowerCase()}`} fill sizes="(min-width: 1200px) 560px, 60vw" className="object-cover" />
              <span className="on-photo absolute bottom-0 left-0 px-3 py-2 text-[15px] font-semibold">{label}</span>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2">
          {photos.map((p) => (
            <div key={p.src} className={cx("relative overflow-hidden", p.cls)}>
              <Image src={p.src} alt={`${coachName}, portfolio shoot`} fill sizes="(min-width: 1200px) 400px, 60vw" className="object-cover" />
            </div>
          ))}
          <div className="relative aspect-[2/3] overflow-hidden">
            <Image src="/images/portfolio/studio-denim.jpg" alt={`${coachName}, portfolio shoot`} fill sizes="(min-width: 1200px) 400px, 60vw" className="object-cover" />
          </div>
          {reels.map((r) => (
            <button
              key={r.title}
              type="button"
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
              className="on-photo group relative block aspect-[2/3] overflow-hidden text-left"
            >
              <Image
                src={r.poster}
                alt=""
                fill
                sizes="(min-width: 1200px) 400px, 60vw"
                className="object-cover object-top transition-transform duration-700 ease-out-quint group-hover:scale-[1.03]"
              />
              <span className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/80 to-transparent" />
              <PlayMark />
              <span className="absolute bottom-3 left-[72px] right-2 flex h-12 items-center font-semibold leading-[1.15] text-white">
                {r.title}
              </span>
            </button>
          ))}
        </div>
      </div>
      {modal}
    </Section>
  );
}
