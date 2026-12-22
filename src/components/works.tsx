"use client";

import {
  useEffect,
  useRef,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { useReducedMotion } from "framer-motion";
import { SectionHeading, Reveal } from "./chrome";

/* Format-first showcase. Every slide, video, and screenshot shows in full,
   true aspect ratio, never cropped. Rows swipe and drag, no scrollbar. */

const WA = "https://wa.me/2349032811254";
const waMsg = (text: string) => `${WA}?text=${encodeURIComponent(text)}`;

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
  children,
}: {
  chip: string;
  title: string;
  line: string;
  children: ReactNode;
}) {
  const { ref, handlers } = useDragScroll();
  return (
    <div>
      <Reveal>
        <div className="mb-6 px-5 sm:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-flame">{chip}</p>
          <h3 className="mt-2.5 text-2xl font-semibold tracking-[-0.02em] text-zinc-50 sm:text-3xl">
            {title}
          </h3>
          <p className="mt-1.5 text-sm text-zinc-500 sm:text-[15px]">{line}</p>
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
    <figure className="card card-hover w-[70vw] max-w-[320px] shrink-0 rounded-2xl p-2 sm:w-[300px]">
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
        className="block aspect-[4/5] w-full select-none rounded-[10px] bg-zinc-900 object-contain"
      />
    </figure>
  );
}

function EndCard({
  title,
  line,
  cta,
  href,
  widthClass = "w-[62vw] max-w-[280px] sm:w-[260px]",
}: {
  title: string;
  line?: string;
  cta: string;
  href: string;
  widthClass?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      draggable={false}
      className={`card card-hover flex shrink-0 flex-col items-start justify-end rounded-2xl p-6 ${widthClass}`}
    >
      <span className="text-[22px] font-semibold leading-tight tracking-[-0.02em] text-zinc-50">
        {title}
      </span>
      {line && <span className="mt-2 text-sm leading-relaxed text-zinc-500">{line}</span>}
      <span className="mt-5 inline-flex items-center rounded-full bg-flame px-4 py-2 text-sm font-semibold text-white">
        {cta}
      </span>
    </a>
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
      className={`block w-full select-none rounded-[10px] bg-zinc-900 object-contain ${ratioClass}`}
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
      <AutoVideo
        src={src}
        poster={poster}
        label={title}
        ratioClass={square ? "aspect-square" : "aspect-[9/16]"}
      />
      <div className="px-2 pb-1.5 pt-3.5">
        <h4 className="text-[15px] font-semibold tracking-[-0.01em] text-zinc-50">{title}</h4>
        <p className="mt-1 text-sm leading-snug text-zinc-500">{line}</p>
      </div>
    </>
  );
  const cls = `card card-hover block shrink-0 rounded-2xl p-2 ${
    square ? "w-[76vw] max-w-[340px] sm:w-[320px]" : "w-[60vw] max-w-[260px] sm:w-[244px]"
  }`;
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
      className="card card-hover block w-[84vw] max-w-[520px] shrink-0 rounded-2xl p-2 sm:w-[500px]"
    >
      <span className="flex items-center gap-2.5 px-2 pb-2.5 pt-1.5">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2 w-2 rounded-full bg-zinc-700" />
          <span className="h-2 w-2 rounded-full bg-zinc-700" />
          <span className="h-2 w-2 rounded-full bg-flame/80" />
        </span>
        <span className="truncate rounded-md bg-white/[0.05] px-2.5 py-0.5 text-xs font-medium text-zinc-400">
          {domain}
        </span>
      </span>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        width={1280}
        height={800}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        decoding="async"
        draggable={false}
        className="block aspect-[16/10] w-full select-none rounded-[10px] bg-zinc-900 object-contain"
      />
      <span className="block px-2 pb-1.5 pt-3.5">
        <span className="block text-[15px] font-semibold tracking-[-0.01em] text-zinc-50">
          {title}
        </span>
        <span className="mt-1 block text-sm leading-snug text-zinc-500">{line}</span>
      </span>
    </a>
  );
}

const FAITH_SLIDES = [1, 2, 3, 4, 5, 6].map((n) => `/works/faith-forex-${n}.jpg`);
const JOSEPH_SLIDES = [1, 2, 3, 4, 5, 6].map((n) => `/works/joseph-${n}.jpg`);

export function Works() {
  return (
    <section id="work" className="relative">
      <div className="mx-auto max-w-[1200px] py-24 sm:py-32">
        <div className="px-5 sm:px-8">
          <SectionHeading
            eyebrow="Selected work"
            title={
              <>
                Work that <span className="text-flame">wins clients</span>
              </>
            }
            sub="Full frames, nothing cropped. Every format, exactly as it shipped."
          />
        </div>

        <div className="space-y-16 sm:space-y-20">
          <RowShell chip="Carousels" title="Faith Forex" line="Daily trading lessons on X. Built to be saved.">
            {FAITH_SLIDES.map((src, i) => (
              <SlideCard key={src} src={src} alt={`Faith Forex carousel design ${i + 1}`} eager={i < 2} />
            ))}
            <EndCard
              title="See it live on X"
              cta="Open post"
              href="https://x.com/Faithfundedx/status/2135112993059078387"
            />
          </RowShell>

          <RowShell
            chip="Carousels"
            title="Build Kingdom Millions"
            line="The Joseph launch carousel. One idea per slide."
          >
            {JOSEPH_SLIDES.map((src, i) => (
              <SlideCard
                key={src}
                src={src}
                alt={`Build Kingdom Millions Joseph carousel design ${i + 1}`}
                eager={i < 2}
              />
            ))}
            <EndCard
              title="See it on Instagram"
              cta="Open post"
              href="https://www.instagram.com/p/DhNS8y6gPxe/"
            />
          </RowShell>

          <RowShell chip="Designs" title="Graphic design" line="Flyers and visuals designed to be saved.">
            <figure className="card card-hover w-[70vw] max-w-[320px] shrink-0 rounded-2xl p-2 sm:w-[300px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/works/workflow-2027.jpg"
                alt="The 2027 Workflow LinkedIn flyer, full frame"
                loading="lazy"
                draggable={false}
                width={1080}
                height={1350}
                decoding="async"
                className="block aspect-[4/5] w-full select-none rounded-[10px] bg-zinc-900 object-contain"
              />
              <figcaption className="px-2 pb-1.5 pt-3.5">
                <span className="block text-[15px] font-semibold tracking-[-0.01em] text-zinc-50">
                  The 2027 Workflow Flyer
                </span>
                <span className="mt-1 block text-sm leading-snug text-zinc-500">
                  A LinkedIn flyer built for saves and shares.
                </span>
              </figcaption>
            </figure>
            <EndCard
              title="Your brand here next"
              line="Carousels, flyers, covers. Premium or nothing."
              cta="Start design"
              href={waMsg("Hi Dev, I need graphic or carousel design for my brand.")}
              widthClass="w-[70vw] max-w-[320px] sm:w-[300px]"
            />
          </RowShell>

          <RowShell chip="9:16 video" title="Reels and short-form" line="Hooks in 3 seconds. Retention to the last frame.">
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

          <RowShell chip="Square video" title="Square motion" line="Built for the feed. Impossible to ignore.">
            <ReelCard
              src="/works/red-edit.mp4"
              poster="/works/red-edit-poster.jpg"
              title="Red Kinetic Edit"
              line="Red on black type that demands the next second."
              square
            />
            <EndCard
              title="Your feed, louder"
              line="Square edits that stop thumbs mid-scroll."
              cta="Start square"
              href={waMsg("Hi Dev, I need square video editing for my feed.")}
              widthClass="w-[70vw] max-w-[320px] sm:w-[300px]"
            />
          </RowShell>

          <RowShell chip="16:9 video" title="Widescreen motion" line="Wide-format idents and motion for screens.">
            <div className="card card-hover w-[88vw] max-w-[720px] shrink-0 rounded-2xl p-2 sm:w-[680px]">
              <AutoVideo
                src="/works/aimcrea8-ident-16x9.mp4"
                poster="/works/aimcrea8-ident-16x9-poster.jpg"
                label="AIMCREA8 widescreen motion ident"
                ratioClass="aspect-video"
              />
              <div className="px-2 pb-1.5 pt-3.5">
                <h4 className="text-[15px] font-semibold tracking-[-0.01em] text-zinc-50">
                  AIMCREA8 Widescreen Ident
                </h4>
                <p className="mt-1 text-sm leading-snug text-zinc-500">
                  The studio ident in full 16:9. Designed entrances, seamless loop.
                </p>
              </div>
            </div>
            <EndCard
              title="Need motion like this?"
              cta="Start video"
              href={waMsg("Hi Dev, I need video editing or motion design.")}
              widthClass="w-[70vw] max-w-[320px] sm:w-[300px]"
            />
          </RowShell>

          <RowShell chip="Websites" title="Websites that book" line="Live sites. Tap any card to visit.">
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
              eager
            />
            <BrowserCard
              src="/works/site-sirtimsfoundation.jpg"
              alt="Sir Tim's Foundation website homepage"
              title="Sir Tim's Foundation"
              line="Empowering lives, inspiring hope."
              href="https://sirtimsfoundation.com"
              domain="sirtimsfoundation.com"
              eager
            />
            <BrowserCard
              src="/works/austin-fust.jpg"
              alt="Austin Fust booking website homepage"
              title="Austin Fust Booking Website"
              line="Profile views in. Booked showings out."
              href="https://austin-fust.vercel.app/"
              domain="austin-fust.vercel.app"
              eager
            />
          </RowShell>
        </div>
      </div>
    </section>
  );
}
