import React from "react";

export type TechIconId =
  | "flutter"
  | "react"
  | "nodejs"
  | "figma"
  | "docker"
  | "github"
  | "unity"
  | "more";

interface TechIconItem {
  id: TechIconId;
  name: string;
  accent: string;
  targetCategory?: string;
}

export const TECH_DOCK_ITEMS: TechIconItem[] = [
  { id: "flutter", name: "Flutter", accent: "#38bdf8", targetCategory: "01" },
  { id: "react", name: "React", accent: "#00e5ff", targetCategory: "02" },
  { id: "nodejs", name: "Node.js", accent: "#84cc16", targetCategory: "03" },
  { id: "figma", name: "Figma", accent: "#f43f5e", targetCategory: "04" },
  { id: "docker", name: "Docker", accent: "#38bdf8", targetCategory: "05" },
  { id: "github", name: "GitHub", accent: "#e2e8f0", targetCategory: "05" },
  { id: "unity", name: "Unity", accent: "#c084fc", targetCategory: "06" },
  { id: "more", name: "Explore All", accent: "#00e5ff" },
];

export function TechGlyph({ id }: { id: TechIconId }) {
  switch (id) {
    case "flutter":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
          <path d="M14.3 2L4 12.3l3.2 3.2L20.7 2h-6.4z" fill="#54c5f8" />
          <path d="M14.3 11.4l-5.5 5.5 3.2 3.2 8.7-8.7h-6.4z" fill="#29b6f6" />
          <path d="M12 20.1l2.3 2.3h6.4l-5.5-5.5-3.2 3.2z" fill="#01579b" />
          <path d="M8.8 16.9l3.2-3.2 3.2 3.2-3.2 3.2-3.2-3.2z" fill="#0277bd" />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#00e5ff" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.7" stroke="#00e5ff" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.7" transform="rotate(60 12 12)" stroke="#00e5ff" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.7" transform="rotate(120 12 12)" stroke="#00e5ff" strokeWidth="1.4" />
        </svg>
      );
    case "nodejs":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
          <path
            d="M12 2.2L20.5 7.1v9.8L12 21.8 3.5 16.9V7.1L12 2.2z"
            stroke="#84cc16"
            strokeWidth="1.6"
            fill="rgba(132,204,22,0.12)"
          />
          <text x="12" y="14.5" textAnchor="middle" fill="#a3e635" fontSize="7.2" fontWeight="800" fontFamily="monospace">
            JS
          </text>
        </svg>
      );
    case "figma":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
          <path d="M9 3a3 3 0 100 6h3V3H9z" fill="#f24e1e" />
          <path d="M12 3v6h3a3 3 0 100-6h-3z" fill="#ff7262" />
          <path d="M9 9a3 3 0 100 6h3V9H9z" fill="#a259ff" />
          <path d="M12 12a3 3 0 116 0 3 3 0 01-6 0z" fill="#1abcfe" />
          <path d="M9 15a3 3 0 103 3v-3H9z" fill="#0acf83" />
        </svg>
      );
    case "docker":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
          <rect x="6" y="9.5" width="2.6" height="2.4" rx="0.4" fill="#38bdf8" />
          <rect x="9.3" y="9.5" width="2.6" height="2.4" rx="0.4" fill="#38bdf8" />
          <rect x="12.6" y="9.5" width="2.6" height="2.4" rx="0.4" fill="#38bdf8" />
          <rect x="9.3" y="6.4" width="2.6" height="2.4" rx="0.4" fill="#38bdf8" />
          <rect x="12.6" y="6.4" width="2.6" height="2.4" rx="0.4" fill="#38bdf8" />
          <path
            d="M3 13c0 3.8 3.1 6.5 8.2 6.5 5.4 0 8.8-2.8 9.6-6.9.7-.2 1.5-.8 1.7-1.6-.8-.4-1.8-.3-2.5.1-.3-.8-.9-1.4-1.6-1.8-.4.8-.4 1.9 0 2.7H3z"
            fill="#0ea5e9"
          />
        </svg>
      );
    case "github":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="#e2e8f0" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.475 2 2 6.475 2 12c0 4.425 2.863 8.163 6.838 9.488.5.087.687-.213.687-.475 0-.238-.012-1.025-.012-1.863-2.513.463-3.163-.612-3.363-1.175-.112-.287-.6-1.175-1.025-1.412-.35-.188-.85-.65-.012-.663.787-.012 1.35.725 1.537 1.025.9 1.512 2.338 1.088 2.913.825.087-.65.35-1.087.637-1.337-2.225-.25-4.55-1.113-4.55-4.938 0-1.087.388-1.987 1.025-2.687-.1-.25-.45-1.275.1-2.65 0 0 .838-.263 2.75 1.025A9.41 9.41 0 0112 6.838c.85 0 1.7.112 2.5.337 1.912-1.3 2.75-1.025 2.75-1.025.55 1.375.2 2.4.1 2.65.637.7 1.025 1.588 1.025 2.687 0 3.838-2.338 4.688-4.562 4.938.362.312.675.912.675 1.85 0 1.337-.013 2.412-.013 2.75 0 .262.188.575.688.475A10.013 10.013 0 0022 12c0-5.525-4.475-10-10-10z"
          />
        </svg>
      );
    case "unity":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
          <path d="M12 2.5l7.8 4.5v9L12 20.5 4.2 16V7L12 2.5z" stroke="#e2e8f0" strokeWidth="1.6" />
          <path d="M12 2.5V11.5m0 0l7.8 4.5M12 11.5L4.2 16" stroke="#a855f7" strokeWidth="1.6" />
          <circle cx="12" cy="11.5" r="2.2" fill="#00e5ff" />
        </svg>
      );
    case "more":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="rgba(148,163,184,0.45)" strokeWidth="1.4" />
          <path d="M12 8v8M8 12h8" stroke="#e2e8f0" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
  }
}
