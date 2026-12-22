import { Hero, Marquee } from "@/components/hero";
import { Works } from "@/components/works";
import { Tools } from "@/components/tools";
import { Services, Process, About, Brands, Faq, Contact } from "@/components/sections";
import { Reviews } from "@/components/reviews";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Works />
      <Services />
      <Tools />
      <Process />
      <About />
      <Brands />
      <Marquee dark />
      <Reviews />
      <Faq />
      <Contact />
    </>
  );
}
