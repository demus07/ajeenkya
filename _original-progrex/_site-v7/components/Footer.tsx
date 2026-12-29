import Link from "next/link";
import { coachName, nav, socials, whatsappHref } from "@/content/site";
import { Container, TextLink, Wordmark } from "./ui";

export function Footer() {
  const links = [...socials, ...(whatsappHref ? [{ label: "WhatsApp", href: whatsappHref }] : [])];
  return (
    <footer className="border-t border-line pb-28 pt-14 md:pb-10">
      <Container>
        <Wordmark className="block text-[min(10.6vw,148px)]" />
        <div className="mt-12 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-x-7">
            {nav.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="flex min-h-11 items-center font-semibold underline-offset-[6px] hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="flex gap-x-7">
            {links.map((s) => (
              <li key={s.label}>
                <TextLink href={s.href} external>
                  {s.label}
                </TextLink>
              </li>
            ))}
          </ul>
        </div>
        <p className="t-small mt-6 text-muted">© 2026 {coachName}</p>
      </Container>
    </footer>
  );
}
