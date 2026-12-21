"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Magnetic } from "./chrome";

gsap.registerPlugin(ScrollTrigger);

const lineVariants = {
  hidden: { y: "110%" },
  show: (i: number) => ({
    y: "0%",
    transition: { duration: 0.9, delay: 1.25 + i * 0.12, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

function KineticLine({ children, i, className = "" }: { children: React.ReactNode; i: number; className?: string }) {
  return (
    <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
      <motion.span
        className={`block ${className}`}
        variants={lineVariants}
        custom={i}
        initial="hidden"
        animate="show"
      >
        {children}
      </motion.span>
    </span>
  );
}

export function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || !rootRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to("[data-parallax='photo']", {
        yPercent: -8,
        ease: "none",
        scrollTrigger: { trigger: rootRef.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to("[data-parallax='art']", {
        yPercent: 12,
        ease: "none",
        scrollTrigger: { trigger: rootRef.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to("[data-parallax='card']", {
        yPercent: -24,
        ease: "none",
        scrollTrigger: { trigger: rootRef.current, start: "top top", end: "bottom top", scrub: true },
      });
    }, rootRef);
    return () => ctx.revert();
  }, [reduce]);

  return (
    <section ref={rootRef} id="top" className="grain relative overflow-hidden bg-paper pt-[72px]">
      {/* soft arch backdrop shapes */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="arch-panel absolute -top-24 right-[6%] h-[560px] w-[340px] bg-cream" />
        <div className="arch-panel absolute -top-40 right-[24%] hidden h-[520px] w-[300px] border border-line lg:block" />
        <div className="absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-flame/[0.07] blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 pb-16 pt-10 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-8 lg:pb-24 lg:pt-16">
        <div className="relative z-10 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="inline-flex w-fit items-center gap-2.5 rounded-full border border-line bg-white px-4 py-2 text-xs font-medium text-char shadow-sm"
          >
            <span className="animate-pulse-dot h-2 w-2 rounded-full bg-flame" />
            Available for new projects
            <span className="text-smoke">· Lagos, Nigeria</span>
          </motion.div>

          <h1 className="font-display mt-7 text-[15vw] uppercase leading-[0.95] text-char sm:text-7xl lg:text-[6.2rem]">
            <KineticLine i={0}>Sites. Designs.</KineticLine>
            <KineticLine i={1}>
              Videos that
            </KineticLine>
            <KineticLine i={2}>
              turn <span className="text-flame">scrollers</span>
            </KineticLine>
            <KineticLine i={3}>
              into <span className="text-outline">clients.</span>
            </KineticLine>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.9, duration: 0.7 }}
            className="mt-7 max-w-xl text-base leading-relaxed text-smoke sm:text-lg"
          >
            I am Michael Akinbodewa, called Dev. Booking websites, carousels,
            and short-form video for brands that want clients, not just views.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.05, duration: 0.7 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <a
                href="https://wa.me/2349032811254?text=Hi%20Dev%2C%20I%20need%20a%20website%20or%20design%20for%20my%20brand."
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-flame px-7 py-3.5 font-semibold text-white shadow-[0_16px_40px_-12px_rgba(249,115,22,0.8)] transition hover:bg-ember"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2Zm5.4 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.2.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.2Z" />
                </svg>
                Chat on WhatsApp
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full border border-char/20 bg-white px-7 py-3.5 font-semibold text-char transition hover:border-flame hover:text-flame"
              >
                View the work
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M12 5v14M6 13l6 6 6-6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </Magnetic>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.3, duration: 0.8 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs uppercase tracking-[0.2em] text-smoke"
          >
            <span>Brands I run</span>
            <span className="font-semibold text-char/80">@aimcrea8</span>
            <span className="font-semibold text-char/80">@michaelgrowx</span>
            <span className="font-semibold text-char/80">@buildkingdommillions</span>
            <span className="font-semibold text-char/80">Faith Forex</span>
          </motion.div>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[440px] lg:max-w-none">
          <div className="relative flex items-end justify-center gap-4 sm:gap-6">
            {/* illustration arch, behind-left */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.7, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              data-parallax="art"
              className="arch relative hidden w-[38%] shrink-0 overflow-hidden border border-line shadow-[0_30px_60px_-30px_rgba(28,27,25,0.35)] min-[480px]:block"
            >
              <Image
                src="/images/hero-illustration.jpg"
                alt="Illustrated creative studio artwork"
                width={600}
                height={900}
                className="aspect-[2/3] w-full object-cover"
              />
            </motion.div>

            {/* portrait arch */}
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.45, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              data-parallax="photo"
              className="relative w-full max-w-[340px] shrink-0 min-[480px]:w-[58%]"
            >
              <div
                aria-hidden
                className="arch absolute -inset-3 border border-flame/50"
              />
              <div className="arch relative overflow-hidden border border-line bg-cream shadow-[0_40px_80px_-40px_rgba(28,27,25,0.45)]">
                <Image
                  src="/images/dev-portrait.jpg"
                  alt="Michael Akinbodewa, website developer and designer"
                  width={840}
                  height={1120}
                  priority
                  className="aspect-[3/4] w-full object-cover object-top contrast-[1.05] saturate-[1.06]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-char/85 via-char/30 to-transparent p-5 pt-16 text-center">
                  <p className="font-display text-2xl uppercase text-paper">
                    Michael Akinbodewa
                  </p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.22em] text-flame">
                    Web · Design · Video · Social
                  </p>
                </div>
              </div>
              <div
                data-parallax="card"
                className="absolute -left-3 bottom-32 rounded-2xl border border-line bg-white/95 px-4 py-3 shadow-lg backdrop-blur-md sm:-left-14"
              >
                <p className="font-display text-xl text-flame">4.31/5.00</p>
                <p className="text-[11px] uppercase tracking-wider text-smoke">
                  Software Eng, FUTA 2026
                </p>
              </div>
              <div className="animate-spin-slow absolute -right-4 -top-4 hidden h-24 w-24 items-center justify-center sm:flex" aria-hidden>
                <svg viewBox="0 0 100 100" className="h-full w-full">
                  <defs>
                    <path id="circlePath" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
                  </defs>
                  <text className="fill-char/70" fontSize="10.5" letterSpacing="2.5">
                    <textPath href="#circlePath">OPEN FOR PROJECTS · LAGOS · WORLDWIDE ·</textPath>
                  </text>
                </svg>
                <span className="absolute h-2.5 w-2.5 rounded-full bg-flame" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto flex max-w-7xl items-center gap-4 px-5 pb-10 sm:px-8">
        <span className="flex h-10 w-6 items-start justify-center rounded-full border border-char/25 pt-2">
          <span className="animate-scroll-cue h-2 w-1 rounded-full bg-flame" />
        </span>
        <span className="text-xs uppercase tracking-[0.3em] text-smoke">
          Scroll to see the work
        </span>
      </div>
    </section>
  );
}

const MARQUEE_ITEMS = [
  "Booking Websites",
  "Carousel Design",
  "Video Editing",
  "Illustration",
  "Book Design",
  "Motion Design",
  "Social Media",
  "Brand Graphics",
];

export function Marquee({ dark = false }: { dark?: boolean }) {
  const row = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div
      className={`relative overflow-hidden py-4 ${dark ? "bg-char" : "bg-flame"}`}
      aria-hidden
    >
      <div className="animate-marquee flex w-max items-center gap-8 pr-8">
        {[0, 1].map((half) => (
          <div key={half} className="flex items-center gap-8">
            {row.map((item, i) => (
              <span key={`${half}-${i}`} className="flex items-center gap-8">
                <span className="font-display whitespace-nowrap text-xl uppercase text-white sm:text-2xl">
                  {item}
                </span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-white/70">
                  <path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                </svg>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Stats() {
  const stats = [
    { value: 4, suffix: "", label: "Brands built and run daily" },
    { value: 100, suffix: "+", label: "Designs and content pieces shipped" },
    { value: 4, suffix: "", label: "Service lines, one studio" },
    { value: 24, suffix: "h", label: "Reply time on WhatsApp" },
  ];
  return (
    <section className="border-b border-line bg-paper">
      <div className="mx-auto grid max-w-7xl grid-cols-2 px-5 py-12 sm:px-8 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Counter key={s.label} {...s} delay={i * 0.08} />
        ))}
      </div>
    </section>
  );
}

function Counter({
  value,
  suffix,
  label,
  delay,
}: {
  value: number;
  suffix: string;
  label: string;
  delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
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
      delay,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 88%", once: true },
      onUpdate: () => {
        el.textContent = `${Math.round(obj.n)}${suffix}`;
      },
    });
    return () => {
      tween.kill();
    };
  }, [value, suffix, delay, reduce]);
  return (
    <div className="px-2 py-4 text-center sm:px-6">
      <div ref={ref} className="font-display text-4xl text-char sm:text-5xl">
        0{suffix}
      </div>
      <p className="mx-auto mt-2 max-w-[180px] text-xs leading-relaxed text-smoke sm:text-sm">
        {label}
      </p>
    </div>
  );
}
