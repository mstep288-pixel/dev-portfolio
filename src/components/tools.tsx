"use client";

import { useState } from "react";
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

const CATEGORIES: Array<{ title: string; grid: string; tools: Tool[] }> = [
  {
    title: "Web Development",
    grid: "grid-cols-3 sm:grid-cols-4 lg:grid-cols-8",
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
    grid: "grid-cols-2 sm:grid-cols-4",
    tools: [
      { name: "Canva", mono: { letters: "Ca", bg: "#7D2AE8", fg: "#FFFFFF" } },
      { name: "Figma", icon: siFigma },
      { name: "Photoshop", mono: { letters: "Ps", bg: "#001E36", fg: "#31A8FF" } },
      { name: "Illustrator", mono: { letters: "Ai", bg: "#330000", fg: "#FF9A00" } },
    ],
  },
  {
    title: "Video and Motion",
    grid: "grid-cols-2 sm:grid-cols-4",
    tools: [
      { name: "Premiere Pro", mono: { letters: "Pr", bg: "#00005B", fg: "#9999FF" } },
      { name: "After Effects", mono: { letters: "Ae", bg: "#00005B", fg: "#9999FF" } },
      { name: "CapCut", mono: { letters: "Cc", bg: "#1C1B19", fg: "#FFFFFF" } },
      { name: "Remotion", mono: { letters: "Re", bg: "#0B84F3", fg: "#FFFFFF" } },
    ],
  },
  {
    title: "Social and Content",
    grid: "grid-cols-3 sm:grid-cols-5",
    tools: [
      { name: "Instagram", icon: siInstagram },
      { name: "X", icon: siX },
      { name: "LinkedIn", mono: { letters: "in", bg: "#0A66C2", fg: "#FFFFFF" } },
      { name: "Facebook", icon: siFacebook },
      { name: "WhatsApp", icon: siWhatsapp },
    ],
  },
];

function ToolTile({ tool }: { tool: Tool }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="card card-hover flex flex-col items-center gap-3 rounded-2xl px-3 py-5 text-center"
    >
      {tool.icon ? (
        <svg
          role="img"
          aria-label={`${tool.name} logo`}
          viewBox="0 0 24 24"
          className="h-7 w-7 transition-colors duration-300"
          style={{ color: hover ? `#${tool.icon.hex}` : "#a1a1aa" }}
        >
          <path d={tool.icon.path} fill="currentColor" />
        </svg>
      ) : (
        <span
          aria-hidden
          className="flex h-7 w-7 items-center justify-center rounded-[7px] text-[13px] font-bold tracking-tight transition-all duration-300"
          style={
            hover
              ? { background: tool.mono!.bg, color: tool.mono!.fg }
              : { background: "rgba(255,255,255,0.07)", color: "#a1a1aa" }
          }
        >
          {tool.mono!.letters}
        </span>
      )}
      <span className="text-[13px] font-medium leading-tight text-zinc-300">{tool.name}</span>
    </div>
  );
}

export function Tools() {
  return (
    <section id="tools" className="relative border-y border-white/[0.08] bg-white/[0.015]">
      <div className="mx-auto max-w-[1200px] px-5 py-24 sm:px-8 sm:py-32">
        <SectionHeading
          eyebrow="Tools"
          title={
            <>
              Tools of <span className="text-flame">the trade</span>
            </>
          }
          sub="The stack behind every site, carousel, and edit."
        />
        <div className="space-y-12">
          {CATEGORIES.map((cat, ci) => (
            <div key={cat.title}>
              <Reveal delay={ci * 0.04}>
                <h3 className="mb-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-zinc-500">
                  {cat.title}
                </h3>
              </Reveal>
              <Reveal delay={ci * 0.04 + 0.05}>
                <div className={`grid gap-3 sm:gap-4 ${cat.grid}`}>
                  {cat.tools.map((tool) => (
                    <ToolTile key={tool.name} tool={tool} />
                  ))}
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
