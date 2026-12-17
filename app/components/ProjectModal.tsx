"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Cpu, Layers, ShieldCheck, X } from "lucide-react";

export interface CyberProject {
  number: string;
  title: string;
  category: string;
  shortCategory: string;
  description: string;
  architecture: string;
  impact: string;
  image: StaticImageData;
  className: string;
  accent: string;
  tags: string[];
  liveUrl?: string;
  statusLabel?: string;
  highlights?: string[];
}

interface ProjectModalProps {
  project: CyberProject | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6 bg-[#03040a]/82 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="archive-modal-title"
        >
          <motion.div
            className="cyber-hud-card relative w-full max-w-3xl overflow-hidden border border-cyan-400/35 bg-[#080b18]/95 shadow-[0_0_75px_rgba(0,229,255,0.18)]"
            style={{ "--card-accent": project.accent } as React.CSSProperties}
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top HUD bar */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 bg-[#050711]/90">
              <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.16em]">
                <span className="inline-block h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#00e5ff]" />
                <span className="text-cyan-300">{project.number}</span>
                <span className="text-slate-500">{"//"}</span>
                <span className="text-slate-300 uppercase">{project.category}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-8 w-8 items-center justify-center border border-white/15 bg-white/5 text-slate-300 transition hover:border-cyan-400 hover:text-cyan-300 cursor-pointer"
                aria-label="Close project archive"
              >
                <X size={16} />
              </button>
            </div>

            {/* Hero Preview */}
            <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-[#05060f]">
              <Image
                src={project.image}
                alt={`${project.title} showcase`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 768px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080b18] via-[#080b18]/25 to-transparent" />
              <div className="cyber-scan-overlay" aria-hidden="true" />
              <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.2em] text-cyan-300 uppercase mb-1">
                    HOLOGRAPHIC ARCHIVE DOSSIER
                  </p>
                  <h3 id="archive-modal-title" className="font-display text-2xl sm:text-4xl font-black tracking-tight text-white">
                    {project.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-cyan-400/30 bg-[#050814]/80 px-2.5 py-1 font-mono text-[10px] tracking-wider text-cyan-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Details */}
            <div className="grid gap-5 p-6 sm:grid-cols-3">
              <div className="sm:col-span-3">
                <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                  {project.description}
                </p>
                {project.highlights && project.highlights.length > 0 && (
                  <ul className="mt-3 grid gap-1.5 sm:grid-cols-2">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-slate-300"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="border border-white/10 bg-[#050814]/70 p-4">
                <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-cyan-300 mb-2">
                  <Cpu size={14} /> ARCHITECTURE
                </div>
                <p className="text-xs leading-relaxed text-slate-400">{project.architecture}</p>
              </div>
              <div className="border border-white/10 bg-[#050814]/70 p-4">
                <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-violet-300 mb-2">
                  <Layers size={14} /> SYSTEM FOCUS
                </div>
                <p className="text-xs leading-relaxed text-slate-400">{project.impact}</p>
              </div>
              <div className="border border-white/10 bg-[#050814]/70 p-4 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-lime-300 mb-2">
                    <ShieldCheck size={14} /> STATUS
                  </div>
                  <p className="text-xs text-slate-300">
                    {project.statusLabel ?? "Verified Portfolio Archive"}
                  </p>
                </div>
                <div className="mt-4 flex flex-col gap-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-between border border-emerald-400/50 bg-emerald-400/15 px-3 py-2 font-mono text-[10px] font-bold tracking-[0.12em] text-emerald-300 transition hover:bg-emerald-400 hover:text-[#05060f]"
                    >
                      VISIT LIVE WEBSITE <ArrowUpRight size={14} />
                    </a>
                  )}
                  <a
                    href="#contact"
                    onClick={onClose}
                    className="inline-flex items-center justify-between border border-cyan-400/50 bg-cyan-400/10 px-3 py-2 font-mono text-[10px] font-bold tracking-[0.12em] text-cyan-300 transition hover:bg-cyan-400 hover:text-[#05060f]"
                  >
                    DISCUSS SIMILAR BUILD <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
