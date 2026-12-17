import Link from "next/link";
import { ArrowUp, CodeXml, Mail, MessageCircle } from "lucide-react";
import AgLogo from "./AgLogo";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-width site-footer__bar">
        {/* Left Brand */}
        <Link href="/" className="flex items-center gap-3 group">
          <AgLogo size={30} className="transition-transform duration-300 group-hover:scale-105" />
          <span className="font-mono text-[11px] tracking-[0.1em] text-slate-300">
            <strong className="text-white font-semibold">Abdullah Ghaith</strong>{" "}
            <span className="text-cyan-400/70">{"//"}</span> Software Engineer
          </span>
        </Link>

        {/* Center Social Dock */}
        <div className="footer-social-dock" aria-label="Social links">
          <a
            href="https://github.com/ghaith200"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            title="GitHub"
          >
            <CodeXml size={16} />
          </a>
          <a
            href="https://www.linkedin.com/in/abdullah-ghaith/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <span className="font-sans text-sm font-bold tracking-[-0.08em]">in</span>
          </a>
          <a href="#contact" aria-label="Direct Message" title="Direct Message">
            <MessageCircle size={16} />
          </a>
          <a href="mailto:abdullahghiath2003@gmail.com" aria-label="Email" title="Email">
            <Mail size={16} />
          </a>
          <a href="#page-content" aria-label="Back to top" title="Back to top">
            <ArrowUp size={16} />
          </a>
        </div>

        {/* Right Telemetry + Copyright */}
        <div className="flex flex-wrap items-center gap-4 font-mono text-[10px] tracking-[0.12em]">
          <span className="inline-flex items-center gap-2 text-emerald-400">
            <span className="status-hud-dot" aria-hidden="true" />
            ALL SYSTEMS OPERATIONAL
          </span>
          <span className="text-slate-600 hidden sm:inline">{"///////"}</span>
          <span className="text-slate-400">© 2026 Abdullah Ghaith. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
