"use client";

import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "./chrome";

const BRANDS = ["@aimcrea8", "@michaelgrowx", "@buildkingdommillions", "Faith Forex"];

function fadeUp(delay: number, reduce: boolean | null) {
  return {
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: EASE },
  } as const;
}

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section id="top" className="relative overflow-hidden">
      {/* Atmosphere: fine grid plus one soft orange glow. Nothing else. */}
      <div aria-hidden className="grid-bg absolute inset-0" />
      <div
        aria-hidden
        className="absolute left-1/2 top-[-320px] h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-flame/[0.13] blur-[140px]"
      />

      <div className="relative mx-auto max-w-[1200px] px-5 pt-32 text-center sm:px-8 sm:pt-40">
        <motion.div {...fadeUp(0.05, reduce)} className="flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-zinc-300">
            <span className="animate-pulse-dot h-1.5 w-1.5 rounded-full bg-flame" aria-hidden />
            Available for new projects
          </span>
        </motion.div>

        <motion.h1
          {...fadeUp(0.14, reduce)}
          data-hero-headline
          className="mx-auto mt-7 max-w-4xl text-[38px] font-semibold leading-[1.06] tracking-[-0.035em] text-zinc-50 min-[420px]:text-[44px] sm:text-6xl lg:text-[76px]"
        >
          <span className="block">Sites. Designs.</span>
          <span className="block">Videos that turn</span>
          <span className="block">
            scrollers to <span className="text-flame">clients.</span>
          </span>
        </motion.h1>

        <motion.p
          {...fadeUp(0.24, reduce)}
          data-hero-sub
          className="mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-zinc-400 sm:text-lg"
        >
          Booking websites, carousels, and video
          <br /> for brands that want clients, not views.
        </motion.p>

        <motion.div
          {...fadeUp(0.34, reduce)}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#contact"
            className="inline-flex items-center rounded-full bg-flame px-6 py-3 text-[15px] font-semibold text-white shadow-[0_12px_32px_-10px_rgba(249,115,22,0.7)] transition hover:bg-ember"
          >
            Start a project
          </a>
          <a
            href="#work"
            className="inline-flex items-center rounded-full border border-white/12 bg-white/[0.04] px-6 py-3 text-[15px] font-semibold text-zinc-100 transition hover:border-white/25 hover:bg-white/[0.07]"
          >
            View the work
          </a>
        </motion.div>

        {/* Product showcase */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 48 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: EASE }}
          className="relative mx-auto mt-16 max-w-[980px] sm:mt-20"
          style={{ perspective: 1400 }}
        >
          <div
            aria-hidden
            className="absolute inset-x-8 -bottom-10 h-40 rounded-full bg-flame/20 blur-[90px]"
          />
          <motion.a
            href="https://christone.xyz"
            target="_blank"
            rel="noreferrer"
            aria-label="Visit the Christone website, built by Dev"
            initial={reduce ? false : { rotateX: 7 }}
            animate={{ rotateX: 0 }}
            transition={{ duration: 1.2, delay: 0.55, ease: EASE }}
            className="card relative block overflow-hidden rounded-2xl text-left shadow-[0_48px_96px_-32px_rgba(0,0,0,0.85)]"
            style={{ transformStyle: "preserve-3d" }}
          >
            <span className="flex items-center gap-3 border-b border-white/[0.08] bg-white/[0.03] px-4 py-3">
              <span className="flex gap-1.5" aria-hidden>
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-flame/80" />
              </span>
              <span className="mx-auto rounded-md bg-white/[0.05] px-3 py-1 text-xs font-medium text-zinc-400">
                christone.xyz
              </span>
              <span className="hidden text-xs font-medium text-zinc-500 sm:block">Live site</span>
            </span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/works/site-christone.jpg"
              alt="Christone website homepage, designed and built by Dev"
              width={1280}
              height={800}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              draggable={false}
              className="block aspect-[16/10] w-full select-none bg-zinc-900 object-contain"
            />
          </motion.a>

          {/* Floating proof chips, desktop only */}
          <motion.div
            aria-hidden
            initial={reduce ? false : { opacity: 0, y: 24, rotate: -6 }}
            animate={{ opacity: 1, y: 0, rotate: -4 }}
            transition={{ duration: 0.9, delay: 0.95, ease: EASE }}
            className="card absolute -left-14 top-20 hidden w-[132px] overflow-hidden rounded-xl p-1.5 shadow-[0_32px_64px_-24px_rgba(0,0,0,0.9)] xl:block"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/works/faith-forex-1.jpg"
              alt=""
              loading="eager"
              draggable={false}
              className="block aspect-[4/5] w-full select-none rounded-lg bg-zinc-900 object-contain"
            />
          </motion.div>
          <motion.div
            aria-hidden
            initial={reduce ? false : { opacity: 0, y: 24, rotate: 6 }}
            animate={{ opacity: 1, y: 0, rotate: 4 }}
            transition={{ duration: 0.9, delay: 1.05, ease: EASE }}
            className="card absolute -right-12 bottom-14 hidden w-[104px] overflow-hidden rounded-xl p-1.5 shadow-[0_32px_64px_-24px_rgba(0,0,0,0.9)] xl:block"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/works/gods-generals-poster.jpg"
              alt=""
              loading="eager"
              draggable={false}
              className="block aspect-[9/16] w-full select-none rounded-lg bg-zinc-900 object-contain"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Brands strip: one straight line, fully visible */}
      <motion.div
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="relative mt-16 border-y border-white/[0.08] sm:mt-20"
      >
        <div className="mx-auto flex max-w-[1200px] flex-nowrap items-center justify-between gap-2 whitespace-nowrap px-4 py-5 sm:justify-center sm:gap-x-10 sm:px-8">
          <span className="hidden text-[11px] font-semibold uppercase tracking-[0.22em] text-zinc-600 lg:inline">
            Brands I run daily
          </span>
          {BRANDS.map((b) => (
            <span key={b} className="text-[11px] font-medium text-zinc-400 sm:text-sm">
              {b}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
