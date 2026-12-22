"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading, Reveal, Magnetic, ParallaxBg } from "./chrome";

const wa = (text: string) =>
  `https://wa.me/2349032811254?text=${encodeURIComponent(text)}`;

const SERVICES = [
  {
    n: "01",
    name: "Website Development",
    line: "More bookings. More showings.",
    chips: ["Booking pages", "WhatsApp flow", "Fast mobile build", "Copy that sells"],
    img: "/images/svc-web.jpg",
    alt: "Illustrated booking website inside an arch",
    msg: "Hi Dev, I need a website that brings bookings.",
  },
  {
    n: "02",
    name: "Graphic and Carousel Design",
    line: "Content people save and share.",
    chips: ["Carousel series", "Flyers", "Brand templates", "Launch visuals"],
    img: "/images/svc-design.jpg",
    alt: "Illustrated carousel cards inside an arch",
    msg: "Hi Dev, I need graphic or carousel design.",
  },
  {
    n: "03",
    name: "Illustration and Book Design",
    line: "A face people remember.",
    chips: ["Book covers", "Interior layout", "Illustrated series", "Characters and scenes"],
    img: "/images/svc-illustration.jpg",
    alt: "Illustrated open book inside an arch",
    msg: "Hi Dev, I need illustration or book design.",
  },
  {
    n: "04",
    name: "Social Media and Video Editing",
    line: "Video that holds attention.",
    chips: ["Short-form editing", "Motion design", "Content system", "Hooks and captions"],
    img: "/images/svc-video.jpg",
    alt: "Illustrated vertical video phone inside an arch",
    msg: "Hi Dev, I need social media and video editing.",
  },
];

export function Services() {
  return (
    <section id="services" className="relative overflow-hidden">
      <ParallaxBg src="/images/bg-services.jpg" />
      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          eyebrow="Services"
          title={
            <>
              Four ways to <span className="text-flame">win clients</span>
            </>
          }
        />
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
          {SERVICES.map((s, i) => (
            <Reveal key={s.n} delay={(i % 2) * 0.08}>
              <article className="group relative flex min-h-[460px] flex-col justify-end overflow-hidden rounded-[28px] shadow-[0_36px_70px_-44px_rgba(28,27,25,0.6)] sm:min-h-[520px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={s.img}
                  alt={s.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-paper/95 via-paper/25 to-transparent" aria-hidden />
                <span className="font-display absolute left-5 top-5 rounded-full bg-char/85 px-3.5 py-1.5 text-sm text-paper backdrop-blur">
                  {s.n}
                </span>
                <div className="glass relative m-3 rounded-[22px] p-5 sm:m-4 sm:p-6">
                  <h3 className="font-display text-2xl uppercase leading-tight text-char sm:text-3xl">
                    {s.name}
                  </h3>
                  <p className="mt-1.5 font-semibold text-flame">{s.line}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {s.chips.map((c) => (
                      <span
                        key={c}
                        className="rounded-full bg-white/80 px-3 py-1.5 text-xs font-semibold text-char/80"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                  <a
                    href={wa(s.msg)}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-char px-5 py-2.5 text-sm font-bold text-paper transition hover:bg-flame"
                  >
                    Start with this →
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  { n: "01", title: "Tell me the goal", line: "One WhatsApp message. Reply within a day." },
  { n: "02", title: "See the direction", line: "Mockup, style, or sample first. You approve." },
  { n: "03", title: "Build and refine", line: "Premium build, visible progress, your feedback in." },
  { n: "04", title: "Launch and grow", line: "Go live. Measure bookings. Double down." },
];

export function Process() {
  return (
    <section id="process" className="relative overflow-hidden">
      <ParallaxBg src="/images/bg-process.jpg" />
      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          eyebrow="Process"
          title={
            <>
              Simple. Fast. <span className="text-flame">Premium.</span>
            </>
          }
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.08}>
              <div className="glass h-full rounded-[26px] p-6 transition-transform duration-300 hover:-translate-y-1.5">
                <span className="font-display text-5xl text-flame">{s.n}</span>
                <h3 className="font-display mt-4 text-xl uppercase text-char">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-smoke">{s.line}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const FACTS = ["4 brands daily", "100+ pieces shipped", "Reply within a day", "Lagos based, worldwide"];

const COLLAGE = [
  { src: "/works/faith-forex-1.jpg", alt: "Faith Forex carousel cover, full frame" },
  { src: "/works/joseph-1.jpg", alt: "Build Kingdom Millions carousel cover, full frame" },
  { src: "/works/workflow-2027.jpg", alt: "The 2027 Workflow flyer, full frame" },
  { src: "/works/austin-fust.jpg", alt: "Austin Fust booking website, full frame" },
];

export function About() {
  return (
    <section id="about" className="relative overflow-hidden">
      <ParallaxBg src="/images/bg-about.jpg" />
      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          eyebrow="About Dev"
          title={
            <>
              Engineer. Creator. <span className="text-flame">Builder.</span>
            </>
          }
        />
        <div className="grid items-start gap-5 lg:grid-cols-2">
          <Reveal className="min-w-0">
            <div className="glass rounded-[28px] p-6 sm:p-9">
              <p className="text-lg font-semibold leading-relaxed text-char sm:text-xl">
                I build brands in public and run four of them daily.
              </p>
              <p className="mt-4 leading-relaxed text-smoke">
                Everything I sell, I use first. If it does not earn attention for
                my brands, it never reaches a client.
              </p>
              <p className="font-display mt-6 text-2xl uppercase text-char">
                Premium or nothing. <span className="text-flame">More bookings. More sales.</span>
              </p>
              <div className="mt-7 flex flex-wrap gap-2">
                {FACTS.map((f) => (
                  <span
                    key={f}
                    className="rounded-full bg-char px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-paper"
                  >
                    {f}
                  </span>
                ))}
              </div>
              <Magnetic className="mt-8">
                <a
                  href={wa("Hi Dev, I want to start a project.")}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-flame px-6 py-3 font-bold text-white shadow-[0_16px_40px_-12px_rgba(249,115,22,0.8)] transition hover:bg-ember"
                >
                  Work with me →
                </a>
              </Magnetic>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="min-w-0">
            <div className="snap-row flex gap-4 overflow-x-auto pb-2 lg:grid lg:grid-cols-2 lg:overflow-visible">
              {COLLAGE.map((c) => (
                <figure
                  key={c.src}
                  className="glass-soft w-[68vw] max-w-[300px] shrink-0 rounded-[24px] p-2.5 lg:w-auto lg:max-w-none"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={c.src}
                    alt={c.alt}
                    loading="lazy"
                    draggable={false}
                    className="block aspect-[4/5] w-full select-none rounded-[16px] object-contain"
                  />
                </figure>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const BRANDS = [
  { handle: "@aimcrea8", name: "AIMCREA8", line: "Booking websites for clinics and realtors.", href: "https://www.instagram.com/aimcrea8/" },
  { handle: "@michaelgrowx", name: "God's Generals", line: "Documentary countdowns, posted daily.", href: "https://www.instagram.com/michaelgrowx/" },
  { handle: "@buildkingdommillions", name: "Build Kingdom Millions", line: "Kingdom business carousels that grow.", href: "https://www.instagram.com/buildkingdommillions/" },
  { handle: "@Faithfundedx", name: "Faith Forex", line: "Illustrated trading lessons on X.", href: "https://x.com/Faithfundedx" },
];

export function Brands() {
  return (
    <section className="relative overflow-hidden bg-cream">
      <div
        aria-hidden
        className="arch-panel pointer-events-none absolute -top-24 left-[6%] h-[380px] w-[260px] border border-line"
      />
      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
        <SectionHeading
          eyebrow="Brands I Run"
          title={
            <>
              Proven in public, <span className="text-flame">every day</span>
            </>
          }
        />
        <div className="snap-row -mx-5 flex gap-4 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-0">
          {BRANDS.map((b, i) => (
            <Reveal key={b.handle} delay={i * 0.06} className="shrink-0">
              <a
                href={b.href}
                target="_blank"
                rel="noreferrer"
                draggable={false}
                className="glass group block h-full w-[72vw] max-w-[300px] rounded-[26px] p-6 transition-transform duration-300 hover:-translate-y-1.5 lg:w-auto lg:max-w-none"
              >
                <span className="text-xs font-bold uppercase tracking-[0.24em] text-flame">
                  {b.handle}
                </span>
                <span className="font-display mt-3 block text-2xl uppercase leading-tight text-char">
                  {b.name}
                </span>
                <span className="mt-2 block text-sm leading-relaxed text-smoke">{b.line}</span>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-char transition group-hover:text-flame">
                  Visit →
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
    q: "How much does it cost?",
    a: "Fixed package pricing where possible, quoted clearly after a short chat. No vague ranges.",
  },
  {
    q: "How fast can we launch?",
    a: "Websites in days, not months. Design and video systems start with a sample you approve first.",
  },
  {
    q: "What do you need from me?",
    a: "Your offer, your audience, and your existing content. I handle the rest.",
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
    <section id="faq" className="relative overflow-hidden">
      <ParallaxBg src="/images/bg-faq.jpg" />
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
                  className={`glass overflow-hidden rounded-[24px] transition-shadow duration-500 ${
                    isOpen ? "shadow-[0_24px_50px_-30px_rgba(249,115,22,0.65)]" : ""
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
                          : "border-line bg-white/70 text-char"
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
                        <p className="px-6 pb-6 leading-relaxed text-smoke sm:px-8">{f.a}</p>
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
    <section id="contact" className="relative overflow-hidden bg-[#0b0a09] text-paper">
      <ParallaxBg
        src="/images/bg-contact.jpg"
        overlay="bg-gradient-to-b from-black/88 via-black/80 to-black/92"
      />
      <div className="relative mx-auto grid max-w-7xl items-start gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            dark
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
                href={wa("Hi Dev, I want to start a project.")}
                target="_blank"
                rel="noreferrer"
                className="glass-dark flex items-center gap-4 rounded-[24px] p-5 transition hover:border-flame/60"
              >
                <span className="arch-sm flex h-14 w-12 shrink-0 items-end justify-center bg-flame pb-2.5 text-white">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2Zm5.4 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.2.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.2Z" />
                  </svg>
                </span>
                <span>
                  <span className="block font-semibold text-paper">WhatsApp, fastest reply</span>
                  <span className="block text-sm text-paper/60">+234 903 281 1254</span>
                </span>
              </a>
              <a
                href="mailto:aimdev.xyz@gmail.com"
                className="glass-dark flex items-center gap-4 rounded-[24px] p-5 transition hover:border-flame/60"
              >
                <span className="arch-sm flex h-14 w-12 shrink-0 items-end justify-center bg-white/10 pb-2.5 text-flame">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path d="M4 6h16v12H4zM4 7l8 6 8-6" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span>
                  <span className="block font-semibold text-paper">Email</span>
                  <span className="block text-sm text-paper/60">aimdev.xyz@gmail.com</span>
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
                    className="glass-dark rounded-full px-4 py-2 text-sm font-medium text-paper/85 transition hover:text-flame"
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
            className="glass-dark rounded-[28px] px-6 pb-8 pt-8 sm:px-9"
          >
            <p className="font-display mb-7 text-center text-2xl uppercase text-paper">
              Start here
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-paper/55">
                  Your name
                </span>
                <input name="name" required placeholder="Jane Smith" className="field field-dark" />
              </label>
              <label className="block">
                <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-paper/55">
                  Email
                </span>
                <input name="email" type="email" required placeholder="jane@brand.com" className="field field-dark" />
              </label>
            </div>
            <label className="mt-4 block">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-paper/55">
                What do you need?
              </span>
              <select name="service" className="field field-dark" defaultValue="Website Development">
                <option>Website Development</option>
                <option>Graphic and Carousel Design</option>
                <option>Illustration and Book Design</option>
                <option>Social Media and Video Editing</option>
                <option>A combination</option>
              </select>
            </label>
            <label className="mt-4 block">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-paper/55">
                About the project
              </span>
              <textarea
                name="message"
                required
                rows={4}
                placeholder="I run a clinic and need a booking website that turns views into appointments..."
                className="field field-dark resize-none"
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
                  className="mt-4 rounded-2xl border border-flame/50 bg-flame/10 px-4 py-3 text-sm text-paper"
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
                  className="mt-4 rounded-2xl border border-flame/50 bg-flame/10 px-4 py-4 text-sm text-paper"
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
                      className="rounded-full border border-white/30 px-4 py-2 font-semibold text-paper"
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
                  className="mt-4 rounded-2xl border border-red-400/60 bg-red-500/10 px-4 py-3 text-sm text-paper"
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
