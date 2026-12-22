"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Magnetic, ParallaxBg } from "./chrome";

gsap.registerPlugin(ScrollTrigger);

const EASE = [0.22, 1, 0.36, 1] as const;

function KineticLine({ text, delay, className = "" }: { text: string; delay: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span
        className={`block ${className}`}
        initial={reduce ? false : { y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.95, delay, ease: EASE }}
      >
        {text}
      </motion.span>
    </span>
  );
}

export function Hero() {
  const portraitRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || !portraitRef.current) return;
    const tween = gsap.fromTo(
      portraitRef.current,
      { y: 60 },
      {
        y: -30,
        ease: "none",
        scrollTrigger: {
          trigger: portraitRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [reduce]);

  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden">
      <ParallaxBg
        src="/images/bg-hero.jpg"
        overlay="bg-gradient-to-b from-paper/75 via-paper/35 to-paper/90"
      />
      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col items-center px-5 pt-28 text-center sm:px-8 sm:pt-36">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.15, ease: EASE }}
          className="glass flex items-center gap-2.5 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-char"
        >
          <span className="animate-pulse-dot h-2.5 w-2.5 rounded-full bg-flame" aria-hidden />
          Available for new projects
          <span className="hidden text-smoke sm:inline">· Lagos to the world</span>
        </motion.p>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.28, ease: EASE }}
          className="mt-7 text-base font-semibold text-char/80 sm:text-lg"
        >
          Hello, I am <span className="text-flame">Dev</span>. I build brands people cannot scroll past.
        </motion.p>

        <h1 className="font-display mt-4 text-[12vw] uppercase leading-[0.95] text-char sm:text-6xl lg:text-7xl xl:text-8xl">
          <KineticLine text="Sites. Designs." delay={1.35} />
          <KineticLine text="Videos that turn" delay={1.47} />
          <KineticLine text="scrollers into clients." delay={1.59} className="text-flame" />
        </h1>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.85, ease: EASE }}
          className="mt-6 max-w-xl text-base leading-relaxed text-char/75 sm:text-lg"
        >
          Booking websites, carousels, and short-form video for brands that want
          clients, not just views.
        </motion.p>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 2, ease: EASE }}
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

        <div ref={portraitRef} className="relative mt-10 w-[min(74vw,340px)] sm:mt-12 sm:w-[380px]">
          <div
            aria-hidden
            className="arch absolute -inset-x-6 -top-10 bottom-0 border-2 border-flame/50 bg-gradient-to-b from-flame/25 via-flame/10 to-transparent"
          />
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.05, delay: 2.1, ease: EASE }}
            className="relative"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/dev-portrait.jpg"
              alt="Michael Akinbodewa, called Dev, website developer and designer"
              className="block aspect-square w-full rounded-[28px] object-contain shadow-[0_40px_80px_-40px_rgba(28,27,25,0.65)]"
            />
            <div className="glass absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-full py-2 pl-3 pr-5">
              <span className="font-display flex h-8 w-8 items-center justify-center rounded-full bg-flame text-sm text-white">
                D
              </span>
              <span className="text-left leading-tight">
                <span className="block text-sm font-bold text-char">Michael Akinbodewa</span>
                <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-smoke">
                  Web · Design · Video · Social
                </span>
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 2.5 }}
        className="glass relative mt-16 border-x-0 border-b-0"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-2 px-5 py-4 text-center sm:px-8">
          <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-smoke">
            Brands I run daily
          </span>
          {["@aimcrea8", "@michaelgrowx", "@buildkingdommillions", "Faith Forex"].map((b) => (
            <span key={b} className="font-display text-base uppercase tracking-wide text-char sm:text-lg">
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
