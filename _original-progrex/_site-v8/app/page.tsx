import { Faq } from "@/components/Faq";
import { Authority } from "@/components/home/Authority";
import { Band } from "@/components/home/Band";
import { Beyond } from "@/components/home/Beyond";
import { Compare } from "@/components/home/Compare";
import { Fit } from "@/components/home/Fit";
import { Hero } from "@/components/home/Hero";
import { Pace } from "@/components/home/Pace";
import { Reels } from "@/components/home/Reels";
import { Results } from "@/components/home/Results";
import { Reviews } from "@/components/home/Reviews";
import { Start } from "@/components/home/Start";
import { Videos } from "@/components/home/Videos";
import { Walk } from "@/components/home/Walk";
import { Pricing } from "@/components/Pricing";
import { Process } from "@/components/Process";
import { quotes } from "@/content/site";

// Clients open the page, the coach takes the second screen, then proof, the offer and the ask.
export default function Home() {
  return (
    <>
      <Hero />
      <Authority />
      <Results />
      <Band src="/images/portfolio/sea-band.jpg" quote={quotes.athlete} position="58% 30%" />
      <Videos />
      <Reviews />
      <Process />
      <Compare />
      <Pace />
      <Fit />
      <Band src="/images/portfolio/gym-squat.jpg" quote={quotes.become} position="56% 20%" />
      <Pricing />
      <Beyond />
      <Walk />
      <Reels />
      <Faq />
      <Start />
    </>
  );
}
