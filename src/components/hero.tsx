"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Magnetic, ParallaxBg } from "./chrome";

gsap.registerPlugin(ScrollTrigger);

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
    <section id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden">
      <ParallaxBg
        src="/images/bg-hero.jpg"
        overlay="bg-gradient-to-b from-paper/75 via-paper/35 to-paper/90"
      />
      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center px-5 pb-14 pt-32 text-center sm:px-8 sm:pt-36">
        <h1 className="font-display text-[11.6vw] uppercase leading-[0.96] tracking-[0.005em] text-char min-[560px]:text-[64px] sm:text-7xl lg:text-8xl xl:text-[7.75rem]">
          <KineticLine delay={1.2}>Sites. Designs.</KineticLine>
          <KineticLine delay={1.32}>Videos that turn</KineticLine>
          <KineticLine delay={1.44}>
            <Mark>scrollers</Mark> into
          </KineticLine>
          <KineticLine delay={1.56}>
            <span className="text-flame underline decoration-flame/40 decoration-[0.07em] underline-offset-[0.14em]">
              clients.
            </span>
          </KineticLine>
        </h1>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.78, ease: EASE }}
          className="mt-6 max-w-xl text-base leading-relaxed text-char/75 sm:text-lg"
        >
          Booking websites, carousels, and short-form video for brands that want
          clients, not just views.
        </motion.p>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.9, ease: EASE }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <Magnetic>
            <a
              href="https://wa.me/2349032811254?text=Hi%20Dev%2C%20I%20need%20a%20website%20or%20design%20for%20my%20brand."
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-char px-7 py-3.5 font-bold text-paper shadow-[0_20px_44px_-16px_rgba(28,27,25,0.7)] transition hover:bg-flame"
            >
              Chat on WhatsApp
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href="#work"
              className="glass inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-bold text-char transition hover:text-flame"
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
        className="glass relative border-x-0 border-b-0"
      >
        <div className="mx-auto flex max-w-7xl flex-nowrap items-center justify-between gap-2 overflow-hidden whitespace-nowrap py-4 pl-3 pr-[88px] sm:px-8 sm:justify-center sm:gap-x-10 sm:px-8">
          <span className="hidden text-[11px] font-bold uppercase tracking-[0.3em] text-smoke lg:inline">
            Brands I run daily
          </span>
          {["@aimcrea8", "@michaelgrowx", "@buildkingdommillions", "Faith Forex"].map((b) => (
            <span
              key={b}
              className="font-display shrink-0 text-[9.5px] uppercase tracking-[0.01em] text-char min-[420px]:text-[11px] sm:text-lg sm:tracking-wide"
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

const STATS = [
  { value: 4, suffix: "", label: "Brands built and run daily" },
  { value: 100, suffix: "+", label: "Designs and content pieces shipped" },
  { value: 4, suffix: "", label: "Service lines, one studio" },
  { value: 24, suffix: "h", label: "Reply time on WhatsApp" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduce) {
      el.textContent = `${value}${suffix}`;
      return;
    }
    const obj = { n: 0 };
    const tween = gsap.to(obj, {
      n: value,
      duration: 1.6,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 88%", once: true },
      onUpdate: () => {
        el.textContent = `${Math.round(obj.n)}${suffix}`;
      },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [value, suffix, reduce]);
  return (
    <span ref={ref} className="font-display text-5xl text-char sm:text-6xl">
      0{suffix}
    </span>
  );
}

export function Stats() {
  return (
    <section className="relative overflow-hidden bg-paper">
      <div className="relative mx-auto grid max-w-7xl grid-cols-2 gap-3 px-5 py-14 sm:gap-4 sm:px-8 lg:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} className="glass-soft rounded-[24px] px-5 py-6 text-center">
            <Counter value={s.value} suffix={s.suffix} />
            <p className="mt-2 text-sm font-medium leading-snug text-smoke">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
