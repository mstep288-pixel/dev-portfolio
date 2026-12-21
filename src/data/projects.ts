export type ProjectCategory = "Websites" | "Design" | "Video";

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  result: string;
  description: string;
  tags: string[];
  media:
    | { kind: "image"; src: string; alt: string }
    | { kind: "gallery"; images: string[]; alt: string }
    | { kind: "video"; src: string; poster: string; alt: string };
  link?: string;
  linkLabel?: string;
  year: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: "austin-fust-booking-site",
    title: "Austin Fust Booking Website",
    category: "Websites",
    result: "A homepage built to turn profile views into booked showings.",
    description:
      "A live homepage concept for a Denver realtor with no website. Clear offer, fast load, one tap to book a showing. Built to convert Instagram traffic into real appointments.",
    tags: ["Next.js", "Booking flow", "Realtor"],
    media: {
      kind: "image",
      src: "/works/austin-fust.jpg",
      alt: "Austin Fust booking website homepage",
    },
    link: "https://austin-fust.vercel.app/",
    linkLabel: "View live site",
    year: "2026",
    featured: true,
  },
  {
    id: "faith-forex-carousels",
    title: "Faith Forex Carousel System",
    category: "Design",
    result: "A trading education brand that posts daily and reads premium.",
    description:
      "Illustrated carousel series for Faith Forex on X. Cream and orange system, one clear lesson per set, built to grow a teaching audience around Smart Money Concepts on Gold and GBP pairs.",
    tags: ["Carousel design", "Illustration", "X brand"],
    media: {
      kind: "gallery",
      images: [
        "/works/faith-forex-1.jpg",
        "/works/faith-forex-2.jpg",
        "/works/faith-forex-3.jpg",
        "/works/faith-forex-4.jpg",
        "/works/faith-forex-5.jpg",
        "/works/faith-forex-6.jpg",
      ],
      alt: "Faith Forex carousel slides",
    },
    link: "https://x.com/Faithfundedx/status/2135112993059078387",
    linkLabel: "See it on X",
    year: "2026",
    featured: true,
  },
  {
    id: "gods-generals-series",
    title: "God's Generals Documentary Series",
    category: "Video",
    result: "Short documentaries engineered to stop the scroll in 3 seconds.",
    description:
      "A Top 10 countdown documentary series on @michaelgrowx. Orbit format intros, cinematic photo scenes, word by word captions, and hooks built for retention from the first frame.",
    tags: ["Motion design", "Video editing", "Documentary"],
    media: {
      kind: "video",
      src: "/works/gods-generals.mp4",
      poster: "/works/gods-generals-poster.jpg",
      alt: "God's Generals documentary episode",
    },
    link: "https://www.instagram.com/michaelgrowx/",
    linkLabel: "Watch on Instagram",
    year: "2026",
    featured: true,
  },
  {
    id: "build-kingdom-millions-joseph",
    title: "Build Kingdom Millions: Joseph Carousel",
    category: "Design",
    result: "The launch post for a kingdom business brand built to grow.",
    description:
      "Nine slide illustrated carousel that launched @buildkingdommillions. Minimal illustration, one idea per slide, comment driven call to action. The first post in a daily growth system.",
    tags: ["Carousel design", "Brand launch", "Instagram"],
    media: {
      kind: "gallery",
      images: [
        "/works/joseph-1.jpg",
        "/works/joseph-2.jpg",
        "/works/joseph-3.jpg",
        "/works/joseph-4.jpg",
        "/works/joseph-5.jpg",
        "/works/joseph-6.jpg",
      ],
      alt: "Joseph carousel slides for Build Kingdom Millions",
    },
    link: "https://www.instagram.com/p/DhNS8y6gPxe/",
    linkLabel: "See the post",
    year: "2026",
    featured: true,
  },
  {
    id: "aimcrea8-motion-ident",
    title: "AIMCREA8 Motion Ident",
    category: "Video",
    result: "A looping brand ident that makes the studio instantly recognisable.",
    description:
      "Premium motion ident for AIMCREA8, built in vertical and wide formats for Reels, DMs, and profile use. Designed entrances, morphs, and a seamless loop.",
    tags: ["Motion design", "Brand ident", "Loop"],
    media: {
      kind: "video",
      src: "/works/aimcrea8-ident.mp4",
      poster: "/works/aimcrea8-ident-poster.jpg",
      alt: "AIMCREA8 motion ident loop",
    },
    link: "https://www.instagram.com/aimcrea8/",
    linkLabel: "Visit AIMCREA8",
    year: "2026",
  },
  {
    id: "red-kinetic-edit",
    title: "Red Kinetic Edit",
    category: "Video",
    result: "Red on black kinetic type that demands the next second.",
    description:
      "A signature short-form edit in Dev's red kinetic style: glowing red typography, bold frames, and cuts timed to the beat. Built for hooks that hit before the viewer can scroll.",
    tags: ["Video editing", "Kinetic type", "Signature style"],
    media: {
      kind: "video",
      src: "/works/red-edit.mp4",
      poster: "/works/red-edit-poster.jpg",
      alt: "Red kinetic typography video edit",
    },
    year: "2026",
    featured: true,
  },
  {
    id: "kinetic-cutout-edit",
    title: "Kinetic Cutout Edit",
    category: "Video",
    result: "Fast cutout editing that keeps eyes locked to the last second.",
    description:
      "A 17 second kinetic edit built with cutout subjects, punchy captions, and dense motion on every beat. The short-form style clients ask for when they want retention.",
    tags: ["Video editing", "Kinetic type", "Short-form"],
    media: {
      kind: "video",
      src: "/works/kinetic-cutout.mp4",
      poster: "/works/kinetic-cutout-poster.jpg",
      alt: "Kinetic cutout video edit",
    },
    year: "2026",
  },
  {
    id: "the-2027-workflow-flyer",
    title: "The 2027 Workflow Flyer",
    category: "Design",
    result: "A LinkedIn flyer designed to be saved, not scrolled past.",
    description:
      "Editorial flyer breaking down a modern creator workflow. Strong hierarchy, orange accents, and a layout built for saves and shares on LinkedIn.",
    tags: ["Flyer design", "LinkedIn", "Editorial"],
    media: {
      kind: "image",
      src: "/works/workflow-2027.jpg",
      alt: "The 2027 Workflow LinkedIn flyer",
    },
    link: "https://www.linkedin.com/in/michael-akinbodewa-8a3908457/",
    linkLabel: "See LinkedIn",
    year: "2026",
  },
  {
    id: "dev-portfolio-site",
    title: "This Portfolio",
    category: "Websites",
    result: "Proof of the standard: animated, fast, and built to convert.",
    description:
      "The site you are on. Next.js, GSAP scroll animation, smooth scrolling, and a MongoDB ready content layer so new work can be published without touching code.",
    tags: ["Next.js", "GSAP", "MongoDB ready"],
    media: {
      kind: "image",
      src: "/images/hero-illustration.jpg",
      alt: "Illustrated creative studio artwork for this portfolio",
    },
    link: "#top",
    linkLabel: "You are here",
    year: "2026",
  },
];
