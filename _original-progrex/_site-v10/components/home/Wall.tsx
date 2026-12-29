"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Story } from "@/content/site";
import { Drift } from "../Drift";
import { Cross } from "../Icons";
import { BeforeAfter } from "./BeforeAfter";

// Everyone else, side by side in one moving strip. Tap one to see it full size and from every angle.
export function Wall({ items }: { items: Story[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<Story | null>(null);
  return (
    <>
      <Drift
        small
        title={`${items.length} more transformations`}
        label="transformations"
        items={items}
        speed={50}
        gap="gap-6 md:gap-8"
        render={(t, _, copy) => (
          <li key={t.angles[0].src + copy} aria-hidden={copy || undefined} className="w-[84vw] max-w-[560px] shrink-0 md:w-[560px]">
            <button
              type="button"
              tabIndex={copy ? -1 : undefined}
              aria-label={`${t.name ?? "Client"}, open before and after`}
              onClick={() => {
                setOpen(t);
                dialog.current?.showModal();
              }}
              className="block w-full text-left"
            >
              <span className="relative block aspect-[1080/918] overflow-hidden bg-raised">
                <Image src={t.angles[0].src} alt="" fill sizes="(min-width: 810px) 560px, 84vw" className="object-cover" />
              </span>
              <span className="mt-3 grid grid-cols-2 text-[15px] font-semibold">
                <span className="text-muted">Before</span>
                <span className="flex justify-between gap-3">
                  After
                  {t.name && <span>{t.name}</span>}
                </span>
              </span>
            </button>
          </li>
        )}
      />
      <dialog
        ref={dialog}
        className="zoom on-photo"
        aria-label={open?.name ?? "Before and after"}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      >
        <div className="mb-3 flex items-center justify-between">
          <p className="t-h3">{open?.name}</p>
          <button
            type="button"
            aria-label="Close"
            onClick={() => dialog.current?.close()}
            className="flex size-11 items-center justify-center bg-white text-black"
          >
            <Cross className="size-4" />
          </button>
        </div>
        {open && <BeforeAfter key={open.angles[0].src} name={open.name} angles={open.angles} />}
      </dialog>
    </>
  );
}
