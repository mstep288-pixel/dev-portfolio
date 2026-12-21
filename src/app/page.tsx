import { Hero, Marquee, Stats } from "@/components/hero";
import { Works } from "@/components/works";
import { Services, Process, About, Brands, Faq, Contact } from "@/components/sections";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Stats />
      <Works />
      <Services />
      <Process />
      <Marquee dark />
      <About />
      <Brands />
      <Faq />
      <Contact />
    </>
  );
}
