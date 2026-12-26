"use client";

import { useState, type FormEvent } from "react";
import { contact, programOptions } from "@/content/site";
import { Chevron } from "../Icons";
import { RollText } from "../ui";

const field =
  "w-full rounded-lg bg-paper px-4 text-[14px] outline-none transition-shadow focus:ring-1 focus:ring-ink/30";

// No backend in the template, so submitting opens the visitor's mail app with the
// message pre-filled. Swap handleSubmit for a real endpoint when one exists.
export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body = [
      `Name: ${d.get("name")}`,
      `Email: ${d.get("email")}`,
      `Program: ${d.get("program") || "—"}`,
      "",
      String(d.get("message") ?? ""),
    ].join("\n");
    window.open(`${contact.emailHref}?subject=${encodeURIComponent("Coaching enquiry")}&body=${encodeURIComponent(body)}`, "_self");
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 rounded-lg bg-white p-6">
      <label className="t-small flex flex-col gap-2">
        Name
        <input name="name" required placeholder="Name*" className={`${field} h-[66px]`} />
      </label>
      <label className="t-small flex flex-col gap-2">
        Email
        <input name="email" type="email" required placeholder="Email*" className={`${field} h-[66px]`} />
      </label>
      <label className="t-small flex flex-col gap-2">
        Which program is your question about?
        <span className="relative block">
          <select name="program" defaultValue="" className={`${field} h-[65px] appearance-none pr-10`}>
            <option value="" disabled>
              Select…
            </option>
            {programOptions.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
          <Chevron className="pointer-events-none absolute right-3 top-1/2 size-6 -translate-y-1/2 rotate-90 text-muted" />
        </span>
      </label>
      <label className="t-small flex flex-col gap-2">
        Message
        <textarea name="message" placeholder="Message" className={`${field} h-[150px] resize-none py-4`} />
      </label>
      <button
        type="submit"
        className="group flex h-[54px] items-center justify-center rounded-[4px] bg-ink font-medium text-white"
      >
        <RollText>{sent ? "Thank you!" : "Apply Now"}</RollText>
      </button>
    </form>
  );
}
