"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Braces,
  Boxes,
  CloudCog,
  CodeXml,
  Mail,
  Palette,
  Send,
  Smartphone,
  Sparkles,
  Terminal,
  Workflow,
} from "lucide-react";

import heroCyberworld from "./assets/hero-cyberworld.png";
import aboutPortrait from "./assets/about-portrait.png";
import techConstellation from "./assets/tech-constellation.png";
import superDriveImg from "./assets/project-super-drive.png";
import greenCarImg from "./assets/project-green-car.png";
import auraPlusImg from "./assets/project-aura-plus.png";
import axivoImg from "./assets/project-axivo.png";
import techBuilderzImg from "./assets/project-tech-builderz.png";
import cyberCityscapeImg from "./assets/cyber-cityscape.png";
import techCommandDeckImg from "./assets/tech-command-deck.png";

import ContactForm from "./components/ContactForm";
import CyberCanvas from "./components/CyberCanvas";
import ProjectModal, { type CyberProject } from "./components/ProjectModal";
import { TECH_DOCK_ITEMS, TechGlyph } from "./components/TechIcons";

const expertise = [
  {
    number: "01",
    label: "Mobile Development",
    accent: "#00e5ff",
    icon: Smartphone,
    items: ["Flutter", "Dart", "Android", "iOS"],
  },
  {
    number: "02",
    label: "Frontend Development",
    accent: "#8b5cf6",
    icon: CodeXml,
    items: ["React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS"],
  },
  {
    number: "03",
    label: "Backend & API",
    accent: "#38bdf8",
    icon: Braces,
    items: ["REST APIs", "Node.js", "Firebase", "Database integrations"],
  },
  {
    number: "04",
    label: "UI/UX & Creative",
    accent: "#ff2d95",
    icon: Palette,
    items: ["Figma", "UI/UX Design", "Interactive Design", "Prototyping"],
  },
  {
    number: "05",
    label: "DevOps & Engineering",
    accent: "#a855f7",
    icon: CloudCog,
    items: ["Docker", "Git", "GitHub", "Linux", "Deployment", "Sourcetree"],
  },
  {
    number: "06",
    label: "Creative Technology",
    accent: "#b6ff00",
    icon: Boxes,
    items: ["Unity", "3D environments", "Interactive experiences"],
  },
];

const projects: CyberProject[] = [
  {
    number: "ARCHIVE 01",
    title: "SUPER DRIVE",
    category: "Ride-hailing application",
    shortCategory: "Ride-Hailing App",
    description:
      "A next-generation mobility platform connecting passengers and drivers through real-time dispatch, clean telemetry, and a focused mobile experience.",
    architecture: "Flutter cross-platform client, real-time geolocation streams, and REST/Firebase sync.",
    impact: "Seamless rider-driver matching with responsive route tracking and safety-first flows.",
    image: superDriveImg,
    className: "project-card--wide project-card--cyan",
    accent: "#00e5ff",
    tags: ["Mobile", "Mobility", "Real-Time GPS"],
  },
  {
    number: "ARCHIVE 02",
    title: "GREEN CAR",
    category: "Transportation application",
    shortCategory: "Mobility App",
    description:
      "An accessible smart transportation and eco-mobility application crafted around clarity, low-friction booking, and reliable driver workflows.",
    architecture: "Modular mobile architecture, adaptive routing states, and unified design tokens.",
    impact: "Streamlined urban transit experience engineered for everyday speed and clarity.",
    image: greenCarImg,
    className: "project-card--lime",
    accent: "#b6ff00",
    tags: ["Mobile", "Eco-Mobility", "UI/UX"],
  },
  {
    number: "ARCHIVE 03",
    title: "AURA PLUS",
    category: "Digital product",
    shortCategory: "Digital Product",
    description:
      "An atmospheric digital product experience uniting expressive motion, spatial interface systems, and high-contrast visual identity.",
    architecture: "React & Next.js interactive interface with GPU-accelerated motion primitives.",
    impact: "Memorable brand presence and fluid multi-device interaction choreography.",
    image: auraPlusImg,
    className: "project-card--purple",
    accent: "#a855f7",
    tags: ["React", "Motion", "UI/UX"],
  },
  {
    number: "ARCHIVE 04",
    title: "AXIVO",
    category: "Technology brand",
    shortCategory: "Technology Brand",
    description:
      "A forward-looking technology brand and digital engineering platform built to deliver dependable enterprise and consumer software systems.",
    architecture: "Scalable web infrastructure, API integrations, and cohesive visual identity system.",
    impact: "Unified engineering brand bridging strategic mobility partnerships and cloud software.",
    image: axivoImg,
    className: "project-card--blue",
    accent: "#3867ff",
    tags: ["Web", "Systems", "Technology"],
  },
  {
    number: "ARCHIVE 05",
    title: "TECH BUILDERZ",
    category: "Software company concept",
    shortCategory: "Software Studio",
    description:
      "A futuristic software engineering studio concept focused on transforming ambitious ideas into production-grade digital ecosystems.",
    architecture: "Full-stack Next.js, TypeScript, containerized deployments, and modular UI kits.",
    impact: "End-to-end product delivery blueprint from rapid prototype to resilient launch.",
    image: techBuilderzImg,
    className: "project-card--wide project-card--magenta",
    accent: "#ff2d95",
    tags: ["Software", "Architecture", "Brand"],
  },
];

const services = [
  {
    number: "01",
    title: "Mobile Application Development",
    copy: "Native-feeling mobile experiences engineered for clarity, reliability, and everyday use.",
    icon: Smartphone,
    detail: "Cross-platform / Product engineering",
  },
  {
    number: "02",
    title: "Web Application Development",
    copy: "Responsive, fast web applications built around purposeful interfaces and maintainable architecture.",
    icon: Workflow,
    detail: "React / Next.js / TypeScript",
  },
  {
    number: "03",
    title: "Frontend Engineering",
    copy: "Polished interface systems that turn complex workflows into clear digital experiences.",
    icon: CodeXml,
    detail: "Reusable systems / Accessibility",
  },
  {
    number: "04",
    title: "UI/UX Design",
    copy: "Research-informed visual and interaction design that gives digital products a coherent identity.",
    icon: Palette,
    detail: "Figma / Prototypes / Design systems",
  },
  {
    number: "05",
    title: "API & Integrations",
    copy: "Reliable connections between applications, cloud services, and external platforms.",
    icon: Braces,
    detail: "REST / Firebase / Third-party services",
  },
  {
    number: "06",
    title: "Custom Software Solutions",
    copy: "Tailored digital solutions shaped around practical requirements and product goals.",
    icon: Terminal,
    detail: "Architecture / Delivery / Iteration",
  },
];

const journey = [
  {
    code: "MILESTONE 01",
    title: "Engineering digital foundations",
    copy: "Developing software across frontend, mobile, API integration, and interface design.",
  },
  {
    code: "MILESTONE 02",
    title: "Building real product experiences",
    copy: "Creating mobility and digital-product concepts including Super Drive and Green Car.",
  },
  {
    code: "MILESTONE 03",
    title: "Expanding into connected systems",
    copy: "Working across web engineering, digital brands like Axivo, UI/UX, and API-driven apps.",
  },
  {
    code: "CURRENT MODE",
    title: "Building the next generation",
    copy: "Transforming ideas into practical, scalable, and visually compelling digital products.",
  },
];

const telemetryMeters = [
  { label: "MOBILE & CROSS-PLATFORM", value: 95, color: "#00e5ff" },
  { label: "FRONTEND & MOTION SYSTEMS", value: 96, color: "#a855f7" },
  { label: "API & CLOUD ARCHITECTURE", value: 90, color: "#3867ff" },
];

export default function HomePage() {
  const reduceMotion = useReducedMotion() ?? false;
  const [selectedProject, setSelectedProject] = useState<CyberProject | null>(null);
  const [activeSkillNode, setActiveSkillNode] = useState<string | null>(null);

  // Mouse parallax values for the Hero cyberworld
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 24 });

  const bgMoveX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const bgMoveY = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const hudMoveX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const hudMoveY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);

  // Scroll-linked laser timeline beam
  const journeyRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress: journeyProgress } = useScroll({
    target: journeyRef,
    offset: ["start 78%", "end 70%"],
  });
  const beamScaleY = useSpring(journeyProgress, { stiffness: 120, damping: 26 });

  function handleMouseMove(event: React.MouseEvent<HTMLElement>) {
    if (reduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
    event.currentTarget.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
  }

  function jumpToExpertise(categoryNumber?: string) {
    if (categoryNumber) {
      setActiveSkillNode(categoryNumber);
    }
    const el = document.getElementById("expertise");
    el?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  }

  return (
    <main id="page-content" onMouseMove={handleMouseMove} className="relative overflow-x-clip">
      <CyberCanvas />

      {/* ================================================================
          HERO UNIVERSE — Matching the Mockup Composition + Live Parallax
         ================================================================ */}
      <section id="home" className="cyber-hero" aria-labelledby="hero-title">
        {/* Full-bleed Cyberworld Metropolis Background */}
        <motion.div
          className="cyber-hero__backdrop"
          style={reduceMotion ? undefined : { x: bgMoveX, y: bgMoveY, scale: 1.045 }}
          aria-hidden="true"
        >
          <Image
            src={heroCyberworld}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[72%_center] md:object-center"
          />
          {/* Left obsidian gradient for razor-sharp typography + bottom blend */}
          <div className="cyber-hero__scrim" />
          {/* Animated orbital energy halo pulsing over the sky portal */}
          <div className="cyber-portal-flare" />
          {/* Subtle holographic perspective grid */}
          <div className="universe-grid" />
          {/* Interactive mouse spotlight */}
          <div className="mouse-light" />
        </motion.div>

        {/* Left Vertical Scroll Rail (from mockup) */}
        <a href="#command-deck" className="hero-scroll-rail" aria-label="Scroll down to overview">
          <span>SCROLL DOWN</span>
          <span className="hero-scroll-rail__track" aria-hidden="true">
            <i />
          </span>
        </a>

        <div className="page-width cyber-hero__layout">
          {/* Left Hero Copy */}
          <motion.div
            className="cyber-hero__copy"
            initial={reduceMotion ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="cyber-kicker-tag"
              initial={reduceMotion ? false : { opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
            >
              <span className="cyber-kicker-tag__pulse" aria-hidden="true" />
              WELCOME TO MY DIGITAL UNIVERSE
            </motion.div>

            <h1 id="hero-title" className="cyber-hero__title">
              <span className="block text-white">I ENGINEER</span>
              <span className="cyber-gradient-text block">THE FUTURE.</span>
            </h1>

            <p className="cyber-hero__intro">
              I&apos;m <strong className="text-white font-semibold">Abdullah Ghaith</strong>, a
              software engineer passionate about building powerful applications, intelligent digital
              products, and immersive user experiences.
            </p>

            <p className="cyber-hero__specialties">
              <span className="text-violet-400">MOBILE DEVELOPMENT</span>{" "}
              <span className="text-slate-600">{"//"}</span>{" "}
              <span className="text-sky-400">WEB ENGINEERING</span>{" "}
              <span className="text-slate-600">{"//"}</span>{" "}
              <span className="text-cyan-300">DIGITAL EXPERIENCES</span>
            </p>

            <div className="cyber-hero__actions">
              <Link href="#projects" className="cyber-btn-primary group">
                <span>EXPLORE MY WORK</span>
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
              <Link href="#contact" className="cyber-btn-ghost group">
                <span>LET&apos;S CONNECT</span>
                <Send
                  size={14}
                  className="text-cyan-300 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </motion.div>

          {/* Right Floating Telemetry Card (matching mockup position over city) */}
          <motion.aside
            className="cyber-identity-hud"
            style={reduceMotion ? undefined : { x: hudMoveX, y: hudMoveY }}
            initial={reduceMotion ? false : { opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.78, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Engineer telemetry status"
          >
            <div className="cyber-identity-hud__scan" aria-hidden="true" />
            <div className="cyber-identity-hud__header">
              <span>PERSONA.SYS</span>
              <span className="inline-flex items-center gap-1.5 text-emerald-400">
                <i className="status-hud-dot" /> LIVE
              </span>
            </div>
            <dl className="cyber-identity-hud__rows">
              <div>
                <dt>IDENTITY:</dt>
                <dd className="text-cyan-300">ABDULLAH GHAITH</dd>
              </div>
              <div>
                <dt>SPECIALIZATION:</dt>
                <dd className="text-sky-300">SOFTWARE ENGINEERING</dd>
              </div>
              <div>
                <dt>CURRENT MODE:</dt>
                <dd className="text-violet-300 inline-flex items-center gap-1.5">
                  BUILDING
                  <span className="cyber-cursor-blink" aria-hidden="true" />
                </dd>
              </div>
            </dl>
            <div className="cyber-identity-hud__footer">
              <span>31.2001° N // 29.9187° E</span>
              <span className="text-cyan-400">SECTOR 2099</span>
            </div>
          </motion.aside>
        </div>

        {/* ================================================================
            3-PANEL CYBER COMMAND BENTO DECK (Exact Bottom-Hero Strip from Mockup)
           ================================================================ */}
        <div id="command-deck" className="page-width relative z-10 pb-8 md:pb-12">
          <div className="command-bento-grid">
            {/* PANEL 01: ABOUT ME */}
            <motion.article
              className="command-panel command-panel--about group"
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
            >
              <div className="command-panel__tag">
                <span className="command-panel__dot" />
                <span>
                  01. ABOUT <em className="not-italic text-cyan-300">ME</em>
                </span>
              </div>

              <div className="command-panel__about-body">
                <div className="relative z-10 max-w-[62%]">
                  <h2 className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-white">
                    BEYOND THE CODE.
                  </h2>
                  <p className="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-slate-300">
                    I&apos;m a software engineer focused on transforming ideas into practical,
                    scalable, and visually compelling digital products.
                  </p>
                  <Link href="#about" className="command-panel__cta mt-4">
                    LEARN MORE <ArrowRight size={13} />
                  </Link>
                </div>

                {/* Cyberpunk Side-Profile Portrait */}
                <div className="command-panel__portrait" aria-hidden="true">
                  <Image
                    src={aboutPortrait}
                    alt="Abdullah Ghaith cyberpunk portrait"
                    fill
                    sizes="220px"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="command-panel__portrait-fade" />
                </div>
              </div>
            </motion.article>

            {/* PANEL 02: MY EXPERTISE */}
            <motion.article
              className="command-panel command-panel--expertise group"
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.08 }}
            >
              <div className="command-panel__tag">
                <span className="command-panel__dot" />
                <span>
                  02. MY <em className="not-italic text-violet-300">EXPERTISE</em>
                </span>
              </div>

              <div className="command-panel__expertise-body">
                <div className="relative z-10 flex flex-col justify-between">
                  <div>
                    <h2 className="font-display text-lg sm:text-xl font-extrabold leading-tight tracking-tight text-white">
                      THE TECHNOLOGY
                      <br />
                      CONSTELLATION
                    </h2>

                    {/* 8 Tech Dock Tiles matching the mockup */}
                    <div className="tech-dock-grid mt-4">
                      {TECH_DOCK_ITEMS.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => jumpToExpertise(item.targetCategory)}
                          title={item.name}
                          aria-label={`View ${item.name} in expertise`}
                          className="tech-dock-tile"
                          style={{ "--tile-accent": item.accent } as React.CSSProperties}
                        >
                          <TechGlyph id={item.id} />
                        </button>
                      ))}
                    </div>
                  </div>

                  <Link href="#expertise" className="command-panel__cta mt-4">
                    EXPLORE SKILLS <ArrowRight size={13} />
                  </Link>
                </div>

                {/* 3D Holographic Cyber Globe */}
                <div className="command-panel__globe" aria-hidden="true">
                  <div className="globe-orbit-ring" />
                  <Image
                    src={techConstellation}
                    alt="Holographic technology constellation globe"
                    fill
                    sizes="220px"
                    className="object-contain object-center transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </div>
            </motion.article>

            {/* PANEL 03: SELECTED WORK */}
            <motion.article
              className="command-panel command-panel--work"
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.16 }}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="command-panel__tag">
                    <span className="command-panel__dot" />
                    <span>
                      03. SELECTED <em className="not-italic text-cyan-300">WORK</em>
                    </span>
                  </div>
                  <h2 className="mt-1 font-display text-lg sm:text-xl font-extrabold tracking-tight text-white">
                    DIGITAL ARCHIVES
                  </h2>
                  <p className="mt-0.5 font-mono text-[9px] tracking-[0.14em] text-cyan-300/80 uppercase">
                    IDEAS TRANSFORMED INTO REAL-WORLD PRODUCTS.
                  </p>
                </div>

                <Link href="#projects" className="command-panel__mini-btn shrink-0">
                  VIEW ALL PROJECTS <ArrowRight size={12} />
                </Link>
              </div>

              {/* 3 Compact Preview Cards matching mockup */}
              <div className="mt-4 grid grid-cols-3 gap-2.5">
                {projects.slice(0, 3).map((proj) => (
                  <button
                    key={proj.title}
                    type="button"
                    onClick={() => setSelectedProject(proj)}
                    className="mini-archive-card group text-left"
                    style={{ "--card-accent": proj.accent } as React.CSSProperties}
                  >
                    <div className="relative h-20 w-full overflow-hidden rounded-[4px]">
                      <Image
                        src={proj.image}
                        alt={proj.title}
                        fill
                        sizes="160px"
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#070a18] via-transparent to-transparent" />
                    </div>
                    <div className="mt-2 flex items-end justify-between gap-1 px-1 pb-0.5">
                      <div className="min-w-0">
                        <p className="truncate font-display text-[10px] font-bold tracking-wide text-white">
                          {proj.title}
                        </p>
                        <p className="truncate text-[9px] text-slate-400">{proj.shortCategory}</p>
                      </div>
                      <span className="mini-archive-card__arrow" aria-hidden="true">
                        <ArrowRight size={10} />
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </motion.article>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 01 — IDENTITY & ENGINEERING PHILOSOPHY
         ================================================================ */}
      <section id="about" className="identity-section section-space" aria-labelledby="about-title">
        <div className="page-width identity-grid items-center">
          <motion.div
            className="identity-heading"
            initial={reduceMotion ? false : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.58 }}
          >
            <p className="kicker">01 // BEYOND THE CODE</p>
            <h2 id="about-title">
              Building ideas into
              <br />
              <em>tangible experiences.</em>
            </h2>

            {/* Holographic Engineer Dossier Frame */}
            <div className="mt-8 relative overflow-hidden border border-cyan-400/25 bg-[#070b18]/80 p-3 max-w-md cyber-chamfer">
              <div className="relative h-64 w-full overflow-hidden">
                <Image
                  src={aboutPortrait}
                  alt="Abdullah Ghaith — Software Engineer"
                  fill
                  sizes="(max-width: 768px) 100vw, 420px"
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070b18] via-transparent to-cyan-500/10" />
                <div className="cyber-scan-beam" aria-hidden="true" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-cyan-200 bg-[#050814]/80 border border-white/10 px-3 py-1.5 backdrop-blur-md">
                  <span>SUBJECT: A. GHAITH</span>
                  <span className="text-emerald-400">VERIFIED // ENG</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="identity-copy"
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.58, delay: 0.1 }}
          >
            <p>
              I&apos;m a software engineer focused on transforming ideas into practical, scalable,
              and visually compelling digital products.
            </p>
            <p>
              My work spans mobile applications, frontend engineering, UI/UX design, backend and API
              integration, software architecture, and connected digital experiences built to feel
              effortless and out of this world.
            </p>

            {/* Animated Telemetry Capability Bars */}
            <div className="mt-7 space-y-4 border border-white/10 bg-[#080d1e]/60 p-5">
              {telemetryMeters.map((meter, idx) => (
                <div key={meter.label}>
                  <div className="flex justify-between font-mono text-[10px] tracking-[0.14em] mb-1.5">
                    <span className="text-slate-300">{meter.label}</span>
                    <span style={{ color: meter.color }}>{meter.value}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/5 overflow-hidden">
                    <motion.div
                      className="h-full"
                      style={{
                        background: `linear-gradient(90deg, ${meter.color}, #a855f7)`,
                        boxShadow: `0 0 12px ${meter.color}`,
                      }}
                      initial={reduceMotion ? { width: `${meter.value}%` } : { width: 0 }}
                      whileInView={{ width: `${meter.value}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="identity-meta">
              <div>
                <span>DISCIPLINE</span>
                <strong>PRODUCT ENGINEERING</strong>
              </div>
              <div>
                <span>FOCUS</span>
                <strong>WEB + MOBILE</strong>
              </div>
              <div>
                <span>APPROACH</span>
                <strong>DESIGN + SYSTEMS</strong>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================================================================
          SECTION 02 — TECHNOLOGY CONSTELLATION
         ================================================================ */}
      <section
        id="expertise"
        className="expertise-section section-space relative overflow-hidden"
        aria-labelledby="expertise-title"
      >
        {/* Ambient Holographic Globe Backdrop */}
        <div className="pointer-events-none absolute right-[-6%] top-12 w-[420px] h-[420px] opacity-25 blur-[1px]" aria-hidden="true">
          <Image src={techConstellation} alt="" fill className="object-contain" />
        </div>

        <div className="page-width relative z-10">
          <div className="section-heading">
            <div>
              <p className="kicker">02 // TECHNOLOGY UNIVERSE</p>
              <h2 id="expertise-title">
                THE TECHNOLOGY
                <br />
                CONSTELLATION
              </h2>
            </div>
            <div className="flex flex-col items-end gap-2">
              <p className="section-index">NODE ARRAY // 06</p>
              {activeSkillNode && (
                <button
                  type="button"
                  onClick={() => setActiveSkillNode(null)}
                  className="font-mono text-[10px] tracking-[0.14em] text-cyan-300 border border-cyan-400/40 px-2.5 py-1 hover:bg-cyan-400/10 cursor-pointer"
                >
                  CLEAR FOCUS ({activeSkillNode}) ×
                </button>
              )}
            </div>
          </div>

          <div className="constellation-grid">
            {expertise.map((node, index) => {
              const Icon = node.icon;
              const isHighlighted = activeSkillNode === node.number;
              return (
                <motion.article
                  className={`expertise-node ${isHighlighted ? "expertise-node--active" : ""}`}
                  style={{ "--node-accent": node.accent } as React.CSSProperties}
                  key={node.label}
                  tabIndex={0}
                  onClick={() =>
                    setActiveSkillNode((prev) => (prev === node.number ? null : node.number))
                  }
                  initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.05 }}
                >
                  <div className="expertise-node__top">
                    <span>{node.number}</span>
                    <Icon size={21} style={{ color: node.accent }} />
                  </div>
                  <h3>{node.label}</h3>
                  <div className="expertise-tags">
                    {node.items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 03 — DIGITAL ARCHIVES (PROJECTS)
         ================================================================ */}
      <section id="projects" className="projects-section section-space" aria-labelledby="projects-title">
        <div className="page-width">
          <div className="section-heading">
            <div>
              <p className="kicker">03 // SELECTED WORK</p>
              <h2 id="projects-title">
                SELECTED WORK //
                <br />
                DIGITAL ARCHIVES
              </h2>
            </div>
            <p className="section-caption">
              IDEAS TRANSFORMED INTO REAL-WORLD DIGITAL PRODUCTS. CLICK ANY ARCHIVE TO INSPECT.
            </p>
          </div>

          <div className="project-grid">
            {projects.map((project, index) => (
              <motion.article
                className={`project-card ${project.className} cursor-pointer`}
                style={{ "--project-accent": project.accent } as React.CSSProperties}
                key={project.title}
                onClick={() => setSelectedProject(project)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Open ${project.title} archive dossier`}
                initial={reduceMotion ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{ duration: 0.52, delay: index * 0.05 }}
              >
                <div className="project-visual">
                  <span className="project-number">{project.number}</span>
                  <Image
                    src={project.image}
                    alt={`${project.title} cyberworld project preview`}
                    fill
                    sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 58vw"
                    loading="lazy"
                  />
                  <div className="project-scan" aria-hidden="true" />
                  <span className="project-open" aria-hidden="true">
                    <ArrowUpRight />
                  </span>
                </div>
                <div className="project-info">
                  <div>
                    <p>{project.category}</p>
                    <h3>{project.title}</h3>
                  </div>
                  <p className="project-description">{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 04 — ENGINEERING SOLUTIONS (SERVICES)
         ================================================================ */}
      <section
        id="services"
        className="services-section section-space relative overflow-hidden"
        aria-labelledby="services-title"
      >
        <div className="pointer-events-none absolute inset-0 opacity-[0.09]" aria-hidden="true">
          <Image src={techCommandDeckImg} alt="" fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#05050b] via-transparent to-[#05050b]" />
        </div>

        <div className="page-width relative z-10">
          <div className="section-heading">
            <div>
              <p className="kicker">04 // ENGINEERING SOLUTIONS</p>
              <h2 id="services-title">WHAT I CAN BUILD</h2>
            </div>
            <p className="section-caption">
              END-TO-END DIGITAL SYSTEMS ENGINEERED FOR PERFORMANCE & VISUAL IMPACT.
            </p>
          </div>
          <div className="services-grid">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.article
                  className="service-card"
                  key={service.title}
                  initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.04 }}
                >
                  <div className="service-card__top">
                    <span>{service.number}</span>
                    <Icon size={22} />
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.copy}</p>
                  <div className="service-detail">
                    <i /> {service.detail}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 05 — THE DEVELOPMENT JOURNEY
         ================================================================ */}
      <section
        id="journey"
        className="journey-section section-space relative overflow-hidden"
        aria-labelledby="journey-title"
      >
        {/* Cosmic Vortex Cityscape Backdrop */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.14]" aria-hidden="true">
          <Image src={cyberCityscapeImg} alt="" fill className="object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070a16] via-[#070a16]/85 to-[#070a16]/75" />
        </div>

        <div className="page-width journey-grid relative z-10">
          <div className="journey-heading">
            <p className="kicker">05 // DEVELOPMENT JOURNEY</p>
            <h2 id="journey-title">THE DEVELOPMENT JOURNEY</h2>
            <p>A continuous path from engineering foundations to complete digital products.</p>
            <div className="mt-6 inline-flex items-center gap-2 border border-cyan-400/30 bg-[#050814]/80 px-3.5 py-2 font-mono text-[10px] tracking-[0.15em] text-cyan-300">
              <Sparkles size={13} /> EVOLVING SYSTEMS TIMELINE
            </div>
          </div>

          <div className="journey-line" ref={journeyRef}>
            {/* Scroll-linked animated plasma laser beam */}
            {!reduceMotion && (
              <motion.span
                className="journey-plasma-beam"
                style={{ scaleY: beamScaleY }}
                aria-hidden="true"
              />
            )}
            {journey.map((milestone, idx) => (
              <motion.article
                className="journey-node"
                key={milestone.code}
                initial={reduceMotion ? false : { opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <span className="journey-code">{milestone.code}</span>
                <div>
                  <h3>{milestone.title}</h3>
                  <p>{milestone.copy}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 06 — ESTABLISH CONNECTION (CONTACT)
         ================================================================ */}
      <section id="contact" className="contact-section section-space" aria-labelledby="contact-title">
        <div className="page-width contact-grid">
          <motion.div
            className="contact-copy"
            initial={reduceMotion ? false : { opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
          >
            <p className="kicker">06 // ESTABLISH CONNECTION</p>
            <h2 id="contact-title">
              LET&apos;S BUILD
              <br />
              <em>SOMETHING EXTRAORDINARY.</em>
            </h2>
            <p>Open a secure channel for a project, collaboration, or new digital idea.</p>

            {/* Command Deck Visual Preview */}
            <div className="mt-6 relative h-36 max-w-md overflow-hidden border border-cyan-400/20 bg-[#050814]">
              <Image
                src={techCommandDeckImg}
                alt="Cyber communications command deck"
                fill
                sizes="440px"
                className="object-cover opacity-75"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#060916] via-transparent to-[#060916]/80" />
              <div className="absolute bottom-2.5 left-3 font-mono text-[10px] tracking-[0.14em] text-cyan-300">
                COMMS_RELAY // READY FOR TRANSMISSION
              </div>
            </div>

            <div className="social-links">
              <a href="mailto:hello@ghaith.dev" aria-label="Email Abdullah Ghaith">
                <Mail size={16} /> EMAIL
              </a>
              <a
                href="https://github.com/ghaith200"
                target="_blank"
                rel="noreferrer"
                aria-label="Abdullah Ghaith on GitHub"
              >
                GITHUB ↗
              </a>
              <a
                href="https://www.linkedin.com/in/abdullah-ghaith/"
                target="_blank"
                rel="noreferrer"
                aria-label="Abdullah Ghaith on LinkedIn"
              >
                LINKEDIN ↗
              </a>
            </div>
          </motion.div>

          <motion.div
            className="terminal-window"
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <div className="terminal-header">
              <span>
                <i />
                <i />
                <i />
              </span>
              <strong>MESSAGE_TERMINAL</strong>
              <span>ENCRYPTED</span>
            </div>
            <ContactForm />
          </motion.div>
        </div>
      </section>

      {/* Holographic Project Archive Dossier Modal */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </main>
  );
}
