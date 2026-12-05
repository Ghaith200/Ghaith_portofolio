"use client";

import { useId } from "react";

interface AgLogoProps {
  className?: string;
  size?: number;
}

/**
 * Stylized futuristic AG monogram matching the cyberworld HUD aesthetic.
 */
export default function AgLogo({ className = "", size = 38 }: AgLogoProps) {
  const gradId = useId();
  const glowId = useId();

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="4" y1="40" x2="60" y2="8" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#a855f7" />
          <stop offset="50%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#00e5ff" />
        </linearGradient>
        <filter id={glowId} x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="2.2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g filter={`url(#${glowId})`}>
        {/* Stylized sharp A */}
        <path
          d="M5 40L20.5 8H28.5L35 40H27.2L25.9 33H15.2L12.1 40H5ZM18 26.8H24.8L23.4 17.4L18 26.8Z"
          fill={`url(#${gradId})`}
        />
        {/* Stylized cyber G */}
        <path
          d="M57 14.5L51.5 18.8C49.7 15.8 46.8 14.2 43.3 14.2C37.8 14.2 34.4 18.2 34.4 24C34.4 30 37.9 34 43.6 34C47.7 34 50.6 32.1 51.9 28.4H42.8V22.4H59.2V25.5C59.2 35.1 52.8 40.6 43.5 40.6C33.6 40.6 27 33.8 27 24C27 14.2 33.7 7.4 43.6 7.4C49.8 7.4 54.6 10.1 57 14.5Z"
          fill={`url(#${gradId})`}
        />
      </g>
    </svg>
  );
}
