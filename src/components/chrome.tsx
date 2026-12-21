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
        <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.35em] text-flame">
          <span className="h-[2px] w-10 bg-flame" />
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
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-line bg-paper/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="group flex items-center gap-3" aria-label="Home">
          <span className="arch-sm font-display flex h-11 w-9 items-end justify-center bg-char pb-1.5 text-lg text-paper transition-transform duration-300 group-hover:-rotate-6">
            A
          </span>
          <span className="leading-none">
            <span className="font-display block text-lg tracking-wide text-char">
              AIMCREA8
            </span>
            <span className="hidden text-[10px] uppercase tracking-[0.28em] text-smoke min-[420px]:block">
              Michael Akinbodewa
            </span>
          </span>
        </a>
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative text-sm font-medium text-char/75 transition hover:text-char"
            >
              {item.label}
              <span className="absolute -bottom-1.5 left-0 h-[2px] w-0 bg-flame transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Magnetic className="hidden sm:inline-block">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-flame px-4 py-2.5 text-[13px] font-semibold text-white shadow-[0_10px_30px_-10px_rgba(249,115,22,0.7)] transition hover:bg-ember sm:px-5 sm:text-sm"
            >
              Start a project
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M5 12h14M13 6l6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </Magnetic>
          <button
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white/70 text-char lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M4 8h16M4 16h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-line bg-paper/95 backdrop-blur-xl lg:hidden"
            aria-label="Mobile"
          >
            <div className="space-y-1 px-5 py-4">
              {NAV.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                  className="font-display block rounded-2xl px-3 py-3 text-2xl uppercase text-char hover:bg-cream"
                >
                  {item.label}
                </motion.a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-3 block rounded-full bg-flame px-5 py-3.5 text-center font-semibold text-white"
              >
                Start a project
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function LagosClock() {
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
  return <span className="tabular-nums">{time} WAT</span>;
}

export function Footer() {
  return (
    <footer className="relative bg-paper px-3 pt-6 sm:px-5">
      <div className="arch-panel relative overflow-hidden bg-char">
        <div className="mx-auto max-w-7xl px-5 pb-12 pt-24 sm:px-8 sm:pt-32">
          <div className="flex flex-col items-center text-center">
            <Reveal>
              <p className="font-display text-5xl uppercase leading-[0.95] text-paper sm:text-7xl">
                Let us build
                <br />
                <span className="text-flame">your next win.</span>
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <Magnetic className="mt-9">
                <a
                  href="https://wa.me/2349032811254?text=Hi%20Dev%2C%20I%20want%20to%20start%20a%20project."
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full bg-flame px-8 py-4 font-semibold text-white transition hover:bg-ember"
                >
                  Chat on WhatsApp
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </Magnetic>
            </Reveal>
          </div>
          <div className="mt-16 flex flex-col gap-8 border-t border-paper/10 pt-10 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <p className="font-display text-2xl uppercase text-paper">AIMCREA8</p>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-paper/60">
                Websites, designs, and videos that turn scrollers into clients.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-x-14 gap-y-6 text-sm">
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-paper/50">
                  Explore
                </p>
                <ul className="space-y-2">
                  {NAV.map((n) => (
                    <li key={n.href}>
                      <a href={n.href} className="text-paper/80 transition hover:text-flame">
                        {n.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-paper/50">
                  Connect
                </p>
                <ul className="space-y-2">
                  <li>
                    <a href="https://wa.me/2349032811254" target="_blank" rel="noreferrer" className="text-paper/80 transition hover:text-flame">
                      WhatsApp
                    </a>
                  </li>
                  <li>
                    <a href="mailto:aimdev.xyz@gmail.com" className="text-paper/80 transition hover:text-flame">
                      Email
                    </a>
                  </li>
                  <li>
                    <a href="https://www.linkedin.com/in/michael-akinbodewa-8a3908457/" target="_blank" rel="noreferrer" className="text-paper/80 transition hover:text-flame">
                      LinkedIn
                    </a>
                  </li>
                  <li>
                    <a href="https://www.instagram.com/aimcrea8/" target="_blank" rel="noreferrer" className="text-paper/80 transition hover:text-flame">
                      Instagram
                    </a>
                  </li>
                  <li>
                    <a href="https://x.com/Faithfundedx" target="_blank" rel="noreferrer" className="text-paper/80 transition hover:text-flame">
                      X
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="mt-12 flex flex-col gap-3 border-t border-paper/10 pt-6 text-xs text-paper/50 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Michael Akinbodewa. All rights reserved.</p>
            <p>
              Lagos, Nigeria · <LagosClock />
            </p>
          </div>
        </div>
        <div
          aria-hidden
          className="font-display pointer-events-none absolute -bottom-8 left-0 right-0 text-center text-[19vw] leading-none text-paper/[0.04] select-none"
        >
          AIMCREA8
        </div>
      </div>
    </footer>
  );
}
