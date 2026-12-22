"use client";

import {
  useEffect,
  useRef,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { motion, useReducedMotion } from "framer-motion";
import { SectionHeading, Reveal, ParallaxBg } from "./chrome";

/* Format-first showcase. Every slide, video, and screenshot shows in full,
   true aspect ratio, never cropped. Rows scroll left to right. */

const WA = "https://wa.me/2349032811254";

function useDragScroll() {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef<{ down: boolean; startX: number; startScroll: number; moved: boolean }>({
    down: false,
    startX: 0,
    startScroll: 0,
    moved: false,
  });
  const handlers = {
    onPointerDown: (e: ReactPointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const el = ref.current;
      if (!el) return;
      drag.current = { down: true, startX: e.clientX, startScroll: el.scrollLeft, moved: false };
    },
    onPointerMove: (e: ReactPointerEvent) => {
      const el = ref.current;
      if (!el || !drag.current.down) return;
      const dx = e.clientX - drag.current.startX;
      if (Math.abs(dx) > 4) drag.current.moved = true;
      el.scrollLeft = drag.current.startScroll - dx;
    },
    onPointerUp: () => {
      drag.current.down = false;
    },
    onPointerLeave: () => {
      drag.current.down = false;
    },
    onClickCapture: (e: React.MouseEvent) => {
      if (drag.current.moved) {
        e.preventDefault();
        e.stopPropagation();
        drag.current.moved = false;
      }
    },
  };

  return { ref, handlers };
}

function RowShell({
  chip,
  title,
  line,
  tone = "plain",
  children,
}: {
  chip: string;
  title: string;
  line: string;
  tone?: "plain" | "cream" | "dark";
  children: ReactNode;
}) {
  const { ref, handlers } = useDragScroll();
  const dark = tone === "dark";
  const panel =
    tone === "dark"
      ? "bg-char py-10 sm:py-12"
      : tone === "cream"
        ? "bg-cream/70 py-10 sm:py-12"
        : "";
  return (
    <div className={`relative ${panel}`}>
      <Reveal>
        <div className="mb-5 px-5 sm:px-8">
          <span
            className={`inline-block rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.24em] ${
              dark ? "glass-dark text-flame" : "glass text-flame"
            }`}
          >
            {chip}
          </span>
          <h3
            className={`font-display mt-3 text-3xl uppercase leading-none sm:text-4xl ${
              dark ? "text-paper" : "text-char"
            }`}
          >
            {title}
          </h3>
          <p className={`mt-1.5 text-sm font-medium ${dark ? "text-paper/65" : "text-smoke"}`}>
            {line}
          </p>
        </div>
      </Reveal>
      <div
        ref={ref}
        {...handlers}
        className="snap-row no-scrollbar flex cursor-grab gap-4 overflow-x-auto px-5 pb-2 active:cursor-grabbing sm:gap-5 sm:px-8"
      >
        {children}
        <div aria-hidden className="w-1 shrink-0" />
      </div>
    </div>
  );
}

function SlideCard({ src, alt, eager = false }: { src: string; alt: string; eager?: boolean }) {
  return (
    <figure className="glass-soft w-[72vw] max-w-[340px] shrink-0 rounded-[24px] p-2.5 sm:w-[320px]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        width={1080}
        height={1350}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        decoding="async"
        draggable={false}
        className="block aspect-[4/5] w-full select-none rounded-[16px] bg-cream object-contain"
      />
    </figure>
  );
}

function AutoVideo({
  src,
  poster,
  label,
  ratioClass,
}: {
  src: string;
  poster: string;
  label: string;
  ratioClass: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const v = ref.current;
    if (!v || reduce) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) v.play().catch(() => {});
          else v.pause();
        }),
      { threshold: 0.35 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduce]);
  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      aria-label={label}
      muted
      loop
      playsInline
      preload="metadata"
      controls={reduce ?? false}
      className={`block w-full select-none rounded-[16px] bg-char object-contain ${ratioClass}`}
    />
  );
}

function ReelCard({
  src,
  poster,
  title,
  line,
  href,
  square = false,
}: {
  src: string;
  poster: string;
  title: string;
  line: string;
  href?: string;
  square?: boolean;
}) {
  const inner = (
    <>
      <AutoVideo src={src} poster={poster} label={title} ratioClass={square ? "aspect-square" : "aspect-[9/16]"} />
      <div className="px-2 pb-1 pt-3">
        <h4 className="font-display text-lg uppercase leading-tight text-char">{title}</h4>
        <p className="mt-1 text-sm leading-snug text-smoke">{line}</p>
      </div>
    </>
  );
  const cls = `glass-soft block shrink-0 rounded-[24px] p-2.5 ${square ? "w-[78vw] max-w-[360px] sm:w-[340px]" : "w-[62vw] max-w-[280px] sm:w-[260px]"}`;
  return href ? (
    <a href={href} target="_blank" rel="noreferrer" className={cls} draggable={false}>
      {inner}
    </a>
  ) : (
    <div className={cls}>{inner}</div>
  );
}

function BrowserCard({
  src,
  alt,
  title,
  line,
  href,
  domain,
  eager = false,
}: {
  src: string;
  alt: string;
  title: string;
  line: string;
  href: string;
  domain: string;
  eager?: boolean;
}) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      draggable={false}
      className="glass-soft block w-[86vw] max-w-[560px] shrink-0 rounded-[24px] p-2.5 sm:w-[540px]"
    >
      <span className="flex items-center gap-2 px-2 pb-2.5 pt-1.5">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-flame/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-char/25" />
          <span className="h-2.5 w-2.5 rounded-full bg-char/25" />
        </span>
        <span className="truncate rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-smoke">
          {domain}
        </span>
      </span>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        width={1440}
        height={900}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        decoding="async"
        draggable={false}
        className="block aspect-[16/10] w-full select-none rounded-[16px] bg-cream object-contain"
      />
      <span className="block px-2 pb-1 pt-3">
        <span className="font-display block text-lg uppercase leading-tight text-char">{title}</span>
        <span className="mt-1 block text-sm leading-snug text-smoke">{line}</span>
      </span>
    </a>
  );
}

const FAITH_SLIDES = [1, 2, 3, 4, 5, 6].map((n) => `/works/faith-forex-${n}.jpg`);
const JOSEPH_SLIDES = [1, 2, 3, 4, 5, 6].map((n) => `/works/joseph-${n}.jpg`);

export function Works() {
  return (
    <section id="work" className="relative overflow-hidden">
      <ParallaxBg
        src="/images/hero-illustration.jpg"
        overlay="bg-gradient-to-b from-paper/92 via-paper/82 to-paper/94"
      />
      <div className="relative mx-auto max-w-7xl py-20 sm:py-28">
        <div className="px-5 sm:px-8">
          <SectionHeading
            eyebrow="Selected Work"
            title={
              <>
                Work that <span className="text-flame">wins clients</span>
              </>
            }
            sub="Full frames, nothing cropped."
          />
        </div>

        <div className="space-y-16 sm:space-y-20">
          <RowShell
            chip="Carousels"
            title="Faith Forex"
            line="Daily trading lessons on X. Built to be saved."
          >
            {FAITH_SLIDES.map((src, i) => (
              <SlideCard key={src} src={src} alt={`Faith Forex carousel design ${i + 1}`} eager={i < 2} />
            ))}
            <a
              href="https://x.com/Faithfundedx/status/2135112993059078387"
              target="_blank"
              rel="noreferrer"
              draggable={false}
              className="glass flex w-[62vw] max-w-[280px] shrink-0 flex-col items-start justify-end rounded-[24px] p-6 sm:w-[260px]"
            >
              <span className="font-display text-3xl uppercase leading-tight text-char">
                See it live on X
              </span>
              <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-char px-5 py-2.5 text-sm font-bold text-paper">
                Open post →
              </span>
            </a>
          </RowShell>

          <RowShell
            chip="Carousels"
            title="Build Kingdom Millions"
            line="The Joseph launch carousel. One idea per slide."
          >
            {JOSEPH_SLIDES.map((src, i) => (
              <SlideCard key={src} src={src} alt={`Build Kingdom Millions Joseph carousel design ${i + 1}`} eager={i < 2} />
            ))}
            <a
              href="https://www.instagram.com/p/DhNS8y6gPxe/"
              target="_blank"
              rel="noreferrer"
              draggable={false}
              className="glass flex w-[62vw] max-w-[280px] shrink-0 flex-col items-start justify-end rounded-[24px] p-6 sm:w-[260px]"
            >
              <span className="font-display text-3xl uppercase leading-tight text-char">
                See it on Instagram
              </span>
              <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-char px-5 py-2.5 text-sm font-bold text-paper">
                Open post →
              </span>
            </a>
          </RowShell>

          <RowShell chip="Designs" title="Graphic Design" line="Flyers and visuals designed to be saved.">
            <figure className="glass-soft w-[72vw] max-w-[340px] shrink-0 rounded-[24px] p-2.5 sm:w-[320px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/works/workflow-2027.jpg"
                alt="The 2027 Workflow LinkedIn flyer, full frame"
                loading="lazy"
                draggable={false}
                width={1080}
                height={1350}
                decoding="async"
                className="block aspect-[4/5] w-full select-none rounded-[16px] bg-cream object-contain"
              />
              <figcaption className="px-2 pb-1 pt-3">
                <span className="font-display block text-lg uppercase leading-tight text-char">
                  The 2027 Workflow Flyer
                </span>
                <span className="mt-1 block text-sm leading-snug text-smoke">
                  A LinkedIn flyer built for saves and shares.
                </span>
              </figcaption>
            </figure>
            <a
              href={`${WA}/2349032811254?text=${encodeURIComponent("Hi Dev, I need graphic or carousel design for my brand.")}`}
              target="_blank"
              rel="noreferrer"
              draggable={false}
              className="glass flex w-[72vw] max-w-[340px] shrink-0 flex-col items-start justify-end rounded-[24px] p-6 sm:w-[320px]"
            >
              <span className="font-display text-3xl uppercase leading-tight text-char">
                Your brand here next
              </span>
              <span className="mt-2 text-sm font-medium text-smoke">
                Carousels, flyers, covers. Premium or nothing.
              </span>
              <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-flame px-5 py-2.5 text-sm font-bold text-white">
                Start design →
              </span>
            </a>
          </RowShell>

          <RowShell chip="9:16 Video" title="Reels and Short-Form" line="Hooks in 3 seconds. Retention to the last frame." tone="cream">
            <ReelCard
              src="/works/gods-generals.mp4"
              poster="/works/gods-generals-poster.jpg"
              title="God's Generals"
              line="Documentary countdowns that stop the scroll."
              href="https://www.instagram.com/michaelgrowx/"
            />
            <ReelCard
              src="/works/aimcrea8-ident.mp4"
              poster="/works/aimcrea8-ident-poster.jpg"
              title="AIMCREA8 Ident"
              line="A looping ident that makes the studio recognisable."
              href="https://www.instagram.com/aimcrea8/"
            />
            <ReelCard
              src="/works/kinetic-cutout.mp4"
              poster="/works/kinetic-cutout-poster.jpg"
              title="Kinetic Cutout Edit"
              line="Fast cutouts. Eyes locked to the end."
            />
          </RowShell>

                    <RowShell chip="Square Video" title="Square Motion" line="Built for the feed. Impossible to ignore." tone="dark">
            <ReelCard
              src="/works/red-edit.mp4"
              poster="/works/red-edit-poster.jpg"
              title="Red Kinetic Edit"
              line="Red on black type that demands the next second."
              square
            />
            <a
              href={`${WA}/2349032811254?text=${encodeURIComponent("Hi Dev, I need square video editing for my feed.")}`}
              target="_blank"
              rel="noreferrer"
              draggable={false}
              className="glass-dark flex w-[72vw] max-w-[340px] shrink-0 flex-col items-start justify-end rounded-[24px] p-6 sm:w-[320px]"
            >
              <span className="font-display text-3xl uppercase leading-tight text-paper">
                Your feed, louder
              </span>
              <span className="mt-2 text-sm font-medium text-paper/65">
                Square edits that stop thumbs mid-scroll.
              </span>
              <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-flame px-5 py-2.5 text-sm font-bold text-white">
                Start square →
              </span>
            </a>
          </RowShell>

          <RowShell chip="16:9 Video" title="Widescreen Motion" line="Wide-format idents and motion for screens.">
            <div className="glass-soft w-[92vw] max-w-[760px] shrink-0 rounded-[24px] p-2.5 sm:w-[720px]">
              <AutoVideo
                src="/works/aimcrea8-ident-16x9.mp4"
                poster="/works/aimcrea8-ident-16x9-poster.jpg"
                label="AIMCREA8 widescreen motion ident"
                ratioClass="aspect-video"
              />
              <div className="px-2 pb-1 pt-3">
                <h4 className="font-display text-lg uppercase leading-tight text-char">
                  AIMCREA8 Widescreen Ident
                </h4>
                <p className="mt-1 text-sm leading-snug text-smoke">
                  The studio ident in full 16:9. Designed entrances, seamless loop.
                </p>
              </div>
            </div>
            <a
              href={`${WA}/2349032811254?text=${encodeURIComponent("Hi Dev, I need video editing or motion design.")}`}
              target="_blank"
              rel="noreferrer"
              draggable={false}
              className="glass flex w-[72vw] max-w-[340px] shrink-0 flex-col items-start justify-end rounded-[24px] p-6 sm:w-[320px]"
            >
              <span className="font-display text-3xl uppercase leading-tight text-char">
                Need motion like this?
              </span>
              <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-flame px-5 py-2.5 text-sm font-bold text-white">
                Start video →
              </span>
            </a>
          </RowShell>

          <RowShell chip="Websites" title="Websites That Book" line="Live sites. Tap any card to visit.">
            <BrowserCard
              src="/works/site-christone.jpg"
              alt="Christone website homepage"
              title="Christone"
              line="AI JAMB prep that turns visits into signups."
              href="https://christone.xyz"
              domain="christone.xyz"
              eager
            />
            <BrowserCard
              src="/works/site-exambra.jpg"
              alt="Exambra website homepage"
              title="Exambra"
              line="Pass JAMB with an AI that understands you."
              href="https://exambra.xyz"
              domain="exambra.xyz"
              eager
            />
            <BrowserCard
              src="/works/site-wecarercdhub.jpg"
              alt="We Care RCD Hub website homepage"
              title="We Care RCD Hub"
              line="Expert support. Stronger applications."
              href="https://wecarercdhub.com"
              domain="wecarercdhub.com"
              eager
            />
            <BrowserCard
              src="/works/site-sirtimosamedia.jpg"
              alt="Sir Timo's A Media website homepage"
              title="Sir Timo's A Media"
              line="A live news media home, built for readers."
              href="https://sirtimosamedia.com"
              domain="sirtimosamedia.com"
            />
            <BrowserCard
              src="/works/site-sirtimsfoundation.jpg"
              alt="Sir Tim's Foundation website homepage"
              title="Sir Tim's Foundation"
              line="Empowering lives, inspiring hope."
              href="https://sirtimsfoundation.com"
              domain="sirtimsfoundation.com"
            />
            <BrowserCard
              src="/works/austin-fust.jpg"
              alt="Austin Fust booking website homepage"
              title="Austin Fust Booking Website"
              line="Profile views in. Booked showings out."
              href="https://austin-fust.vercel.app/"
              domain="austin-fust.vercel.app"
            />
            <BrowserCard
              src="/images/bg-hero.jpg"
              alt="This portfolio, illustrated hero artwork"
              title="This Portfolio"
              line="Animated, fast, and built to convert. You are here."
              href="#top"
              domain="dev-portfolio"
            />
          </RowShell>
        </div>
      </div>
    </section>
  );
}
