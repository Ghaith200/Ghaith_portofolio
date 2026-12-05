"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import AgLogo from "./AgLogo";

const links = [
  ["HOME", "home", "/#home"],
  ["ABOUT", "about", "/#about"],
  ["EXPERTISE", "expertise", "/#expertise"],
  ["PROJECTS", "projects", "/#projects"],
  ["SERVICES", "services", "/#services"],
  ["CONTACT", "contact", "/#contact"],
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    const sections = links
      .map(([, id]) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-25% 0px -55%", threshold: [0.05, 0.25, 0.5] }
    );
    sections.forEach((section) => observer.observe(section));

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header className={`site-header ${scrolled ? "site-header--compact" : ""}`}>
      <div className="cyber-header-shell">
        <div className="page-width site-header__inner">
          {/* Brand */}
          <Link href="/" className="brand group" aria-label="Abdullah Ghaith portfolio home">
            <span className="relative flex items-center justify-center">
              <AgLogo size={36} className="transition-transform duration-300 group-hover:scale-105" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-[14px] font-semibold tracking-wide text-white">
                Abdullah Ghaith
              </span>
              <span className="font-mono text-[10px] font-normal tracking-wider text-slate-400">
                Software Engineer
              </span>
            </span>
          </Link>

          {/* Center Navigation */}
          <nav className="desktop-nav" aria-label="Main navigation">
            {links.map(([label, id, href]) => {
              const isActive = active === id;
              return (
                <Link
                  key={label}
                  href={href}
                  onClick={() => setActive(id)}
                  className={`cyber-nav-link ${isActive ? "is-active" : ""}`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="cyber-nav-pill"
                      className="cyber-nav-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right HUD Status Badge */}
          <Link href="/#contact" className="status-hud-pill" aria-label="System status online, go to contact">
            <span className="status-hud-dot" aria-hidden="true" />
            <span className="flex flex-col leading-none">
              <span className="font-mono text-[8px] tracking-[0.16em] text-slate-400">
                SYSTEM STATUS
              </span>
              <span className="font-mono text-[11px] font-bold tracking-[0.14em] text-emerald-400 mt-0.5">
                ONLINE
              </span>
            </span>
          </Link>

          {/* Mobile Menu Trigger */}
          <button
            className="menu-button"
            type="button"
            aria-expanded={open}
            aria-label="Toggle navigation"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {open && (
          <motion.nav
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
          >
            {links.map(([label, id, href]) => (
              <Link
                key={label}
                href={href}
                onClick={() => {
                  setActive(id);
                  setOpen(false);
                }}
                className={active === id ? "text-cyan-300" : ""}
              >
                <span>{label}</span>
                <span className="text-cyan-400/70">↗</span>
              </Link>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
