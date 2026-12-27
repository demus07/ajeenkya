"use client";

import Image from "next/image";
import { useState } from "react";
import { closing, coachName, contact, startForm, wa } from "@/content/site";
import { Button, Container, cx } from "../ui";

// Three taps write the WhatsApp message. Nothing is stored or sent anywhere else.
export function Start() {
  const [picked, setPicked] = useState<Record<string, string>>({});
  const [name, setName] = useState("");
  const message = [
    `Hi Ajeenkya, I want to book a free call.${name.trim() ? ` I’m ${name.trim()}.` : ""}`,
    picked.goal && `Goal: ${picked.goal}`,
    picked.place && `Where I train: ${picked.place}`,
    picked.time && `Time I can give it: ${picked.time}`,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <section id="start" className="on-photo relative overflow-hidden">
      <div className="relative h-[110vw] max-h-[620px] lg:absolute lg:inset-y-0 lg:left-0 lg:h-full lg:max-h-none lg:w-[50%]">
        <Image
          src={closing.image}
          alt={coachName}
          fill
          sizes="(min-width: 1200px) 60vw, 100vw"
          className="object-cover object-[50%_10%]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-bg via-transparent via-40% to-transparent lg:bg-gradient-to-l lg:from-bg lg:via-transparent lg:via-35%"
        />
      </div>
      <Container className="relative">
        <div className="pb-24 pt-6 lg:ml-[50%] lg:py-32">
          <h2 className="t-h2">{closing.title}</h2>
          <p className="t-lead mt-5 max-w-[42ch] text-muted">{closing.text}</p>
          <form className="mt-10 flex flex-col gap-8" onSubmit={(e) => e.preventDefault()}>
            {startForm.map((q) => (
              <fieldset key={q.key}>
                <legend className="mb-3 font-bold">{q.ask}</legend>
                <div className="grid grid-cols-2 gap-2">
                  {q.options.map((o) => (
                    <label
                      key={o}
                      className={cx(
                        "flex min-h-[52px] cursor-pointer items-center border px-4 py-2 font-semibold leading-[1.2] transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2",
                        picked[q.key] === o ? "border-accent bg-accent text-on-accent" : "border-line hover:border-text",
                      )}
                    >
                      <input
                        type="radio"
                        name={q.key}
                        value={o}
                        checked={picked[q.key] === o}
                        onChange={() => setPicked((p) => ({ ...p, [q.key]: o }))}
                        className="sr-only"
                      />
                      {o}
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}
            <label className="block">
              <span className="mb-3 block font-bold">Your name</span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="given-name"
                className="h-[52px] w-full border border-line bg-transparent px-4 text-[17px] outline-none focus:border-text"
              />
            </label>
            <div>
              <Button href={wa(message) || "#start"} external={Boolean(contact.whatsapp)} className="w-full">
                Send it on WhatsApp
              </Button>
              <p className="t-small mt-3 text-muted">This opens WhatsApp with your answers typed in. You press send.</p>
            </div>
          </form>
        </div>
      </Container>
    </section>
  );
}
