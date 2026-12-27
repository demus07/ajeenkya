import { Faq } from "@/components/Faq";
import { Beyond } from "@/components/home/Beyond";
import { Coach } from "@/components/home/Coach";
import { Cta } from "@/components/home/Cta";
import { Fit } from "@/components/home/Fit";
import { Hero } from "@/components/home/Hero";
import { Pace } from "@/components/home/Pace";
import { Results } from "@/components/home/Results";
import { Reviews } from "@/components/home/Reviews";
import { Videos } from "@/components/home/Videos";
import { Walk } from "@/components/home/Walk";
import { Pricing } from "@/components/Pricing";
import { Process } from "@/components/Process";
import { PageBody } from "@/components/ui";

// Clients first, then the offer, then the coach. That order is the brief.
export default function Home() {
  return (
    <>
      <Hero />
      <PageBody>
        <Results />
        <Videos />
        <Reviews />
        <Process />
        <Pace />
        <Fit />
        <Pricing />
        <Beyond />
        <Coach />
        <Walk />
        <Faq />
      </PageBody>
      <Cta />
    </>
  );
}
