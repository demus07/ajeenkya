"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Story } from "@/content/site";
import { Cross } from "../Icons";
import { BeforeAfter } from "./BeforeAfter";

// Everyone else, small. Tap one to see it full size and from every angle.
export function Wall({ items }: { items: Story[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<Story | null>(null);
  return (
    <>
      <ul className="grid grid-cols-2 gap-x-2 gap-y-5 md:grid-cols-5 md:gap-x-3 md:gap-y-8">
        {items.map((t) => (
          <li key={t.angles[0].src}>
            <button
              type="button"
              aria-label={`${t.name ?? "Client"}, open before and after`}
              onClick={() => {
                setOpen(t);
                dialog.current?.showModal();
              }}
              className="group block w-full text-left"
            >
              <span className="relative block aspect-[1080/918] overflow-hidden bg-raised">
                <Image
                  src={t.angles[0].src}
                  alt=""
                  fill
                  sizes="(min-width: 810px) 260px, 48vw"
                  className="object-cover transition-transform duration-700 ease-out-quint group-hover:scale-[1.04]"
                />
              </span>
              {t.name && (
                <span className="mt-2 block text-[15px] font-semibold">
                  {t.name}
                  {t.result && <span className="font-normal text-muted">, {t.result}</span>}
                </span>
              )}
            </button>
          </li>
        ))}
      </ul>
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
