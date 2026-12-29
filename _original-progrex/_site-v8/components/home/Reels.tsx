"use client";

import Image from "next/image";
import { contact, igReels, reelsSection } from "@/content/site";
import { Drift } from "../Drift";
import { ArrowUpRight, Play } from "../Icons";
import { Button, Section } from "../ui";
import { useVideoModal } from "./VideoRow";

export function Reels() {
  const { show, modal } = useVideoModal();

  return (
    <Section id="reels" className="overflow-x-clip !pt-0">
      <Drift
        title={reelsSection.title}
        description={reelsSection.description}
        label="reels"
        items={igReels}
        speed={40}
        render={(r, _, copy) => {
          const cover = `/images/reels/${r.cover}.jpg`;
          const card = (
            <>
              <span className="relative block aspect-[9/16] overflow-hidden bg-raised">
                <Image
                  src={cover}
                  alt=""
                  fill
                  sizes="300px"
                  className="object-cover transition-transform duration-700 ease-out-quint group-hover:scale-[1.03]"
                />
                <span className="absolute inset-x-0 bottom-0 flex items-center gap-2.5 bg-gradient-to-t from-black/75 to-transparent p-3 pt-16 font-semibold text-white">
                  <span className="flex size-10 items-center justify-center bg-white text-black transition-colors duration-300 group-hover:bg-accent group-hover:text-on-accent">
                    {r.outside ? <ArrowUpRight className="size-5" /> : <Play className="ml-0.5 size-4" />}
                  </span>
                  {r.views}
                </span>
              </span>
              <span className="mt-3 block pr-3 font-semibold leading-[1.25]">{r.title}</span>
            </>
          );
          const cls = "group block w-full text-left";
          return (
            <li key={r.id + copy} aria-hidden={copy || undefined} className="w-[62vw] max-w-[290px] shrink-0 md:w-[290px]">
              {r.outside ? (
                <a
                  href={`https://www.instagram.com/reel/${r.id}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={copy ? -1 : undefined}
                  aria-label={`${r.title}, opens Instagram`}
                  className={cls}
                >
                  {card}
                </a>
              ) : (
                <button
                  type="button"
                  tabIndex={copy ? -1 : undefined}
                  aria-label={`Play reel: ${r.title}`}
                  onClick={(e) =>
                    show(
                      { id: r.id, poster: cover, embed: `https://www.instagram.com/reel/${r.id}/embed/`, post: true },
                      e.currentTarget,
                    )
                  }
                  className={cls}
                >
                  {card}
                </button>
              )}
            </li>
          );
        }}
      />
      <Button href={contact.instagram} external variant="line" className="mt-10 max-md:w-full">
        {reelsSection.follow}
      </Button>
      {modal}
    </Section>
  );
}
