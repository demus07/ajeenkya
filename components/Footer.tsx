import Link from "next/link";
import { coachName, nav, socials, whatsappHref } from "@/content/site";
import { Stamp } from "./Stamp";
import { ArrowLink, RollText, Wordmark } from "./ui";

export function Footer() {
  return (
    <footer className="relative z-10 overflow-hidden border-t border-white/10 bg-ink text-white">
      <div className="mx-auto max-w-[1160px] px-4 pb-6 pt-14 md:pt-20">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
          <Stamp />
          <div className="flex gap-16 md:gap-20">
            <ul className="flex flex-col">
              {nav.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="group flex min-h-11 w-fit items-center font-medium md:min-h-8">
                    <RollText>{l.label}</RollText>
                  </Link>
                </li>
              ))}
            </ul>
            {(socials.length > 0 || whatsappHref) && (
              <ul className="flex flex-col">
                {[...socials, ...(whatsappHref ? [{ label: "WhatsApp", href: whatsappHref }] : [])].map((s) => (
                  <li key={s.label} className="flex min-h-11 items-center md:min-h-8">
                    <ArrowLink href={s.href} external iconClassName="size-[14px]">
                      {s.label}
                    </ArrowLink>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
        <p className="mt-16 md:mt-24" aria-hidden>
          <Wordmark className="block whitespace-nowrap text-[min(18.4vw,222px)] !leading-[0.8]" />
        </p>
        <p className="mt-8 text-white/60">© 2026 {coachName}</p>
      </div>
    </footer>
  );
}
