import type { Metadata } from "next";
import { AboutIntro } from "@/components/about/AboutIntro";
import { Clients } from "@/components/about/Clients";
import { Comparison } from "@/components/about/Comparison";
import { Experience } from "@/components/about/Experience";
import { Band } from "@/components/Band";
import { Faq } from "@/components/Faq";
import { PageHero } from "@/components/PageHero";
import { Process } from "@/components/Process";
import { PageBody } from "@/components/ui";
import { about } from "@/content/site";

export const metadata: Metadata = { title: "About — Progrex" };

export default function AboutPage() {
  return (
    <>
      <PageHero image={about.hero} title="About me" />
      <PageBody>
        <AboutIntro />
        <Process />
        <Experience />
        <Band image={about.band} text="Building strength together" />
        <Comparison />
        <Clients />
        <Faq />
      </PageBody>
    </>
  );
}
