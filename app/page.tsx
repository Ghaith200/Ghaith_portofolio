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
  CodeXml,
  Layers,
  Mail,
  MapPin,
  Palette,
  Phone,
  Send,
  Smartphone,
  Sparkles,
  Terminal,
  Workflow,
} from "lucide-react";

import heroCyberworld from "./assets/hero.png";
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
    items: ["Flutter", "Dart", "Android SDK", "Cross-Platform (iOS & Android)", "Responsive UI", "Animations"],
  },
  {
    number: "02",
    label: "State & Architecture",
    accent: "#8b5cf6",
    icon: Layers,
    items: ["BLoC", "Cubit", "Riverpod", "Clean Architecture", "MVC", "OOP", "Design Patterns", "SOLID", "Dependency Injection"],
  },
  {
    number: "03",
    label: "Backend, APIs & Storage",
    accent: "#38bdf8",
    icon: Braces,
    items: ["REST APIs", "Dio", "Firebase", "Firebase Auth", "Realtime Database", "JSON", "Hive", "Shared Preferences"],
  },
  {
    number: "04",
    label: "Maps & Integrations",
    accent: "#ff2d95",
    icon: MapPin,
    items: ["GoRouter", "Google Maps", "Google Places", "Location Services", "Route & Distance", "Paymob", "Fawaterk", "Zoom Integration"],
  },
  {
    number: "05",
    label: "Web & Frontend",
    accent: "#a855f7",
    icon: CodeXml,
    items: ["React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    number: "06",
    label: "Product & UI/UX",
    accent: "#b6ff00",
    icon: Palette,
    items: ["Localization", "Dark/Light Mode", "Notifications", "Performance Optimization", "Mobile UI/UX", "Git & GitHub"],
  },
];

const projects: CyberProject[] = [
  {
    number: "ARCHIVE 01",
    title: "SUPER DRIVE",
    category: "Production Ride-Hailing App · Google Play & Apple Store",
    shortCategory: "Ride-Hailing App",
    description:
      "Production ride-hailing platform similar to Uber/inDrive, supporting complete passenger and driver workflows from pickup selection to trip completion.",
    architecture: "Flutter, Riverpod, Google Maps & Places, Firebase, REST APIs, and Paymob in-app payments.",
    impact: "Real-time driver tracking, route visualization, distance calculation, driver-offer bidding, wallet, and Dark/Light Mode.",
    highlights: [
      "Complete ride-booking lifecycle with pickup/destination selection and driver-offer workflow",
      "Real-time driver tracking, route visualization, and distance calculation via Google Maps & Places",
      "In-app payments via Paymob alongside Firebase Auth, Realtime updates, and notifications",
      "User profiles, wallet, saved locations, ride history, localization, and Dark/Light Mode",
    ],
    statusLabel: "Production App · Google Play & Apple Store",
    image: superDriveImg,
    className: "project-card--wide project-card--cyan",
    accent: "#00e5ff",
    tags: ["Flutter", "Riverpod", "Google Maps", "Firebase", "Paymob"],
  },
  {
    number: "ARCHIVE 02",
    title: "GREEN CAR",
    category: "Car Wash Booking App · Google Play & Apple Store (SERV5)",
    shortCategory: "Car Wash App",
    description:
      "Production mobile application for booking car wash services with dynamic service selection, saved addresses, and seamless in-app checkout.",
    architecture: "Flutter & Dart structured with BLoC state management, GoRouter navigation, REST APIs, and Local Storage.",
    impact: "Smooth custom animations, multi-language localization, Dark/Light Mode, and reliable booking workflows.",
    highlights: [
      "Complete car wash booking workflow with dynamic service selection",
      "Address management allowing users to save and manage booking locations",
      "Integrated in-app payment functionality for completing bookings",
      "Custom animations, localization, Dark/Light Mode, BLoC, and GoRouter",
    ],
    statusLabel: "Production App · Google Play & Apple Store",
    image: greenCarImg,
    className: "project-card--lime",
    accent: "#b6ff00",
    tags: ["Flutter", "BLoC", "REST APIs", "GoRouter"],
  },
  {
    number: "ARCHIVE 03",
    title: "AXIVO",
    category: "Software Company Website · Live Web",
    shortCategory: "Software Company",
    description:
      "Official web platform for Axivo, a software engineering company delivering scalable web, mobile, and custom digital systems.",
    architecture: "Next.js, React, TypeScript, responsive layout architecture, and modern brand UI.",
    impact: "High-converting digital presence presenting software services, engineering capabilities, and client onboarding.",
    liveUrl: "https://axivo.dev/",
    statusLabel: "Live Website · axivo.dev",
    image: axivoImg,
    className: "project-card--blue",
    accent: "#3867ff",
    tags: ["Next.js", "Web", "Software Company"],
  },
  {
    number: "ARCHIVE 04",
    title: "MISTRI",
    category: "Industrial & Factory Website · Live Web",
    shortCategory: "Industrial Factory",
    description:
      "Industrial engineering and heavy civil construction web platform showcasing factory operations, capabilities, and large-scale engineering projects.",
    architecture: "Next.js, responsive grid systems, high-contrast industrial UI, and Vercel edge deployment.",
    impact: "Clear presentation of industrial services, heavy construction expertise, and B2B project inquiries.",
    liveUrl: "https://mistri-industerial-factory.vercel.app/",
    statusLabel: "Live Website · Vercel",
    image: techBuilderzImg,
    className: "project-card--magenta",
    accent: "#ff2d95",
    tags: ["Next.js", "Industrial", "Web Engineering"],
  },
  {
    number: "ARCHIVE 05",
    title: "MY CHIEF",
    category: "Restaurant & Dining Website · Live Web",
    shortCategory: "Restaurant Web",
    description:
      "Modern restaurant web experience crafted to highlight signature menus, culinary atmosphere, and effortless customer engagement.",
    architecture: "Next.js, React, responsive visual storytelling, and Vercel deployment.",
    impact: "Inviting digital storefront designed for fast browsing across mobile and desktop devices.",
    liveUrl: "https://my-chef-restaurant.vercel.app/",
    statusLabel: "Live Website · Vercel",
    image: auraPlusImg,
    className: "project-card--purple",
    accent: "#a855f7",
    tags: ["Next.js", "Restaurant", "UI/UX"],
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
    code: "JAN 2026 – PRESENT",
    title: "Co-Founder & Flutter Developer · SUPER DRIVE",
    copy: "Co-founded and led Flutter & Riverpod development for a ride-hailing platform, integrating Google Maps, Firebase, REST APIs, Paymob, and real-time trip tracking.",
  },
  {
    code: "APR 2025 – DEC 2025",
    title: "Flutter Developer · Meta4Tech (Remote)",
    copy: "Built cross-platform Flutter apps for business and educational platforms using BLoC/Cubit, Clean Architecture, REST APIs, Firebase, payment gateways, and Zoom integration.",
  },
  {
    code: "OCT 2024 – DEC 2024",
    title: "Software Developer Intern · Serv5 (On-site)",
    copy: "Developed Android and iOS mobile features with Flutter and Dart, contributing UI implementation, bug fixes, testing, and iterative delivery.",
  },
  {
    code: "SEPT 2025",
    title: "B.Sc. Software Engineering · Mansoura University",
    copy: "Bachelor of Computer and Information Sciences – Software Engineering, Faculty of Computers and Information Sciences, Mansoura University.",
  },
];

const telemetryMeters = [
  { label: "FLUTTER, DART & STATE (BLoC / RIVERPOD)", value: 96, color: "#00e5ff" },
  { label: "REST APIs, FIREBASE & PAYMENTS", value: 94, color: "#a855f7" },
  { label: "WEB ENGINEERING (NEXT.JS / REACT)", value: 92, color: "#3867ff" },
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
              I&apos;m <strong className="text-white font-semibold">Abdullah Ibrahim Ghaith</strong>, a
              Flutter Developer &amp; Software Engineering graduate building cross-platform mobile
              applications, REST API &amp; Firebase systems, and modern web platforms.
            </p>

            <p className="cyber-hero__specialties">
              <span className="text-violet-400">FLUTTER &amp; DART</span>{" "}
              <span className="text-slate-600">{"//"}</span>{" "}
              <span className="text-sky-400">FIREBASE &amp; REST APIs</span>{" "}
              <span className="text-slate-600">{"//"}</span>{" "}
              <span className="text-cyan-300">WEB ENGINEERING</span>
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
                <dd className="text-cyan-300">ABDULLAH IBRAHIM GHAITH</dd>
              </div>
              <div>
                <dt>SPECIALIZATION:</dt>
                <dd className="text-sky-300">FLUTTER &amp; SOFTWARE ENG</dd>
              </div>
              <div>
                <dt>CURRENT MODE:</dt>
                <dd className="text-violet-300 inline-flex items-center gap-1.5">
                  CO-FOUNDER @ SUPER DRIVE
                  <span className="cyber-cursor-blink" aria-hidden="true" />
                </dd>
              </div>
            </dl>
            <div className="cyber-identity-hud__footer">
              <span>MANSOURA / CAIRO, EGYPT</span>
              <span className="text-cyan-400">REMOTE &amp; GCC HOURS</span>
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
              Motivated <strong className="text-white font-medium">Flutter Developer</strong> and
              Software Engineering graduate (Mansoura University, Sept 2025) with hands-on
              experience building cross-platform mobile applications for Android and iOS from
              concept to production deployment.
            </p>
            <p>
              Experienced in implementing responsive UIs, integrating REST APIs and Firebase
              services, managing complex state with BLoC/Cubit/Riverpod, and shipping clean
              architecture with maps, payment gateways, localization, and modern web platforms.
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
                <span>EDUCATION</span>
                <strong>B.SC. SOFTWARE ENG · 2025</strong>
              </div>
              <div>
                <span>AVAILABILITY</span>
                <strong>REMOTE &amp; GCC HOURS</strong>
              </div>
              <div>
                <span>LANGUAGES</span>
                <strong>ARABIC (NATIVE) · ENGLISH</strong>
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
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="project-tags">
                      {project.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 border border-emerald-400/40 bg-emerald-400/10 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.12em] text-emerald-300 transition hover:bg-emerald-400 hover:text-[#05060f]"
                      >
                        LIVE SITE <ArrowUpRight size={12} />
                      </a>
                    )}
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
            <p className="kicker">05 // EXPERIENCE &amp; EDUCATION</p>
            <h2 id="journey-title">EXPERIENCE &amp; JOURNEY</h2>
            <p>
              Hands-on product engineering across ride-hailing startups, remote teams, and
              software engineering foundations.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 border border-cyan-400/30 bg-[#050814]/80 px-3.5 py-2 font-mono text-[10px] tracking-[0.15em] text-cyan-300">
              <Sparkles size={13} /> MANSOURA UNIVERSITY · B.SC. 2025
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
              <a href="mailto:abdullahghiath2003@gmail.com" aria-label="Email Abdullah Ghaith">
                <Mail size={16} /> EMAIL
              </a>
              <a href="tel:+201018964256" aria-label="Call Abdullah Ghaith">
                <Phone size={16} /> +20 101 896 4256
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
