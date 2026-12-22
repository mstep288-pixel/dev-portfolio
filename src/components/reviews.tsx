"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ParallaxBg, Reveal } from "./chrome";
import { REVIEWS, type Review } from "@/data/reviews";

function Stars() {
  return (
    <span className="flex gap-1" role="img" aria-label="Rated 5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="20" height="20" viewBox="0 0 24 24" fill="#f97316" aria-hidden>
          <path d="M12 2.6l2.9 5.9 6.5.95-4.7 4.58 1.1 6.47L12 17.45l-5.8 3.05 1.1-6.47L2.6 9.45l6.5-.95L12 2.6z" />
        </svg>
      ))}
    </span>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="glass-dark flex h-full flex-col justify-between rounded-[28px] p-7">
      <div>
        <Stars />
        <p className="mt-4 text-lg font-semibold leading-snug text-paper">
          &ldquo;{review.quote}&rdquo;
        </p>
      </div>
      <p className="mt-6 leading-tight">
        <span className="font-hand block text-[26px] leading-none text-flame">
          {review.name}
        </span>
        <span className="mt-0.5 block text-sm font-medium text-paper/55">{review.role}</span>
      </p>
    </div>
  );
}

/** Desktop: cards flow left to right in a continuous marquee. */
function DesktopRow() {
  const row = [...REVIEWS, ...REVIEWS];
  return (
    <div className="relative hidden overflow-hidden md:block" aria-label="Client reviews">
      <div className="animate-marquee-rev flex w-max gap-5 pr-5 hover:[animation-play-state:paused]">
        {row.map((review, i) => (
          <div key={`${review.name}-${i}`} className="h-[248px] w-[360px] shrink-0">
            <ReviewCard review={review} />
          </div>
        ))}
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#100e0c] to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#100e0c] to-transparent"
      />
    </div>
  );
}

/** Mobile: centered stacked deck, top card flips away every 3 seconds. */
function MobileDeck() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (paused || reduce) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % REVIEWS.length);
    }, 3000);
    return () => clearInterval(id);
  }, [paused, reduce, index]);

  const pause = () => {
    setPaused(true);
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
  };
  const resumeSoon = () => {
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => setPaused(false), 2500);
  };
  const advance = () => setIndex((i) => (i + 1) % REVIEWS.length);

  const top = REVIEWS[index];
  const behind = [1, 2].map((offset) => REVIEWS[(index + offset) % REVIEWS.length]);

  return (
    <div className="md:hidden">
      <div
        className="relative mx-auto h-[272px] w-[min(86vw,340px)]"
        style={{ perspective: 1100 }}
        onPointerDown={pause}
        onPointerUp={resumeSoon}
        onPointerCancel={resumeSoon}
        aria-label="Client reviews, swipe for the next review"
      >
        {behind.map((review, i) => (
          <div
            key={`behind-${review.name}`}
            aria-hidden
            className="absolute inset-0"
            style={{
              transform: `translateY(${(i + 1) * 12}px) scale(${1 - (i + 1) * 0.045}) rotate(${(i + 1) * (i === 0 ? 2.2 : -2.6)}deg)`,
              opacity: 0.75 - i * 0.25,
              zIndex: 2 - i,
            }}
          >
            <ReviewCard review={review} />
          </div>
        ))}
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={`${top.name}-${index}`}
            className="absolute inset-0 cursor-grab active:cursor-grabbing"
            style={{ zIndex: 3, transformStyle: "preserve-3d" }}
            initial={reduce ? false : { rotateY: -72, x: 46, opacity: 0 }}
            animate={{ rotateY: 0, x: 0, opacity: 1 }}
            exit={
              reduce
                ? { opacity: 0 }
                : { rotateY: 72, x: -64, opacity: 0, transition: { duration: 0.42, ease: [0.55, 0, 0.85, 0.36] } }
            }
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.55}
            onDragStart={pause}
            onDragEnd={(_, info) => {
              if (Math.abs(info.offset.x) > 56 || Math.abs(info.velocity.x) > 420) advance();
              resumeSoon();
            }}
          >
            <ReviewCard review={top} />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="mt-7 flex items-center justify-center gap-2" aria-hidden>
        {REVIEWS.map((review, i) => (
          <span
            key={review.name}
            className={`h-2 rounded-full transition-all duration-400 ${
              i === index ? "w-7 bg-flame" : "w-2 bg-white/25"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export function Reviews() {
  return (
    <section id="reviews" className="relative overflow-hidden bg-[#100e0c] text-paper">
      <ParallaxBg
        src="/images/bg-hero-dark.jpg"
        overlay="bg-gradient-to-b from-black/78 via-black/62 to-black/85"
      />
      <div className="relative mx-auto max-w-7xl py-20 sm:py-28">
        <Reveal className="px-5 text-center sm:px-8">
          <h2 className="font-display text-5xl uppercase leading-none text-paper sm:text-7xl">
            Reviews
          </h2>
          <p className="mx-auto mt-4 max-w-md text-base font-medium text-paper/65">
            Five stars. Real results. Clients who came back for more.
          </p>
        </Reveal>
        <div className="mt-12">
          <DesktopRow />
          <MobileDeck />
        </div>
      </div>
    </section>
  );
}
