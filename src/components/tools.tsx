"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  siNextdotjs,
  siReact,
  siTypescript,
  siTailwindcss,
  siVercel,
  siGithub,
  siMongodb,
  siMysql,
  siFigma,
  siInstagram,
  siX,
  siFacebook,
  siWhatsapp,
  type SimpleIcon,
} from "simple-icons";
import { SectionHeading, Reveal } from "./chrome";

interface Tool {
  name: string;
  icon?: SimpleIcon;
  mono?: { letters: string; bg: string; fg: string };
}

const CATEGORIES: Array<{ title: string; tools: Tool[] }> = [
  {
    title: "Web Development",
    tools: [
      { name: "Next.js", icon: siNextdotjs },
      { name: "React", icon: siReact },
      { name: "TypeScript", icon: siTypescript },
      { name: "Tailwind CSS", icon: siTailwindcss },
      { name: "Vercel", icon: siVercel },
      { name: "GitHub", icon: siGithub },
      { name: "MongoDB", icon: siMongodb },
      { name: "MySQL", icon: siMysql },
    ],
  },
  {
    title: "Design",
    tools: [
      { name: "Canva", mono: { letters: "Ca", bg: "#7D2AE8", fg: "#FFFFFF" } },
      { name: "Figma", icon: siFigma },
      { name: "Photoshop", mono: { letters: "Ps", bg: "#001E36", fg: "#31A8FF" } },
      { name: "Illustrator", mono: { letters: "Ai", bg: "#330000", fg: "#FF9A00" } },
    ],
  },
  {
    title: "Video and Motion",
    tools: [
      { name: "Premiere Pro", mono: { letters: "Pr", bg: "#00005B", fg: "#9999FF" } },
      { name: "After Effects", mono: { letters: "Ae", bg: "#00005B", fg: "#9999FF" } },
      { name: "CapCut", mono: { letters: "Cc", bg: "#1C1B19", fg: "#FFFFFF" } },
      { name: "Remotion", mono: { letters: "Re", bg: "#0B84F3", fg: "#FFFFFF" } },
    ],
  },
  {
    title: "Social and Content",
    tools: [
      { name: "Instagram", icon: siInstagram },
      { name: "X", icon: siX },
      { name: "LinkedIn", mono: { letters: "in", bg: "#0A66C2", fg: "#FFFFFF" } },
      { name: "Facebook", icon: siFacebook },
      { name: "WhatsApp", icon: siWhatsapp },
    ],
  },
];

function ToolChip({ tool, index }: { tool: Tool; index: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay: (index % 8) * 0.05, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reduce ? undefined : { y: -6 }}
      className="group flex w-[104px] flex-col items-center gap-3 rounded-[20px] border border-line bg-white px-3 pb-4 pt-5 text-center shadow-[0_16px_36px_-28px_rgba(28,27,25,0.45)] transition-shadow duration-300 hover:shadow-[0_28px_50px_-28px_rgba(28,27,25,0.5)] sm:w-[118px]"
    >
      {tool.icon ? (
        <svg
          role="img"
          aria-label={`${tool.name} logo`}
          viewBox="0 0 24 24"
          className="h-9 w-9 text-char transition-colors duration-300"
          style={{ ["--brand" as string]: `#${tool.icon.hex}` }}
          onMouseEnter={(e) => {
            (e.currentTarget as SVGSVGElement).style.color = `#${tool.icon!.hex}`;
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as SVGSVGElement).style.color = "";
          }}
        >
          <path d={tool.icon.path} fill="currentColor" />
        </svg>
      ) : (
        <span
          aria-hidden
          className="flex h-9 w-9 items-center justify-center rounded-[10px] text-[15px] font-bold tracking-tight transition-transform duration-300 group-hover:scale-110"
          style={{ background: tool.mono!.bg, color: tool.mono!.fg }}
        >
          {tool.mono!.letters}
        </span>
      )}
      <span className="text-[13px] font-semibold leading-tight text-char">
        {tool.name}
      </span>
    </motion.div>
  );
}

export function Tools() {
  return (
    <section id="tools" className="relative overflow-hidden bg-paper">
      <div
        aria-hidden
        className="arch-panel pointer-events-none absolute -top-32 left-[4%] h-[420px] w-[280px] border border-line"
      />
      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          eyebrow="Tools"
          title={
            <>
              Tools of <span className="text-flame">the trade</span>
            </>
          }
        />
        <div className="space-y-12">
          {CATEGORIES.map((cat, ci) => (
            <div key={cat.title}>
              <Reveal delay={ci * 0.05}>
                <h3 className="mb-5 flex items-center gap-4 text-xs font-bold uppercase tracking-[0.3em] text-smoke">
                  {cat.title}
                  <span className="h-px flex-1 bg-line" />
                </h3>
              </Reveal>
              <div className="flex flex-wrap gap-3 sm:gap-4">
                {cat.tools.map((tool, i) => (
                  <ToolChip key={tool.name} tool={tool} index={i} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
