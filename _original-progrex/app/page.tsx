import { Band } from "@/components/Band";
import { Faq } from "@/components/Faq";
import { Coach } from "@/components/home/Coach";
import { Cta } from "@/components/home/Cta";
import { Hero } from "@/components/home/Hero";
import { Services } from "@/components/home/Services";
import { Transformations } from "@/components/home/Transformations";
import { Pricing } from "@/components/Pricing";
import { Process } from "@/components/Process";
import { Testimonials } from "@/components/Testimonials";
import { PageBody } from "@/components/ui";
import { homeTestimonials } from "@/content/site";

export default function Home() {
  return (
    <>
      <Hero />
      <PageBody>
        <Services />
        <Coach />
        <Process />
        <Transformations />
        <Band image="/images/home/band.jpg" text="Achieving success together" />
        <Testimonials items={homeTestimonials} />
        <Pricing />
        <Faq />
        <Cta />
      </PageBody>
    </>
  );
}
