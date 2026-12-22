"use client";

import { useEffect, useState, type ReactNode } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Lenis from "lenis";

export const EASE = [0.22, 1, 0.36, 1] as const;
export const WA_LINK =
  "https://wa.me/2349032811254?text=Hi%20Dev%2C%20I%20want%20to%20start%20a%20project.";

export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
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
        lenis.scrollTo(el as HTMLElement, { offset: -84 });
      }
    };
    document.addEventListener("click", anchorHandler);
    return () => {
      document.removeEventListener("click", anchorHandler);
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, [reduce]);
  return <>{children}</>;
}

export function Reveal({
  children,
  delay = 0,
  y = 24,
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
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  sub,
  center = false,
}: {
  eyebrow: string;
  title: ReactNode;
  sub?: string;
  center?: boolean;
}) {
  return (
    <div className={`mb-12 sm:mb-16 ${center ? "text-center" : ""}`}>
      <Reveal>
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-flame">
          {eyebrow}
        </p>
      </Reveal>
      <Reveal delay={0.06}>
        <h2 className="mt-4 text-[34px] font-semibold leading-[1.08] tracking-[-0.03em] text-zinc-50 sm:text-5xl">
          {title}
        </h2>
      </Reveal>
      {sub && (
        <Reveal delay={0.12}>
          <p
            className={`mt-4 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg ${
              center ? "mx-auto" : ""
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
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Tools", href: "#tools" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
];

export function Logo({ size = 28 }: { size?: number }) {
  return (
    <span className="flex items-center gap-2.5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/logo-mark.png"
        alt="AIMCREA8 logo"
        width={size}
        height={size}
        className="shrink-0 rounded-[7px] object-cover ring-1 ring-white/15"
        style={{ width: size, height: size }}
      />
      <span className="text-[15px] font-semibold tracking-[0.08em] text-zinc-50">
        AIM<span className="text-flame">CREA8</span>
      </span>
    </span>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-6">
      <div className="glass mx-auto flex max-w-[1200px] items-center justify-between gap-3 rounded-full py-2 pl-4 pr-2 shadow-[0_16px_40px_-16px_rgba(0,0,0,0.8)] sm:pl-5">
        <a href="#top" aria-label="AIMCREA8 home" className="shrink-0">
          <Logo />
        </a>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-zinc-400 transition hover:bg-white/[0.06] hover:text-zinc-50"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="inline-flex items-center whitespace-nowrap rounded-full bg-flame px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-ember sm:px-5"
          >
            Start a project
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Toggle menu"
            className="flex h-10 w-10 items-center justify-center rounded-full text-zinc-200 transition hover:bg-white/[0.06] lg:hidden"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="glass mx-auto mt-2 max-w-[1200px] rounded-2xl p-2 lg:hidden"
            aria-label="Mobile"
          >
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 text-[15px] font-medium text-zinc-200 transition hover:bg-white/[0.06]"
              >
                {n.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-1 block rounded-xl bg-flame px-4 py-3 text-center text-[15px] font-semibold text-white"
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
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 560);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <motion.a
      href={WA_LINK}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      initial={false}
      animate={{
        opacity: visible ? 1 : 0,
        scale: visible ? 1 : 0.8,
        pointerEvents: visible ? "auto" : "none",
      }}
      transition={{ duration: 0.35, ease: EASE }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-5 right-4 z-50 flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_16px_36px_-10px_rgba(37,211,102,0.65)] sm:right-6"
    >
      <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2Zm5.4 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.2.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.2Z" />
      </svg>
    </motion.a>
  );
}

export function Footer() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Africa/Lagos",
    });
    const update = () => setTime(fmt.format(new Date()));
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);
  return (
    <footer className="border-t border-white/[0.08]">
      <div className="mx-auto max-w-[1200px] px-5 pb-10 pt-16 sm:px-8">
        <div className="flex flex-wrap items-start justify-between gap-10">
          <div className="max-w-xs">
            <a href="#top" aria-label="Back to top">
              <Logo />
            </a>
            <p className="mt-4 text-sm leading-relaxed text-zinc-500">
              Sites, designs, and videos that turn scrollers into clients.
            </p>
            <p className="mt-4 text-sm text-zinc-500">
              Lagos, Nigeria{time ? ` · ${time} local` : ""}
            </p>
          </div>
          <nav className="grid grid-cols-2 gap-x-14 gap-y-3 text-sm" aria-label="Footer">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="text-zinc-400 transition hover:text-zinc-50">
                {n.label}
              </a>
            ))}
            <a href="#contact" className="text-zinc-400 transition hover:text-zinc-50">
              Contact
            </a>
          </nav>
          <div className="space-y-3 text-sm">
            <a href={WA_LINK} target="_blank" rel="noreferrer" className="block text-zinc-400 transition hover:text-zinc-50">
              WhatsApp +234 903 281 1254
            </a>
            <a href="mailto:aimdev.xyz@gmail.com" className="block text-zinc-400 transition hover:text-zinc-50">
              aimdev.xyz@gmail.com
            </a>
            <a
              href="https://www.linkedin.com/in/michael-akinbodewa-8a3908457/"
              target="_blank"
              rel="noreferrer"
              className="block text-zinc-400 transition hover:text-zinc-50"
            >
              LinkedIn
            </a>
            <a
              href="https://www.instagram.com/aimcrea8/"
              target="_blank"
              rel="noreferrer"
              className="block text-zinc-400 transition hover:text-zinc-50"
            >
              Instagram @aimcrea8
            </a>
          </div>
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-6 text-[13px] text-zinc-600">
          <span>© 2026 Michael Akinbodewa. All rights reserved.</span>
          <span>Premium or nothing.</span>
        </div>
      </div>
    </footer>
  );
}
