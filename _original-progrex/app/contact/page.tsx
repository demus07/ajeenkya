import type { Metadata } from "next";
import Image from "next/image";
import { Booking } from "@/components/contact/Booking";
import { ContactForm } from "@/components/contact/ContactForm";
import { Faq } from "@/components/Faq";
import { ArrowUpRight, HomeIcon, MailIcon } from "@/components/Icons";
import { Reveal } from "@/components/motion";
import { PageHero } from "@/components/PageHero";
import { ArrowLink, PageBody, RollText, Section, SectionHeader } from "@/components/ui";
import { contact, socials } from "@/content/site";

export const metadata: Metadata = { title: "Contact — Progrex" };

function InfoCard({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <Reveal className="flex min-h-[180px] flex-col justify-between gap-8 rounded-lg bg-white p-6">
      {icon}
      <div>
        <strong className="t-lead block font-bold">{title}</strong>
        <div className="mt-2 text-muted">{children}</div>
      </div>
    </Reveal>
  );
}

export default function ContactPage() {
  return (
    <>
      <PageHero image="/images/contact/hero.jpg" title="Let’s talk." />
      <PageBody>
        <Section>
          <Reveal>
            <SectionHeader
              label="CONTACT"
              title="Get in touch"
              description="Tell us about your goals and we'll get back to you with the next steps."
              className="!mb-6"
            />
          </Reveal>
          <div className="grid gap-2 md:grid-cols-[673fr_447fr]">
            <Reveal>
              <ContactForm />
            </Reveal>
            <Reveal className="relative h-[420px] overflow-hidden rounded-lg md:h-auto">
              <Image
                src="/images/contact/side.jpg"
                alt=""
                fill
                sizes="(min-width: 1200px) 447px, (min-width: 810px) 40vw, 100vw"
                className="object-cover"
              />
            </Reveal>
          </div>
          <div className="mt-2 grid gap-2 md:grid-cols-3">
            <InfoCard icon={<HomeIcon className="size-5" />} title="Location">
              {contact.location}
            </InfoCard>
            <InfoCard icon={<ArrowUpRight className="size-5" />} title="Social">
              <ul>
                {socials.map((s) => (
                  <li key={s.label}>
                    <ArrowLink href={s.href} external iconClassName="size-[18px]">
                      {s.label}
                    </ArrowLink>
                  </li>
                ))}
              </ul>
            </InfoCard>
            <InfoCard icon={<MailIcon className="size-5" />} title="Contact">
              <a href={contact.phoneHref} className="group block w-fit font-medium">
                <RollText>{contact.phone}</RollText>
              </a>
              <a href={contact.emailHref} className="group mt-0.5 block w-fit font-medium">
                <RollText>{contact.email}</RollText>
              </a>
            </InfoCard>
          </div>
        </Section>

        <Section>
          <Reveal>
            <SectionHeader
              label="BOOKING"
              title="Apply for coaching"
              description="Book a call to discuss your goals and see if the coaching is the right fit for you."
            />
          </Reveal>
          <Booking />
        </Section>

        <Faq />
      </PageBody>
    </>
  );
}
