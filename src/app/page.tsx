import { Hero } from "@/components/hero";
import { Works } from "@/components/works";
import { Tools } from "@/components/tools";
import { Services, Process, About, Brands, Faq, Contact } from "@/components/sections";
import { Reviews } from "@/components/reviews";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Works />
      <Tools />
      <Process />
      <Reviews />
      <About />
      <Brands />
      <Faq />
      <Contact />
    </>
  );
}
