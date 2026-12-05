"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  pulseSpeed: number;
  phase: number;
}

interface DataStreak {
  x: number;
  y: number;
  len: number;
  speed: number;
  color: string;
  alpha: number;
}

/**
 * Ambient cyberworld canvas overlay: drifting cosmic energy particles,
 * subtle constellation links near cursor, and diagonal orbital data streaks.
 */
export default function CyberCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const palette = ["#00e5ff", "#8b5cf6", "#3867ff", "#c084fc", "#22d3ee"];
    const pointer = { x: -9999, y: -9999 };

    const count = Math.min(72, Math.max(28, Math.floor((width * height) / 26000)));
    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -0.12 - Math.random() * 0.26,
      size: 1 + Math.random() * 1.9,
      color: palette[Math.floor(Math.random() * palette.length)],
      alpha: 0.25 + Math.random() * 0.55,
      pulseSpeed: 0.01 + Math.random() * 0.025,
      phase: Math.random() * Math.PI * 2,
    }));

    const streaks: DataStreak[] = Array.from({ length: 6 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      len: 40 + Math.random() * 90,
      speed: 2.2 + Math.random() * 2.6,
      color: Math.random() > 0.5 ? "#00e5ff" : "#a855f7",
      alpha: 0.14 + Math.random() * 0.22,
    }));

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };

    const onPointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);

    let tick = 0;
    const render = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      // Diagonal cyber energy streaks
      for (const s of streaks) {
        s.x += s.speed;
        s.y += s.speed * 0.38;
        if (s.x > width + s.len || s.y > height + s.len) {
          s.x = -s.len - Math.random() * 120;
          s.y = Math.random() * height * 0.6;
        }
        const grad = ctx.createLinearGradient(s.x - s.len, s.y - s.len * 0.38, s.x, s.y);
        grad.addColorStop(0, "transparent");
        grad.addColorStop(1, s.color);
        ctx.save();
        ctx.globalAlpha = s.alpha;
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(s.x - s.len, s.y - s.len * 0.38);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();
        ctx.restore();
      }

      // Floating cosmic motes + cursor neural links
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.y < -12) p.y = height + 12;
        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;

        const dx = pointer.x - p.x;
        const dy = pointer.y - p.y;
        const dist = Math.hypot(dx, dy);

        if (dist < 150) {
          ctx.save();
          ctx.globalAlpha = (1 - dist / 150) * 0.28;
          ctx.strokeStyle = "#00e5ff";
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
          ctx.restore();
        }

        const glowAlpha = p.alpha * (0.65 + 0.35 * Math.sin(tick * p.pulseSpeed + p.phase));
        ctx.save();
        ctx.globalAlpha = glowAlpha;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [reduceMotion]);

  if (reduceMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[2] opacity-80"
    />
  );
}
