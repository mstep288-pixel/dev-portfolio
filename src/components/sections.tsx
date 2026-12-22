"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading, Reveal, EASE } from "./chrome";

const wa = (text: string) =>
  `https://wa.me/2349032811254?text=${encodeURIComponent(text)}`;

const SERVICES = [
  {
    n: "01",
    name: "Website Development",
    line: "More bookings. More showings.",
    chips: ["Booking pages", "WhatsApp flow", "Fast mobile build", "Copy that sells"],
    img: "/works/site-christone.jpg",
    alt: "Christone website homepage, built by Dev",
    ratio: "aspect-[16/10]",
    msg: "Hi Dev, I need a website that brings bookings.",
  },
  {
    n: "02",
    name: "Graphic and Carousel Design",
    line: "Content people save and share.",
    chips: ["Carousel series", "Flyers", "Brand templates", "Launch visuals"],
    img: "/works/faith-forex-1.jpg",
    alt: "Faith Forex carousel cover design",
    ratio: "aspect-[4/5]",
    msg: "Hi Dev, I need graphic or carousel design.",
  },
  {
    n: "03",
    name: "Illustration and Book Design",
    line: "A face people remember.",
    chips: ["Book covers", "Interior layout", "Illustrated series", "Characters and scenes"],
    img: "/works/joseph-1.jpg",
    alt: "Illustrated Joseph carousel cover for Build Kingdom Millions",
    ratio: "aspect-[4/5]",
    msg: "Hi Dev, I need illustration or book design.",
  },
  {
    n: "04",
    name: "Social Media and Video Editing",
    line: "Video that holds attention.",
    chips: ["Short-form editing", "Motion design", "Content system", "Hooks and captions"],
    img: "/works/gods-generals-poster.jpg",
    alt: "God's Generals documentary episode frame",
    ratio: "aspect-[9/16]",
    msg: "Hi Dev, I need social media and video editing.",
  },
];

export function Services() {
  return (
    <section id="services" className="relative">
      <div className="mx-auto max-w-[1200px] px-5 py-24 sm:px-8 sm:py-32">
        <SectionHeading
          eyebrow="Services"
          title={
            <>
              Four ways to <span className="text-flame">win clients</span>
            </>
          }
          sub="One premium system across your site, your feed, and your video."
        />
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
          {SERVICES.map((s, i) => (
            <Reveal key={s.n} delay={(i % 2) * 0.08} className="min-w-0">
              <article className="card card-hover group flex h-full flex-col overflow-hidden rounded-2xl">
                <div className="flex items-start justify-between gap-4 px-6 pt-6 sm:px-7 sm:pt-7">
                  <div>
                    <h3 className="text-xl font-semibold tracking-[-0.02em] text-zinc-50">
                      {s.name}
                    </h3>
                    <p className="mt-1.5 text-[15px] font-medium text-flame">{s.line}</p>
                  </div>
                  <span className="text-sm font-medium tabular-nums text-zinc-600">{s.n}</span>
                </div>
                <div className="flex flex-wrap gap-1.5 px-6 pt-4 sm:px-7">
                  {s.chips.map((c) => (
                    <span
                      key={c}
                      className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-zinc-400"
                    >
                      {c}
                    </span>
                  ))}
                </div>
                <div className="relative mx-6 mb-6 mt-6 flex h-52 items-center justify-center overflow-hidden rounded-xl border border-white/[0.06] bg-zinc-900/60 sm:mx-7 sm:mb-7">
                  <div
                    aria-hidden
                    className="absolute h-32 w-64 rounded-full bg-flame/10 blur-[60px]"
                  />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={s.img}
                    alt={s.alt}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className={`relative max-h-full w-auto max-w-full select-none object-contain transition-transform duration-700 group-hover:scale-[1.03] ${s.ratio}`}
                  />
                </div>
                <a
                  href={wa(s.msg)}
                  target="_blank"
                  rel="noreferrer"
                  className="mx-6 mb-6 mt-auto inline-flex w-fit items-center rounded-full border border-white/12 px-4 py-2 text-sm font-semibold text-zinc-100 transition hover:border-flame/60 hover:text-flame sm:mx-7 sm:mb-7"
                >
                  Start with this
                </a>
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
    <section id="process" className="relative border-y border-white/[0.08] bg-white/[0.015]">
      <div className="mx-auto max-w-[1200px] px-5 py-24 sm:px-8 sm:py-32">
        <SectionHeading
          eyebrow="Process"
          title={
            <>
              Simple. Fast. <span className="text-flame">Premium.</span>
            </>
          }
        />
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.08}>
              <div className="border-t border-white/10 pt-6">
                <span className="text-sm font-semibold tabular-nums text-flame">{s.n}</span>
                <h3 className="mt-3 text-lg font-semibold tracking-[-0.01em] text-zinc-50">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-500">{s.line}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const FACTS = ["4 brands daily", "100+ pieces shipped", "Reply within a day", "Lagos based, worldwide"];

export function About() {
  return (
    <section id="about" className="relative">
      <div className="mx-auto max-w-[1200px] px-5 py-24 sm:px-8 sm:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <Reveal className="min-w-0">
            <figure className="card mx-auto max-w-[380px] overflow-hidden rounded-2xl p-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/dev-portrait.jpg"
                alt="Portrait of Michael Akinbodewa"
                width={600}
                height={600}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="block aspect-square w-full select-none rounded-[10px] bg-zinc-900 object-contain"
              />
              <figcaption className="flex items-center justify-between px-2.5 pb-1.5 pt-3.5">
                <span className="text-[15px] font-semibold text-zinc-50">Michael Akinbodewa</span>
                <span className="text-sm text-zinc-500">Lagos, Nigeria</span>
              </figcaption>
            </figure>
          </Reveal>
          <div className="min-w-0">
            <SectionHeading
              eyebrow="About Dev"
              title={
                <>
                  Engineer. Creator. <span className="text-flame">Builder.</span>
                </>
              }
            />
            <Reveal>
              <div className="-mt-4">
                <p className="text-lg font-medium leading-relaxed text-zinc-200">
                  I build brands in public and run four of them daily.
                </p>
                <p className="mt-4 leading-relaxed text-zinc-400">
                  Everything I sell, I use first. If it does not earn attention for my brands, it
                  never reaches a client.
                </p>
                <p className="mt-6 text-xl font-semibold tracking-[-0.02em] text-zinc-50">
                  Premium or nothing.{" "}
                  <span className="text-flame">More bookings. More sales.</span>
                </p>
                <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-white/[0.08] pt-6 sm:flex sm:flex-wrap sm:gap-x-8">
                  {FACTS.map((f) => (
                    <span key={f} className="text-sm font-medium text-zinc-400">
                      {f}
                    </span>
                  ))}
                </div>
                <a
                  href={wa("Hi Dev, I want to start a project.")}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-9 inline-flex items-center rounded-full bg-flame px-6 py-3 text-[15px] font-semibold text-white transition hover:bg-ember"
                >
                  Work with me
                </a>
              </div>
            </Reveal>
          </div>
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
    <section className="relative border-y border-white/[0.08] bg-white/[0.015]">
      <div className="mx-auto max-w-[1200px] px-5 py-24 sm:px-8 sm:py-32">
        <SectionHeading
          eyebrow="Brands I run"
          title={
            <>
              Proven in public, <span className="text-flame">every day</span>
            </>
          }
        />
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {BRANDS.map((b, i) => (
            <Reveal key={b.handle} delay={i * 0.06} className="min-w-0">
              <a
                href={b.href}
                target="_blank"
                rel="noreferrer"
                draggable={false}
                className="card card-hover group block h-full rounded-2xl p-6"
              >
                <span className="block truncate text-xs font-semibold uppercase tracking-[0.14em] text-flame">
                  {b.handle}
                </span>
                <span className="mt-3 block text-lg font-semibold leading-snug tracking-[-0.01em] text-zinc-50">
                  {b.name}
                </span>
                <span className="mt-2 block text-sm leading-relaxed text-zinc-500">{b.line}</span>
                <span className="mt-5 block text-sm font-semibold text-zinc-300 transition group-hover:text-flame">
                  Visit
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
    <section id="faq" className="relative">
      <div className="mx-auto max-w-[820px] px-5 py-24 sm:px-8 sm:py-32">
        <SectionHeading
          eyebrow="FAQ"
          title={
            <>
              Answered <span className="text-flame">straight</span>
            </>
          }
        />
        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left sm:py-6"
                >
                  <span className="text-base font-semibold tracking-[-0.01em] text-zinc-50 sm:text-lg">
                    {f.q}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${
                      isOpen
                        ? "rotate-45 border-flame/60 text-flame"
                        : "border-white/12 text-zinc-400"
                    }`}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                    </svg>
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-6 leading-relaxed text-zinc-400">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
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

const CONTACT_LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/michael-akinbodewa-8a3908457/" },
  { label: "Instagram @aimcrea8", href: "https://www.instagram.com/aimcrea8/" },
  { label: "Instagram @michaelgrowx", href: "https://www.instagram.com/michaelgrowx/" },
  { label: "X @Faithfundedx", href: "https://x.com/Faithfundedx" },
];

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
    <section id="contact" className="relative overflow-hidden border-t border-white/[0.08]">
      <div
        aria-hidden
        className="absolute left-1/2 top-[-260px] h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-flame/[0.09] blur-[140px]"
      />
      <div className="relative mx-auto grid max-w-[1200px] items-start gap-12 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-2 lg:gap-16">
        <div className="min-w-0">
          <SectionHeading
            eyebrow="Start a project"
            title={
              <>
                Tell me what you are <span className="text-flame">building</span>
              </>
            }
            sub="One message starts it. I reply within a day."
          />
          <Reveal>
            <div className="-mt-2 space-y-3">
              <a
                href={wa("Hi Dev, I want to start a project.")}
                target="_blank"
                rel="noreferrer"
                className="card card-hover flex items-center gap-4 rounded-2xl p-5"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#25D366]/15 text-[#25D366]">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2Zm5.4 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.2.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.2Z" />
                  </svg>
                </span>
                <span>
                  <span className="block font-semibold text-zinc-50">WhatsApp, fastest reply</span>
                  <span className="block text-sm text-zinc-500">+234 903 281 1254</span>
                </span>
              </a>
              <a
                href="mailto:aimdev.xyz@gmail.com"
                className="card card-hover flex items-center gap-4 rounded-2xl p-5"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-flame/12 text-flame">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path d="M4 6h16v12H4zM4 7l8 6 8-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span>
                  <span className="block font-semibold text-zinc-50">Email</span>
                  <span className="block text-sm text-zinc-500">aimdev.xyz@gmail.com</span>
                </span>
              </a>
              <div className="flex flex-wrap gap-2 pt-2">
                {CONTACT_LINKS.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-[13px] font-medium text-zinc-400 transition hover:border-white/25 hover:text-zinc-50"
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="min-w-0">
          <form onSubmit={onSubmit} className="card rounded-2xl p-6 sm:p-8">
            <p className="text-lg font-semibold tracking-[-0.01em] text-zinc-50">Start here</p>
            <p className="mt-1 text-sm text-zinc-500">Tell me the goal. I reply within a day.</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-[13px] font-medium text-zinc-400">Your name</span>
                <input name="name" required placeholder="Jane Smith" className="field" />
              </label>
              <label className="block">
                <span className="mb-2 block text-[13px] font-medium text-zinc-400">Email</span>
                <input name="email" type="email" required placeholder="jane@brand.com" className="field" />
              </label>
            </div>
            <label className="mt-4 block">
              <span className="mb-2 block text-[13px] font-medium text-zinc-400">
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
              <span className="mb-2 block text-[13px] font-medium text-zinc-400">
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
              className="mt-6 w-full rounded-full bg-flame py-3.5 text-[15px] font-semibold text-white transition hover:bg-ember disabled:opacity-60"
            >
              {state.status === "sending" ? "Sending..." : "Send project enquiry"}
            </button>
            <AnimatePresence>
              {state.status === "stored" && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 rounded-xl border border-flame/40 bg-flame/10 px-4 py-3 text-sm text-zinc-100"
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
                  className="mt-4 rounded-xl border border-flame/40 bg-flame/10 px-4 py-4 text-sm text-zinc-100"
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
                      className="rounded-full border border-white/25 px-4 py-2 font-semibold text-zinc-50"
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
                  className="mt-4 rounded-xl border border-red-400/50 bg-red-500/10 px-4 py-3 text-sm text-zinc-100"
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
