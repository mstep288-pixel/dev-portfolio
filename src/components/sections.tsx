"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading, Reveal, Magnetic, ArchReveal } from "./chrome";

const SERVICES = [
  {
    n: "01",
    title: "Website Development",
    result: "More bookings. More showings.",
    deliverables: ["Booking pages", "WhatsApp flow", "Fast mobile build", "Copy that sells"],
    icon: (
      <path d="M4 5h16v11H4zM4 9h16M8 20h8M12 16v4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    n: "02",
    title: "Graphic and Carousel Design",
    result: "Content people save and share.",
    deliverables: ["Carousel series", "Flyers", "Brand templates", "Launch visuals"],
    icon: (
      <path d="M5 4h11v16H5zM16 8h3v12h-3M8 9h5M8 13h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    n: "03",
    title: "Illustration and Book Design",
    result: "A face people remember.",
    deliverables: ["Book covers", "Interior layout", "Illustrated series", "Characters and scenes"],
    icon: (
      <path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11M9 8l2 2-2 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    n: "04",
    title: "Social Media and Video Editing",
    result: "Video that holds attention.",
    deliverables: ["Short-form editing", "Motion design", "Content system", "Hooks and captions"],
    icon: (
      <path d="M4 6h16v12H4zM4 6l4 4M9 6l4 4M14 6l4 4M10 14.5l5-2.5-5-2.5z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
];

export function Services() {
  return (
    <section id="services" className="grain relative overflow-hidden bg-cream">
      <div
        aria-hidden
        className="arch-panel pointer-events-none absolute -top-40 right-[3%] h-[480px] w-[300px] bg-paper/70"
      />
      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          eyebrow="Services"
          title={
            <>
              Four ways to <span className="text-flame">win clients</span>
            </>
          }
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.08} className="h-full">
              <article className="group flex h-full flex-col items-center rounded-[28px] border border-line bg-white px-6 pb-8 pt-10 text-center shadow-[0_24px_50px_-36px_rgba(28,27,25,0.45)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_40px_70px_-40px_rgba(28,27,25,0.5)]">
                <span className="arch-sm flex h-20 w-16 items-end justify-center bg-cream pb-3 text-flame transition-colors duration-500 group-hover:bg-flame group-hover:text-white">
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden>
                    {s.icon}
                  </svg>
                </span>
                <span className="mt-5 text-[11px] font-bold uppercase tracking-[0.3em] text-smoke">
                  {s.n}
                </span>
                <h3 className="font-display mt-2 text-2xl uppercase leading-tight text-char">
                  {s.title}
                </h3>
                <p className="mt-2 font-semibold text-flame">{s.result}</p>
                <div className="mt-5 flex flex-wrap justify-center gap-2">
                  {s.deliverables.map((d) => (
                    <span
                      key={d}
                      className="rounded-full bg-cream px-3 py-1.5 text-[11px] font-medium uppercase tracking-wider text-char/75"
                    >
                      {d}
                    </span>
                  ))}
                </div>
                <a
                  href="#contact"
                  className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-semibold text-char transition hover:text-flame"
                >
                  Start with this
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.15}>
          <div className="arch relative mx-auto mt-14 max-w-3xl overflow-hidden border border-line shadow-[0_40px_80px_-48px_rgba(28,27,25,0.55)]">
            <Image
              src="/images/services-illustration.jpg"
              alt="Illustration of the four creative services orbiting one studio"
              width={1200}
              height={700}
              className="aspect-[16/8] w-full object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const PROCESS = [
  { n: "01", title: "Tell me the goal", body: "One WhatsApp message. Reply within a day." },
  { n: "02", title: "See the direction", body: "Mockup, style, or sample first. You approve." },
  { n: "03", title: "Build and refine", body: "Premium build, visible progress, your feedback in." },
  { n: "04", title: "Launch and grow", body: "Go live. Measure bookings. Double down." },
];

export function Process() {
  return (
    <section id="process" className="bg-paper px-3 pt-4 sm:px-5">
      <div className="arch-panel relative overflow-hidden bg-char">
        <div className="mx-auto max-w-7xl px-5 pb-20 pt-24 sm:px-8 sm:pb-24 sm:pt-32">
          <SectionHeading
            dark
            eyebrow="Process"
            title={
              <>
                Simple. Fast. <span className="text-flame">Premium.</span>
              </>
            }
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((p, i) => (
              <Reveal key={p.n} delay={i * 0.1} className="h-full">
                <article className="group h-full rounded-[28px] border border-paper/10 bg-char2 p-7 text-center transition-colors duration-500 hover:border-flame/60">
                  <span className="arch-sm mx-auto flex h-20 w-16 items-end justify-center bg-paper/[0.06] pb-3">
                    <span className="font-display text-outline-paper text-3xl leading-none transition-all duration-500 group-hover:text-flame group-hover:[-webkit-text-stroke:0px]">
                      {p.n}
                    </span>
                  </span>
                  <h3 className="font-display mt-6 text-2xl uppercase text-paper">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-paper/65">{p.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="grain relative overflow-hidden bg-paper">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2 lg:gap-20">
        <div className="relative mx-auto w-full max-w-[520px]">
          <div className="flex items-end justify-center gap-5">
            <ArchReveal className="w-[58%] shrink-0">
              <div className="arch relative overflow-hidden border border-line shadow-[0_40px_80px_-44px_rgba(28,27,25,0.55)]">
                <Image
                  src="/images/dev-portrait.jpg"
                  alt="Portrait of Michael Akinbodewa"
                  width={700}
                  height={933}
                  className="aspect-[3/4] w-full object-cover object-top"
                />
              </div>
            </ArchReveal>
            <ArchReveal delay={0.15} className="hidden w-[42%] shrink-0 min-[480px]:block">
              <div className="arch relative overflow-hidden border border-line shadow-[0_30px_60px_-36px_rgba(28,27,25,0.5)]">
                <Image
                  src="/images/about-illustration.jpg"
                  alt="Illustration of Lagos at dusk"
                  width={560}
                  height={840}
                  className="aspect-[2/3] w-full object-cover"
                />
              </div>
            </ArchReveal>
          </div>
          <Reveal delay={0.2}>
            <div className="mx-auto mt-8 flex w-fit flex-wrap items-center justify-center gap-x-6 gap-y-2 rounded-full border border-line bg-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-char shadow-sm">
              <span>FUTA 2026</span>
              <span className="text-flame">4.31/5.00</span>
              <span>Lagos</span>
              <span className="text-flame">4 brands daily</span>
            </div>
          </Reveal>
        </div>
        <div>
          <SectionHeading
            eyebrow="About Dev"
            title={
              <>
                Engineer. Creator. <span className="text-flame">Builder.</span>
              </>
            }
          />
          <Reveal>
            <div className="-mt-6 space-y-4 text-lg leading-relaxed text-smoke">
              <p>
                Software Engineering graduate, FUTA 2026. I build brands in
                public and run four of them daily.
              </p>
              <p>
                Everything I sell, I use first. If it does not earn attention
                for my brands, it never reaches a client.
              </p>
              <p className="font-semibold text-char">
                Premium or nothing. More bookings. More sales.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-9 flex flex-wrap gap-4">
              <Magnetic>
                <a
                  href="#contact"
                  className="inline-flex rounded-full bg-flame px-7 py-3.5 font-semibold text-white shadow-[0_16px_40px_-12px_rgba(249,115,22,0.8)] transition hover:bg-ember"
                >
                  Work with me
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href="https://www.linkedin.com/in/michael-akinbodewa-8a3908457/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex rounded-full border border-char/20 bg-white px-7 py-3.5 font-semibold text-char transition hover:border-flame hover:text-flame"
                >
                  LinkedIn
                </a>
              </Magnetic>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const BRANDS = [
  {
    handle: "@aimcrea8",
    name: "AIMCREA8",
    what: "Booking websites for clinics and realtors.",
    href: "https://www.instagram.com/aimcrea8/",
  },
  {
    handle: "@michaelgrowx",
    name: "God's Generals",
    what: "Short documentary series, built for retention.",
    href: "https://www.instagram.com/michaelgrowx/",
  },
  {
    handle: "@buildkingdommillions",
    name: "Build Kingdom Millions",
    what: "Kingdom business carousels, posted daily.",
    href: "https://www.instagram.com/buildkingdommillions/",
  },
  {
    handle: "@Faithfundedx",
    name: "Faith Forex",
    what: "Illustrated trading lessons on X.",
    href: "https://x.com/Faithfundedx",
  },
];

export function Brands() {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          eyebrow="Brands I Run"
          title={
            <>
              Proven in public, <span className="text-flame">every day</span>
            </>
          }
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {BRANDS.map((b, i) => (
            <Reveal key={b.handle} delay={i * 0.08} className="h-full">
              <a
                href={b.href}
                target="_blank"
                rel="noreferrer"
                className="group flex h-full flex-col items-center rounded-[28px] border border-line bg-white px-6 pb-8 pt-10 text-center shadow-[0_24px_50px_-38px_rgba(28,27,25,0.45)] transition-all duration-500 hover:-translate-y-2"
              >
                <span className="arch-sm flex h-16 w-14 items-end justify-center bg-cream pb-2.5 font-display text-xl text-flame transition-colors duration-500 group-hover:bg-char group-hover:text-paper">
                  {b.name.charAt(0)}
                </span>
                <span className="mt-5 text-[11px] font-bold uppercase tracking-[0.22em] text-flame">
                  {b.handle}
                </span>
                <span className="font-display mt-2 text-2xl uppercase leading-tight text-char">
                  {b.name}
                </span>
                <span className="mt-3 flex-1 text-sm leading-relaxed text-smoke">
                  {b.what}
                </span>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-char transition group-hover:text-flame">
                  Visit brand
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path d="M7 17L17 7M9 7h8v8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const FAQS = [
  {
    q: "How much does a project cost?",
    a: "Fixed package pricing where possible, quoted clearly after a short chat. No vague ranges.",
  },
  {
    q: "How fast can you deliver?",
    a: "Homepage concepts in days. Carousels and edits turn around fast. Timelines agreed upfront.",
  },
  {
    q: "Do you offer revisions?",
    a: "Yes. You approve the direction first, then we refine until you are proud to launch it.",
  },
  {
    q: "How do we start?",
    a: "One WhatsApp message: what you sell, who it is for. I reply within a day.",
  },
  {
    q: "Do you work outside Nigeria?",
    a: "Yes. Lagos based, working with brands in the US, UK, and beyond. Fully remote.",
  },
  {
    q: "Site, design, and video together?",
    a: "That is the advantage. One premium system across your whole brand.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative overflow-hidden bg-paper">
      <div
        aria-hidden
        className="arch-panel pointer-events-none absolute -top-32 right-[4%] h-[420px] w-[280px] bg-cream"
      />
      <div className="relative mx-auto max-w-4xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          eyebrow="FAQ"
          title={
            <>
              Answered <span className="text-flame">straight</span>
            </>
          }
        />
        <div className="space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.05}>
                <div
                  className={`overflow-hidden rounded-[24px] border bg-white transition-colors duration-500 ${
                    isOpen ? "border-flame/60 shadow-[0_24px_50px_-36px_rgba(249,115,22,0.6)]" : "border-line"
                  }`}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left sm:px-8"
                  >
                    <span className="font-display text-lg uppercase tracking-wide text-char sm:text-xl">
                      {f.q}
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${
                        isOpen
                          ? "rotate-45 border-flame bg-flame text-white"
                          : "border-line text-char"
                      }`}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                        <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                      </svg>
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p className="px-6 pb-6 leading-relaxed text-smoke sm:px-8">
                          {f.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

type ContactState =
  | { status: "idle" }
  | { status: "sending" }
  | { status: "stored"; message: string }
  | { status: "fallback"; message: string; whatsapp: string; mailto: string }
  | { status: "error"; message: string };

export function Contact() {
  const [state, setState] = useState<ContactState>({ status: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setState({ status: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          service: data.get("service"),
          message: data.get("message"),
        }),
      });
      const json = await res.json();
      if (json.ok && json.stored) {
        setState({ status: "stored", message: json.message });
        form.reset();
      } else if (json.fallback) {
        setState({
          status: "fallback",
          message: json.message,
          whatsapp: json.whatsapp,
          mailto: json.mailto,
        });
      } else {
        setState({
          status: "error",
          message: json.error || "Something went wrong. Please use WhatsApp below.",
        });
      }
    } catch {
      setState({
        status: "error",
        message: "Network error. Please reach me on WhatsApp or email below.",
      });
    }
  }

  return (
    <section id="contact" className="grain relative overflow-hidden bg-cream">
      <div className="relative mx-auto grid max-w-7xl items-start gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Start a Project"
            title={
              <>
                Tell me what you are <span className="text-flame">building</span>
              </>
            }
            sub="One message starts it. I reply within a day."
          />
          <Reveal>
            <div className="space-y-4">
              <a
                href="https://wa.me/2349032811254?text=Hi%20Dev%2C%20I%20want%20to%20start%20a%20project."
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-[24px] border border-line bg-white p-5 shadow-[0_20px_44px_-34px_rgba(28,27,25,0.5)] transition hover:border-flame/60"
              >
                <span className="arch-sm flex h-14 w-12 shrink-0 items-end justify-center bg-flame pb-2.5 text-white">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2Zm5.4 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.2.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.2Z" />
                  </svg>
                </span>
                <span>
                  <span className="block font-semibold text-char">WhatsApp, fastest reply</span>
                  <span className="block text-sm text-smoke">+234 903 281 1254</span>
                </span>
              </a>
              <a
                href="mailto:aimdev.xyz@gmail.com"
                className="flex items-center gap-4 rounded-[24px] border border-line bg-white p-5 shadow-[0_20px_44px_-34px_rgba(28,27,25,0.5)] transition hover:border-flame/60"
              >
                <span className="arch-sm flex h-14 w-12 shrink-0 items-end justify-center bg-cream pb-2.5 text-flame">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path d="M4 6h16v12H4zM4 7l8 6 8-6" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span>
                  <span className="block font-semibold text-char">Email</span>
                  <span className="block text-sm text-smoke">aimdev.xyz@gmail.com</span>
                </span>
              </a>
              <div className="flex flex-wrap gap-3 pt-1">
                {[
                  { label: "LinkedIn", href: "https://www.linkedin.com/in/michael-akinbodewa-8a3908457/" },
                  { label: "Instagram @aimcrea8", href: "https://www.instagram.com/aimcrea8/" },
                  { label: "Instagram @michaelgrowx", href: "https://www.instagram.com/michaelgrowx/" },
                  { label: "X @Faithfundedx", href: "https://x.com/Faithfundedx" },
                ].map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-line bg-white px-4 py-2 text-sm text-char/80 transition hover:border-flame hover:text-flame"
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <form
            onSubmit={onSubmit}
            className="arch-card border border-line bg-white px-6 pb-8 pt-14 shadow-[0_40px_80px_-48px_rgba(28,27,25,0.55)] sm:px-9"
          >
            <p className="font-display mb-7 text-center text-2xl uppercase text-char">
              Start here
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-smoke">
                  Your name
                </span>
                <input name="name" required placeholder="Jane Smith" className="field" />
              </label>
              <label className="block">
                <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-smoke">
                  Email
                </span>
                <input name="email" type="email" required placeholder="jane@brand.com" className="field" />
              </label>
            </div>
            <label className="mt-4 block">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-smoke">
                What do you need?
              </span>
              <select name="service" className="field" defaultValue="Website Development">
                <option>Website Development</option>
                <option>Graphic and Carousel Design</option>
                <option>Illustration and Book Design</option>
                <option>Social Media and Video Editing</option>
                <option>A combination</option>
              </select>
            </label>
            <label className="mt-4 block">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-smoke">
                About the project
              </span>
              <textarea
                name="message"
                required
                rows={4}
                placeholder="I run a clinic and need a booking website that turns views into appointments..."
                className="field resize-none"
              />
            </label>
            <button
              type="submit"
              disabled={state.status === "sending"}
              className="mt-6 w-full rounded-full bg-flame py-4 font-semibold text-white shadow-[0_16px_40px_-12px_rgba(249,115,22,0.8)] transition hover:bg-ember disabled:opacity-60"
            >
              {state.status === "sending" ? "Sending..." : "Send project enquiry"}
            </button>
            <AnimatePresence>
              {state.status === "stored" && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 rounded-2xl border border-flame/50 bg-flame/10 px-4 py-3 text-sm text-char"
                  role="status"
                >
                  {state.message}
                </motion.p>
              )}
              {state.status === "fallback" && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 rounded-2xl border border-flame/50 bg-flame/10 px-4 py-4 text-sm text-char"
                  role="status"
                >
                  <p>{state.message}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a
                      href={state.whatsapp}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full bg-flame px-4 py-2 font-semibold text-white"
                    >
                      Send on WhatsApp
                    </a>
                    <a
                      href={state.mailto}
                      className="rounded-full border border-char/25 px-4 py-2 font-semibold text-char"
                    >
                      Send by email
                    </a>
                  </div>
                </motion.div>
              )}
              {state.status === "error" && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 rounded-2xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-char"
                  role="alert"
                >
                  {state.message}
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
