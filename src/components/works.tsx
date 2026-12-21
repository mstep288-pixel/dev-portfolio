"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects as seedProjects, type Project, type ProjectCategory } from "@/data/projects";
import { SectionHeading, Reveal } from "./chrome";

gsap.registerPlugin(ScrollTrigger);

const FILTERS: Array<"All" | ProjectCategory> = ["All", "Websites", "Design", "Video"];

function GalleryMedia({ images, alt }: { images: string[]; alt: string }) {
  const [idx, setIdx] = useState(0);
  const [hover, setHover] = useState(false);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!hover || reduce) return;
    const id = setInterval(() => setIdx((v) => (v + 1) % images.length), 1400);
    return () => clearInterval(id);
  }, [hover, images.length, reduce]);
  return (
    <div
      className="relative h-full w-full"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {images.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt={i === 0 ? alt : ""}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className={`object-cover transition-opacity duration-700 ${
            i === idx ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute bottom-3 left-3 flex gap-1.5">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            aria-label={`Show slide ${i + 1}`}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === idx ? "w-6 bg-flame" : "w-1.5 bg-white/60"
            }`}
          />
        ))}
      </div>
      <span className="absolute right-3 top-3 rounded-full bg-white/85 px-2.5 py-1 text-[11px] font-semibold text-char backdrop-blur">
        {idx + 1}/{images.length}
      </span>
    </div>
  );
}

function VideoMedia({ src, poster, alt }: { src: string; poster: string; alt: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const video = ref.current;
    if (!video || reduce) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            video.play().catch(() => undefined);
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.35 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [reduce]);
  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      controls={Boolean(reduce)}
      aria-label={alt}
      className="h-full w-full object-cover"
    />
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const wide = index % 3 === 0;
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`group flex flex-col overflow-hidden rounded-[28px] border border-line bg-white shadow-[0_24px_50px_-32px_rgba(28,27,25,0.35)] transition-shadow duration-500 hover:shadow-[0_36px_70px_-36px_rgba(28,27,25,0.45)] ${
        wide ? "md:col-span-2" : ""
      }`}
    >
      <div className="p-3 pb-0">
        <div
          className={`arch-card relative overflow-hidden bg-cream ${
            wide ? "aspect-[16/8]" : "aspect-[4/3.4]"
          }`}
        >
          {project.media.kind === "image" && (
            <Image
              src={project.media.src}
              alt={project.media.alt}
              fill
              sizes="(max-width: 768px) 100vw, 60vw"
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
            />
          )}
          {project.media.kind === "gallery" && (
            <GalleryMedia images={project.media.images} alt={project.media.alt} />
          )}
          {project.media.kind === "video" && (
            <VideoMedia src={project.media.src} poster={project.media.poster} alt={project.media.alt} />
          )}
          <span className="absolute left-1/2 top-4 -translate-x-1/2 whitespace-nowrap rounded-full bg-flame px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
            {project.category}
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6 pt-5 sm:p-7 sm:pt-5">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-2xl uppercase leading-tight text-char sm:text-3xl">
            {project.title}
          </h3>
          <span className="mt-1 shrink-0 rounded-full border border-line px-2.5 py-1 text-[11px] font-medium text-smoke">
            {project.year}
          </span>
        </div>
        <p className="mt-2 font-medium text-flame">{project.result}</p>
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
          {project.tags.map((t) => (
            <span
              key={t}
              className="rounded-full bg-cream px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-char/70"
            >
              {t}
            </span>
          ))}
          {project.link && (
            <a
              href={project.link}
              target={project.link.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="ml-auto inline-flex items-center gap-1.5 text-sm font-semibold text-char transition hover:text-flame"
            >
              {project.linkLabel || "View project"}
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M7 17L17 7M9 7h8v8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

function HorizontalStrip() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const slides = useMemo(
    () => [
      { src: "/works/faith-forex-1.jpg", label: "Faith Forex, Joseph the Risk Manager" },
      { src: "/works/joseph-1.jpg", label: "Build Kingdom Millions, Joseph Carousel" },
      { src: "/works/faith-forex-3.jpg", label: "Faith Forex, Five Checks Before Gold" },
      { src: "/works/joseph-4.jpg", label: "Build Kingdom Millions, slide four" },
      { src: "/works/faith-forex-5.jpg", label: "Faith Forex, Risk First" },
      { src: "/works/joseph-6.jpg", label: "Build Kingdom Millions, slide six" },
    ],
    [],
  );
  useEffect(() => {
    if (reduce || !sectionRef.current || !trackRef.current) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const track = trackRef.current as HTMLDivElement;
      const getScroll = () => track.scrollWidth - window.innerWidth + 80;
      const tween = gsap.to(track, {
        x: () => -getScroll(),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${getScroll()}`,
          scrub: 1,
          pin: true,
          invalidateOnRefresh: true,
        },
      });
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });
    return () => mm.revert();
  }, [reduce]);

  return (
    <div ref={sectionRef} className="relative overflow-hidden bg-cream py-16 lg:py-0">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:pt-24">
        <Reveal>
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.35em] text-flame">
            <span className="h-[2px] w-10 bg-flame" />
            Carousel Gallery
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h3 className="font-display mt-4 max-w-3xl text-3xl uppercase leading-tight text-char sm:text-5xl">
            Carousels built to be <span className="text-flame">saved and shared</span>
          </h3>
        </Reveal>
      </div>
      <div
        ref={trackRef}
        className="mt-10 flex gap-5 overflow-x-auto px-5 pb-6 sm:px-8 lg:overflow-visible lg:pb-24 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]"
      >
        {slides.map((s, i) => (
          <figure
            key={s.src}
            className={`arch relative w-[240px] shrink-0 overflow-hidden border border-line bg-white shadow-[0_30px_60px_-36px_rgba(28,27,25,0.5)] sm:w-[300px] ${
              i % 2 === 1 ? "lg:translate-y-10" : ""
            }`}
          >
            <Image
              src={s.src}
              alt={s.label}
              width={600}
              height={750}
              className="aspect-[4/5] w-full object-cover"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-char/85 to-transparent p-4 pt-12 text-center text-xs font-medium text-paper">
              {s.label}
            </figcaption>
          </figure>
        ))}
        <div className="arch flex w-[240px] shrink-0 items-center justify-center border border-flame/40 bg-white p-6 text-center sm:w-[300px]">
          <div>
            <p className="font-display text-2xl uppercase text-char">
              Want carousels like these?
            </p>
            <a
              href="#contact"
              className="mt-4 inline-block rounded-full bg-flame px-6 py-3 text-sm font-semibold text-white transition hover:bg-ember"
            >
              Start a project
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Works() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [items, setItems] = useState<Project[]>(seedProjects);
  const [source, setSource] = useState<string>("seed");

  useEffect(() => {
    let alive = true;
    fetch("/api/projects")
      .then((r) => r.json())
      .then((data: { source?: string; projects?: Project[] }) => {
        if (!alive) return;
        if (Array.isArray(data.projects) && data.projects.length > 0) {
          setItems(data.projects);
          setSource(data.source || "seed");
        }
      })
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, []);

  const visible = useMemo(
    () => (filter === "All" ? items : items.filter((p) => p.category === filter)),
    [filter, items],
  );

  return (
    <section id="work" className="relative bg-paper">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          eyebrow="Selected Work"
          title={
            <>
              Work that wins <span className="text-flame">clients</span>
            </>
          }
        />
        <Reveal>
          <div className="mb-10 flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter projects">
            {FILTERS.map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                  filter === f
                    ? "bg-char text-paper"
                    : "border border-line bg-white text-char/75 hover:border-flame hover:text-flame"
                }`}
              >
                {f}
              </button>
            ))}
            <span className="ml-auto hidden text-xs uppercase tracking-[0.2em] text-smoke sm:block">
              {source === "mongodb" ? "Live from database" : `${visible.length} projects`}
            </span>
          </div>
        </Reveal>
        <motion.div layout className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
      <HorizontalStrip />
    </section>
  );
}
