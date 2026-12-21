"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading, Reveal, Magnetic } from "./chrome";

const SERVICES = [
  {
    n: "01",
    title: "Website Development",
    result: "More bookings. More showings.",
    body: "Booking websites for clinics, realtors, and service brands with no site or a site that does not convert. Fast, premium, and built around one clear action.",
    deliverables: ["Booking homepage and landing pages", "WhatsApp and calendar booking flow", "Mobile first, fast loading build", "Copy that sells the outcome"],
    icon: (
      <path d="M4 5h16v11H4zM4 9h16M8 20h8M12 16v4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    n: "02",
    title: "Graphic and Carousel Design",
    result: "Content people save and share.",
    body: "Social carousels, flyers, and brand graphics with a consistent premium system. One idea per slide, strong hooks, and a call to action that gets replies.",
    deliverables: ["Instagram and X carousel series", "Flyers and LinkedIn graphics", "Brand templates you can reuse", "Launch and campaign visuals"],
    icon: (
      <path d="M5 4h11v16H5zM16 8h3v12h-3M8 9h5M8 13h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    n: "03",
    title: "Illustration and Book Design",
    result: "Books and content with a face people remember.",
    body: "Illustrated covers, book layouts, and illustrated content series. A distinct visual world for your book or brand, drawn to stand out in any feed or shelf.",
    deliverables: ["Book cover illustration and design", "Interior layout and typesetting", "Illustrated content series", "Character and scene illustration"],
    icon: (
      <path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11M9 8l2 2-2 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    n: "04",
    title: "Social Media and Video Editing",
    result: "Short-form video that holds attention.",
    body: "Content systems and editing for brands that post to grow. Hooks in the first three seconds, premium captions, dense motion, and a posting rhythm that compounds.",
    deliverables: ["Short-form video editing and motion", "Documentary and countdown formats", "Content calendar and posting system", "Captions, hooks, and retention edits"],
    icon: (
      <path d="M4 6h16v12H4zM4 6l4 4M9 6l4 4M14 6l4 4M10 14.5l5-2.5-5-2.5z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
];

export function Services() {
  return (
    <section id="services" className="grain relative overflow-hidden bg-coal">
      <div className="absolute inset-0 -z-0 opacity-[0.14]">
        <Image
          src="/images/services-illustration.jpg"
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-coal via-transparent to-coal" />
      </div>
      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          eyebrow="Services"
          title={
            <>
              Four ways I help you <span className="text-flame">win clients</span>
            </>
          }
          sub="Pick one or combine them. Every service is sold on the result first: bookings, showings, saves, shares, and sales."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {SERVICES.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.08}>
              <article className="group relative h-full overflow-hidden rounded-3xl border border-line bg-panel/90 p-7 backdrop-blur transition-colors duration-500 hover:border-flame/60 sm:p-9">
                <div
                  aria-hidden
                  className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-flame/10 blur-2xl transition-all duration-700 group-hover:bg-flame/25"
                />
                <div className="relative">
                  <div className="flex items-start justify-between">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-flame/40 bg-flame/10 text-flame transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
                        {s.icon}
                      </svg>
                    </span>
                    <span className="font-display text-5xl text-white/[0.07] transition-colors duration-500 group-hover:text-flame/25">
                      {s.n}
                    </span>
                  </div>
                  <h3 className="font-display mt-6 text-3xl uppercase leading-tight text-bone">
                    {s.title}
                  </h3>
                  <p className="mt-2 font-semibold text-flame">{s.result}</p>
                  <p className="mt-3 leading-relaxed text-fog">{s.body}</p>
                  <ul className="mt-6 space-y-2.5">
                    {s.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2.5 text-sm text-bone/85">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="mt-0.5 shrink-0 text-flame" aria-hidden>
                          <path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        {d}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contact"
                    className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-bone transition hover:text-flame"
                  >
                    Start with this
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden>
                      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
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

const PROCESS = [
  {
    n: "01",
    title: "Tell me the goal",
    body: "Message me on WhatsApp with what you sell and who it is for. I reply within a day with honest next steps, no pressure.",
  },
  {
    n: "02",
    title: "See the direction",
    body: "You get a clear concept first: a homepage mockup, a carousel direction, or an edit sample from your own material. You approve before we build.",
  },
  {
    n: "03",
    title: "Build and refine",
    body: "I build the full piece and refine with your feedback. Premium standard, fast turnaround, and updates you can actually see.",
  },
  {
    n: "04",
    title: "Launch and grow",
    body: "Your site goes live or your content starts posting. Then we measure replies, bookings, and saves, and double down on what works.",
  },
];

export function Process() {
  return (
    <section id="process" className="bg-ink">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          eyebrow="Process"
          title={
            <>
              Simple steps. <span className="text-flame">Serious output.</span>
            </>
          }
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.1}>
              <article className="group relative h-full rounded-3xl border border-line bg-panel p-7 transition-colors duration-500 hover:border-flame/60">
                <span className="font-display text-outline-flame text-6xl leading-none">
                  {p.n}
                </span>
                <h3 className="font-display mt-5 text-2xl uppercase text-bone">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-fog">{p.body}</p>
                {i < PROCESS.length - 1 && (
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden
                    className="absolute -right-3 top-10 z-10 hidden text-flame lg:block"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const SKILLS = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "GSAP Animation",
  "Canva Design Systems",
  "Motion Design",
  "Video Editing",
  "Carousel Strategy",
  "Social Content Systems",
  "Illustration",
  "Book Layout",
];

export function About() {
  return (
    <section id="about" className="grain relative overflow-hidden bg-coal">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2 lg:gap-16">
        <div className="relative">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] border border-line">
              <Image
                src="/images/about-illustration.jpg"
                alt="Illustration of Lagos at dusk with a designer at work"
                width={1000}
                height={750}
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
              <p className="absolute bottom-5 left-5 right-5 text-sm font-medium text-bone">
                Lagos built. Working with brands in the US, UK, and everywhere
                attention turns into income.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="mt-6 flex items-center gap-5 rounded-3xl border border-line bg-panel p-5">
              <Image
                src="/images/dev-portrait.jpg"
                alt="Portrait of Michael Akinbodewa"
                width={160}
                height={160}
                className="h-20 w-20 rounded-2xl object-cover"
              />
              <div>
                <p className="font-display text-xl uppercase text-bone">
                  Michael Akinbodewa
                </p>
                <p className="mt-1 text-sm text-fog">
                  Software Engineering, Federal University of Technology Akure,
                  2026. CGPA 4.31/5.00.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
        <div>
          <SectionHeading
            eyebrow="About Dev"
            title={
              <>
                Engineer by training. <span className="text-flame">Creator by obsession.</span>
              </>
            }
          />
          <Reveal>
            <div className="-mt-6 space-y-5 leading-relaxed text-fog">
              <p>
                I studied Software Engineering at FUTA and graduated in 2026,
                but my real education came from building brands in public. I
                run four of them daily: AIMCREA8 for booking websites,
                God&apos;s Generals on @michaelgrowx, Build Kingdom Millions,
                and Faith Forex on X.
              </p>
              <p>
                That means everything I sell, I use myself first. The carousel
                systems, the video hooks, the booking pages. If it does not
                earn attention for my own brands, it does not go to a client.
              </p>
              <p>
                My standard is simple: premium or nothing. Fast pages, bold
                type, motion with intent, and copy that leads with the result.
                More bookings. More showings. More sales.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-8 flex flex-wrap gap-2">
              {SKILLS.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-line bg-panel px-4 py-2 text-xs font-medium uppercase tracking-wider text-bone/85 transition hover:border-flame hover:text-flame"
                >
                  {s}
                </span>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-9 flex flex-wrap gap-4">
              <Magnetic>
                <a
                  href="https://www.linkedin.com/in/michael-akinbodewa-8a3908457/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex rounded-full border border-bone/25 px-6 py-3 text-sm font-semibold text-bone transition hover:border-flame hover:text-flame"
                >
                  Connect on LinkedIn
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href="#contact"
                  className="inline-flex rounded-full bg-flame px-6 py-3 text-sm font-semibold text-ink transition hover:bg-ember"
                >
                  Work with me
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
    what: "Booking websites for clinics and realtors. Turn Instagram DMs into bookings and showings.",
    href: "https://www.instagram.com/aimcrea8/",
  },
  {
    handle: "@michaelgrowx",
    name: "God's Generals",
    what: "Short-form documentary series. Top 10 countdowns with orbit intros and cinematic scenes.",
    href: "https://www.instagram.com/michaelgrowx/",
  },
  {
    handle: "@buildkingdommillions",
    name: "Build Kingdom Millions",
    what: "Kingdom business brand. Illustrated carousels on building wealth with biblical principles.",
    href: "https://www.instagram.com/buildkingdommillions/",
  },
  {
    handle: "@Faithfundedx",
    name: "Faith Forex",
    what: "Trading education on X. Illustrated Smart Money Concepts lessons for Gold and GBP pairs.",
    href: "https://x.com/Faithfundedx",
  },
];

export function Brands() {
  return (
    <section className="bg-ink">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          eyebrow="Brands I Run"
          title={
            <>
              I grow my own brands <span className="text-flame">every day</span>
            </>
          }
          sub="Four live brands, four content systems. The same playbook I bring to client work, proven in public."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {BRANDS.map((b, i) => (
            <Reveal key={b.handle} delay={i * 0.08}>
              <a
                href={b.href}
                target="_blank"
                rel="noreferrer"
                className="group flex h-full flex-col rounded-3xl border border-line bg-panel p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-flame/60"
              >
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-flame">
                  {b.handle}
                </span>
                <span className="font-display mt-3 text-2xl uppercase leading-tight text-bone">
                  {b.name}
                </span>
                <span className="mt-3 flex-1 text-sm leading-relaxed text-fog">
                  {b.what}
                </span>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-bone transition group-hover:text-flame">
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
    a: "It depends on scope, and I quote per project after a short chat about your goal. Booking websites, carousel systems, and video packages are priced as fixed packages where possible, so you know the number before we start. Message me on WhatsApp and I will give you a clear quote, not a vague range.",
  },
  {
    q: "How fast can you deliver?",
    a: "A booking homepage concept can be ready in days. Carousel series and video edits turn around fast because the systems are already built. Exact timelines are agreed before we start, and I send visible progress as I build.",
  },
  {
    q: "Do you offer revisions?",
    a: "Yes. You approve the direction first (mockup, carousel style, or edit sample), then we refine the full build with your feedback. The goal is a final piece you are proud to post or launch.",
  },
  {
    q: "How do we start?",
    a: "Send a WhatsApp message with what you sell and who it is for. I reply within a day with next steps. If it is a fit, you see a concept first, then we build.",
  },
  {
    q: "Do you work with clients outside Nigeria?",
    a: "Yes. I am based in Lagos and work remotely with brands in the US, UK, and beyond. My own brands serve international audiences, and all delivery happens online.",
  },
  {
    q: "Can you handle design, video, and the website together?",
    a: "That is the advantage of working with me. One person who can build the site, design the carousels, and edit the videos, so your brand looks like one premium system everywhere.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-coal">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          eyebrow="FAQ"
          title={
            <>
              Questions, <span className="text-flame">answered straight</span>
            </>
          }
        />
        <div className="space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.05}>
                <div
                  className={`overflow-hidden rounded-3xl border transition-colors duration-500 ${
                    isOpen ? "border-flame/60 bg-panel" : "border-line bg-panel/60"
                  }`}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left sm:px-8"
                  >
                    <span className="font-display text-lg uppercase tracking-wide text-bone sm:text-xl">
                      {f.q}
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${
                        isOpen
                          ? "rotate-45 border-flame bg-flame text-ink"
                          : "border-line text-bone"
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
                        <p className="px-6 pb-6 leading-relaxed text-fog sm:px-8">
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
    <section id="contact" className="grain relative overflow-hidden bg-ink">
      <div className="absolute inset-0 opacity-[0.12]">
        <Image
          src="/images/hero-illustration.jpg"
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/60 to-ink" />
      </div>
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Start a Project"
            title={
              <>
                Tell me what you are <span className="text-flame">building</span>
              </>
            }
            sub="One message is enough to start. Tell me what you sell, who it is for, and what result you want. I reply within a day."
          />
          <Reveal>
            <div className="space-y-4">
              <a
                href="https://wa.me/2349032811254?text=Hi%20Dev%2C%20I%20want%20to%20start%20a%20project."
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-3xl border border-line bg-panel/90 p-5 transition hover:border-flame/60"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-flame text-ink">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2Zm5.4 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.2.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.2Z" />
                  </svg>
                </span>
                <span>
                  <span className="block font-semibold text-bone">WhatsApp, fastest reply</span>
                  <span className="block text-sm text-fog">+234 903 281 1254</span>
                </span>
              </a>
              <a
                href="mailto:aimdev.xyz@gmail.com"
                className="flex items-center gap-4 rounded-3xl border border-line bg-panel/90 p-5 transition hover:border-flame/60"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-flame/40 bg-flame/10 text-flame">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path d="M4 6h16v12H4zM4 7l8 6 8-6" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span>
                  <span className="block font-semibold text-bone">Email</span>
                  <span className="block text-sm text-fog">aimdev.xyz@gmail.com</span>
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
                    className="rounded-full border border-line bg-panel/90 px-4 py-2 text-sm text-bone/85 transition hover:border-flame hover:text-flame"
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
            className="rounded-[2rem] border border-line bg-panel/95 p-6 backdrop-blur sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-fog">
                  Your name
                </span>
                <input name="name" required placeholder="Jane Smith" className="field" />
              </label>
              <label className="block">
                <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-fog">
                  Email
                </span>
                <input name="email" type="email" required placeholder="jane@brand.com" className="field" />
              </label>
            </div>
            <label className="mt-4 block">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-fog">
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
              <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-fog">
                About the project
              </span>
              <textarea
                name="message"
                required
                rows={5}
                placeholder="I run a clinic in Houston and need a booking website that turns Instagram views into appointments..."
                className="field resize-none"
              />
            </label>
            <button
              type="submit"
              disabled={state.status === "sending"}
              className="mt-6 w-full rounded-full bg-flame py-4 font-semibold text-ink transition hover:bg-ember disabled:opacity-60"
            >
              {state.status === "sending" ? "Sending..." : "Send project enquiry"}
            </button>
            <AnimatePresence>
              {state.status === "stored" && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 rounded-2xl border border-flame/50 bg-flame/10 px-4 py-3 text-sm text-bone"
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
                  className="mt-4 rounded-2xl border border-flame/50 bg-flame/10 px-4 py-4 text-sm text-bone"
                  role="status"
                >
                  <p>{state.message}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a
                      href={state.whatsapp}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full bg-flame px-4 py-2 font-semibold text-ink"
                    >
                      Send on WhatsApp
                    </a>
                    <a
                      href={state.mailto}
                      className="rounded-full border border-bone/30 px-4 py-2 font-semibold text-bone"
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
                  className="mt-4 rounded-2xl border border-red-400/50 bg-red-400/10 px-4 py-3 text-sm text-bone"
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
