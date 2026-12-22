"use client";

import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type MouseEvent as ReactMouseEvent,
} from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    const anchorHandler = (e: Event) => {
      const target = (e.target as HTMLElement).closest(
        'a[href^="#"]',
      ) as HTMLAnchorElement | null;
      if (!target) return;
      const id = target.getAttribute("href");
      if (!id || id === "#") return;
      const el = document.querySelector(id);
      if (el) {
        e.preventDefault();
        lenis.scrollTo(el as HTMLElement, { offset: -72 });
      }
    };
    document.addEventListener("click", anchorHandler);
    return () => {
      document.removeEventListener("click", anchorHandler);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [reduce]);
  return <>{children}</>;
}

export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return;
    let x = -100;
    let y = -100;
    let rx = -100;
    let ry = -100;
    let raf = 0;
    const move = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      }
      const t = e.target as HTMLElement;
      const active = t.closest(
        'a, button, [data-cursor], input, textarea, select, [role="button"]',
      );
      ringRef.current?.classList.toggle("is-active", Boolean(active));
    };
    const loop = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", move, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(raf);
    };
  }, [reduce]);
  if (reduce) return null;
  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden />
      <div ref={ringRef} className="cursor-ring" aria-hidden />
    </>
  );
}

export function Preloader() {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) {
      setDone(true);
      return;
    }
    const start = performance.now();
    const dur = 1100;
    let raf = 0;
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      setCount(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(step);
      else setTimeout(() => setDone(true), 180);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [reduce]);
  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-paper"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="arch flex h-44 w-32 flex-col items-center justify-end overflow-hidden border border-line bg-cream pb-6">
            <div className="font-display text-5xl text-char">
              {count}
              <span className="text-flame">%</span>
            </div>
          </div>
          <div className="mt-6 h-[3px] w-48 overflow-hidden rounded bg-char/10">
            <div
              className="h-full bg-flame transition-[width] duration-100"
              style={{ width: `${count}%` }}
            />
          </div>
          <p className="mt-4 text-xs uppercase tracking-[0.35em] text-smoke">
            Michael Akinbodewa
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Magnetic({
  children,
  strength = 0.35,
  className = "",
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const onMove = (e: ReactMouseEvent) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    gsap.to(ref.current, {
      x: x * strength,
      y: y * strength,
      duration: 0.4,
      ease: "power3.out",
    });
  };
  const onLeave = () => {
    if (!ref.current) return;
    gsap.to(ref.current, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.4)" });
  };
  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`inline-block ${className}`}
    >
      {children}
    </div>
  );
}

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#*+";

export function ScrambleLabel({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    let raf = 0;
    let started = false;
    const run = () => {
      if (started) return;
      started = true;
      const start = performance.now();
      const dur = 700;
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / dur);
        const reveal = Math.floor(p * text.length);
        let out = "";
        for (let i = 0; i < text.length; i++) {
          out +=
            i < reveal || text[i] === " "
              ? text[i]
              : SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        }
        el.textContent = out;
        if (p < 1) raf = requestAnimationFrame(step);
        else el.textContent = text;
      };
      raf = requestAnimationFrame(step);
    };
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && run()),
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [text, reduce]);
  return (
    <span ref={ref} className={className}>
      {text}
    </span>
  );
}

export function Reveal({
  children,
  delay = 0,
  y = 36,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Arch image reveal: the frame opens upward with an arch clip. */
export function ArchReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={
        reduce
          ? false
          : { clipPath: "inset(100% 0% 0% 0% round 999px 999px 28px 28px)" }
      }
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 999px 999px 28px 28px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  sub,
  dark = false,
}: {
  eyebrow: string;
  title: ReactNode;
  sub?: string;
  dark?: boolean;
}) {
  return (
    <div className="mb-12 sm:mb-16">
      <Reveal>
        <p className="font-hand text-[26px] leading-none text-flame sm:text-3xl">
          <ScrambleLabel text={eyebrow} />
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2
          className={`font-display mt-5 text-4xl leading-[1.02] uppercase sm:text-6xl lg:text-7xl ${
            dark ? "text-paper" : "text-char"
          }`}
        >
          {title}
        </h2>
      </Reveal>
      {sub && (
        <Reveal delay={0.16}>
          <p
            className={`mt-5 max-w-2xl text-base leading-relaxed sm:text-lg ${
              dark ? "text-paper/70" : "text-smoke"
            }`}
          >
            {sub}
          </p>
        </Reveal>
      )}
    </div>
  );
}

const NAV = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Tools", href: "#tools" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
];


/** Parallax section background art with a soft light overlay for contrast. */
export function ParallaxBg({
  src,
  overlay = "bg-gradient-to-b from-paper/80 via-paper/55 to-paper/85",
  className = "",
  eager = false,
}: {
  src: string;
  overlay?: string;
  className?: string;
  eager?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce || !ref.current) return;
    const img = ref.current.querySelector("img");
    if (!img) return;
    const tween = gsap.fromTo(
      img,
      { yPercent: -8 },
      {
        yPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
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
    <div ref={ref} aria-hidden className={`absolute inset-0 overflow-hidden ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        className="h-[118%] w-full object-cover"
      />
      <div className={`absolute inset-0 ${overlay}`} />
    </div>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className="fixed inset-x-3 top-3 z-50 sm:inset-x-6 sm:top-5">
      <div
        className={`glass mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-full transition-all duration-500 ${
          scrolled ? "px-4 py-2 sm:px-5" : "px-4 py-3 sm:px-6 sm:py-3.5"
        }`}
      >
        <a href="#top" className="flex min-w-0 items-center gap-3" aria-label="AIMCREA8 home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo-mark.png"
            alt="AIMCREA8 logo"
            className={`shrink-0 rounded-[3px] object-cover shadow-[0_0_0_1px_rgba(28,27,25,0.14)] transition-all duration-500 ${
              scrolled ? "h-[9px] w-[9px]" : "h-[11px] w-[11px]"
            }`}
          />
          <span className="leading-none">
            <span className="font-display block whitespace-nowrap text-base uppercase tracking-wide text-char sm:text-xl">
              Aim<span className="text-flame">crea8</span>
            </span>
            <span className="mt-0.5 hidden text-[10px] font-semibold uppercase tracking-[0.28em] text-smoke sm:block">
              Michael Akinbodewa
            </span>
          </span>
        </a>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="rounded-full px-4 py-2 text-sm font-semibold text-char/75 transition hover:bg-white/70 hover:text-char"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Magnetic>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-flame px-4 py-2.5 text-[13px] font-bold text-white shadow-[0_14px_34px_-12px_rgba(249,115,22,0.9)] transition hover:bg-ember sm:gap-2 sm:px-5 sm:text-sm"
            >
              Start a project
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </Magnetic>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Toggle menu"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white/70 text-char lg:hidden"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="glass mx-auto mt-2 max-w-7xl rounded-[28px] p-3 lg:hidden"
            aria-label="Mobile"
          >
            {NAV.map((n, i) => (
              <motion.a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="font-display flex items-center justify-between rounded-2xl px-4 py-3.5 text-xl uppercase text-char transition hover:bg-white/70"
              >
                {n.label}
                <span className="text-flame">→</span>
              </motion.a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 block rounded-full bg-flame px-5 py-3.5 text-center font-bold text-white"
            >
              Start a project
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

export function WhatsAppFloat() {
  return (
    <motion.a
      href="https://wa.me/2349032811254?text=Hi%20Dev%2C%20I%20want%20to%20start%20a%20project."
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      initial={{ opacity: 0, scale: 0.6, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.6, type: "spring", stiffness: 260, damping: 18 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      className="fixed bottom-[68px] right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_18px_40px_-12px_rgba(37,211,102,0.8)] sm:right-7 xl:bottom-7"
    >
      <svg width="27" height="27" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2Zm5.4 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.2.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.2Z" />
      </svg>
      <span className="animate-pulse-dot absolute right-0.5 top-0.5 h-3 w-3 rounded-full bg-flame ring-2 ring-white" aria-hidden />
    </motion.a>
  );
}

export function Footer() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      timeZone: "Africa/Lagos",
    });
    const update = () => setTime(fmt.format(new Date()));
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <footer className="relative overflow-hidden bg-char text-paper">
      <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-8 sm:pt-20">
        <div className="flex flex-wrap items-start justify-between gap-10">
          <div>
            <a href="#top" className="flex items-center gap-3" aria-label="Back to top">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/logo-mark.png"
                alt="AIMCREA8 logo"
                className="h-12 w-12 rounded-2xl object-cover"
              />
              <span className="font-display text-2xl uppercase">
                Aim<span className="text-flame">crea8</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-paper/60">
              Sites, designs, and videos that turn scrollers into clients.
            </p>
            <p className="mt-5 text-sm text-paper/60">
              Lagos, Nigeria · <span className="font-semibold text-paper">{time}</span> local
            </p>
          </div>
          <nav className="grid grid-cols-2 gap-x-14 gap-y-3 text-sm" aria-label="Footer">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="text-paper/70 transition hover:text-flame">
                {n.label}
              </a>
            ))}
            <a href="#contact" className="text-paper/70 transition hover:text-flame">
              Contact
            </a>
          </nav>
          <div className="space-y-3 text-sm">
            <a
              href="https://wa.me/2349032811254?text=Hi%20Dev%2C%20I%20want%20to%20start%20a%20project."
              target="_blank"
              rel="noreferrer"
              className="block text-paper/70 transition hover:text-flame"
            >
              WhatsApp +234 903 281 1254
            </a>
            <a href="mailto:aimdev.xyz@gmail.com" className="block text-paper/70 transition hover:text-flame">
              aimdev.xyz@gmail.com
            </a>
            <a
              href="https://www.linkedin.com/in/michael-akinbodewa-8a3908457/"
              target="_blank"
              rel="noreferrer"
              className="block text-paper/70 transition hover:text-flame"
            >
              LinkedIn
            </a>
            <a
              href="https://www.instagram.com/aimcrea8/"
              target="_blank"
              rel="noreferrer"
              className="block text-paper/70 transition hover:text-flame"
            >
              Instagram @aimcrea8
            </a>
          </div>
        </div>
        <div
          aria-hidden
          className="font-display pointer-events-none mt-14 select-none text-center text-[18vw] uppercase leading-[0.8] text-paper/[0.06] sm:text-[13rem]"
        >
          Aimcrea8
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-paper/10 pt-6 text-xs text-paper/45">
          <span>© 2026 Michael Akinbodewa. All rights reserved.</span>
          <span>Premium or nothing.</span>
        </div>
      </div>
    </footer>
  );
}
