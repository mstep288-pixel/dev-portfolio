"use client";

import { type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Magnetic, ParallaxBg } from "./chrome";

const EASE = [0.22, 1, 0.36, 1] as const;

function KineticLine({ children, delay }: { children: ReactNode; delay: number }) {
  const reduce = useReducedMotion();
  return (
    <span className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
      <motion.span
        className="block"
        initial={reduce ? false : { y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.95, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/** Orange marker highlight behind a key word. */
function Mark({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-block whitespace-nowrap px-[0.14em]">
      <span
        aria-hidden
        className="absolute inset-x-0 bottom-[0.04em] top-[0.14em] -rotate-1 rounded-[0.14em] bg-flame"
      />
      <span className="relative text-white">{children}</span>
    </span>
  );
}

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[#0b0a09] text-paper">
      <ParallaxBg
        src="/images/bg-hero-dark.jpg"
        overlay="bg-gradient-to-b from-black/55 via-black/25 to-black/75"
        eager
      />
      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center px-5 pb-14 pt-32 text-center sm:px-8 sm:pt-36">
        <h1 className="font-display text-[10vw] uppercase leading-[0.98] tracking-[0.005em] text-paper min-[560px]:text-[56px] sm:text-[64px] md:text-7xl lg:text-8xl xl:text-[7.75rem]">
          <KineticLine delay={1.2}>Sites. Designs. Videos</KineticLine>
          <KineticLine delay={1.34}>
            that turn <Mark>scrollers</Mark>
          </KineticLine>
          <KineticLine delay={1.48}>
            into{" "}
            <span className="text-flame underline decoration-flame/40 decoration-[0.07em] underline-offset-[0.14em]">
              clients.
            </span>
          </KineticLine>
        </h1>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.78, ease: EASE }}
          className="mt-6 max-w-xl text-[15px] leading-relaxed text-paper/75 sm:text-lg"
        >
          Booking websites, carousels, and video
          <br className="sm:hidden" /> for brands that want clients, not views.
        </motion.p>
        <motion.p
          initial={reduce ? false : { opacity: 0, rotate: -4, y: 10 }}
          animate={{ opacity: 1, rotate: -2.5, y: 0 }}
          transition={{ duration: 0.7, delay: 1.86, ease: EASE }}
          className="font-hand mt-3 text-[26px] leading-none text-flame sm:text-3xl"
        >
          premium or nothing, that is the standard
        </motion.p>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.9, ease: EASE }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <Magnetic>
            <a
              href="#work"
              className="glass-dark inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-bold text-paper transition hover:text-flame"
            >
              View the work
            </a>
          </Magnetic>
        </motion.div>

      </div>

      <motion.div
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 2.15 }}
        className="glass-dark relative border-x-0 border-b-0"
      >
        <div className="mx-auto flex max-w-7xl flex-nowrap items-center justify-between gap-1.5 overflow-hidden whitespace-nowrap px-4 py-4 sm:justify-center sm:gap-x-6 sm:px-8 lg:gap-x-10">
          <span className="hidden text-[11px] font-bold uppercase tracking-[0.3em] text-paper/50 lg:inline">
            Brands I run daily
          </span>
          {["@aimcrea8", "@michaelgrowx", "@buildkingdommillions", "Faith Forex"].map((b) => (
            <span
              key={b}
              className="font-display shrink-0 text-[8px] uppercase tracking-[0.01em] text-paper min-[420px]:text-[9.5px] sm:text-[13px] sm:tracking-wide lg:text-base xl:text-lg"
            >
              {b}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

const MARQUEE_ITEMS = [
  "Booking Websites",
  "Carousel Design",
  "Illustration",
  "Book Design",
  "Video Editing",
  "Social Media",
  "Motion Design",
  "Brand Systems",
];

export function Marquee({ dark = false }: { dark?: boolean }) {
  const row = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div
      aria-hidden
      className={`relative overflow-hidden py-4 ${dark ? "bg-char text-paper" : "bg-flame text-white"}`}
    >
      <div className="animate-marquee flex w-max items-center gap-8 pr-8">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-8 whitespace-nowrap">
            <span className="font-display text-xl uppercase tracking-wide sm:text-2xl">{item}</span>
            <span className={`h-2.5 w-2.5 rounded-full ${dark ? "bg-flame" : "bg-white/80"}`} />
          </span>
        ))}
      </div>
    </div>
  );
}
