"use client";

import React, { useEffect, useRef } from "react";

interface Petal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  rotSpeed: number;
  flipPhase: number;
  flipSpeed: number;
  swayPhase: number;
  swaySpeed: number;
  alpha: number;
  life: number;
  maxLife: number;
  imgIndex: number;
  depth: number;
}

const PETAL_COLORS = [
  { fill: "#7F1D3A", hi: "#BE123C" }, // Royal Burgundy
  { fill: "#E88AA0", hi: "#FDA4AF" }, // Blush Pink
  { fill: "#D4AF37", hi: "#FDE68A" }, // Champagne Gold Petal
  { fill: "#9F1239", hi: "#F43F5E" }, // Deep Rose
];

function createPetalImages(): HTMLImageElement[] {
  return PETAL_COLORS.map(({ fill, hi }) => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><defs><radialGradient id="rg" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="${hi}"/><stop offset="100%" stop-color="${fill}"/></radialGradient></defs><path d="M20 4 C29 6 35 15 32 26 C29 34 21 37 14 33 C7 28 7 16 13 8 C15 5 17.5 4 20 4 Z" fill="url(#rg)" opacity="0.92"/><path d="M18 8 C17 16 18 24 16 31" stroke="rgba(255,248,230,0.22)" stroke-width="1" fill="none"/></svg>`;
    const img = new Image();
    img.src = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
    return img;
  });
}

/**
 * Timed, romantic rose-petal shower triggered during initial reveal and key celebratory chapters.
 * Petals stay cleanly along left/right framing edges away from couple faces and fade naturally.
 */
export function RosePetals() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const petalImgs = createPetalImages();
    let width = window.innerWidth;
    let height = window.innerHeight;
    let isMobile = width < 768;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      isMobile = width < 768;
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.4 : 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const petals: Petal[] = [];
    let lastTime = performance.now();
    let animId = 0;

    const spawnBurst = (countDesktop: number) => {
      if (document.hidden) return;
      const count = isMobile ? Math.max(5, Math.round(countDesktop * 0.55)) : countDesktop;

      for (let i = 0; i < count; i++) {
        // Keep petals along outer margins away from center couple faces
        const onLeft = i % 2 === 0;
        const x = isMobile
          ? onLeft
            ? width * (0.04 + Math.random() * 0.16)
            : width * (0.8 + Math.random() * 0.16)
          : onLeft
          ? width * (0.04 + Math.random() * 0.24)
          : width * (0.72 + Math.random() * 0.24);

        const depth = 0.65 + Math.random() * 0.65;
        petals.push({
          x,
          y: -25 - Math.random() * (height * 0.25),
          vx: (Math.random() - 0.5) * 18,
          vy: (34 + Math.random() * 28) * depth,
          size: (isMobile ? 12 : 16) * depth,
          rot: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 1.4,
          flipPhase: Math.random() * Math.PI * 2,
          flipSpeed: 1.8 + Math.random() * 1.6,
          swayPhase: Math.random() * Math.PI * 2,
          swaySpeed: 1.1 + Math.random() * 0.9,
          alpha: 0,
          life: 0,
          maxLife: 6.2 + Math.random() * 2.4, // Bounded duration, then stops cleanly
          imgIndex: Math.floor(Math.random() * petalImgs.length),
          depth,
        });
      }

      if (!animId) {
        lastTime = performance.now();
        animId = requestAnimationFrame(render);
      }
    };

    const handleTrigger = (ev: Event) => {
      const detail = (ev as CustomEvent<{ count?: number }>).detail;
      spawnBurst(detail?.count ?? 14);
    };
    window.addEventListener("royal:rose-petals", handleTrigger);

    const render = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (document.hidden) {
        animId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      for (let i = petals.length - 1; i >= 0; i--) {
        const p = petals[i];
        p.life += dt;

        if (p.life >= p.maxLife || p.y > height + 40) {
          petals.splice(i, 1);
          continue;
        }

        const norm = p.life / p.maxLife;
        // Fade in quickly over 0.6s, stay luminous, fade out gently over last 1.6s
        p.alpha =
          norm < 0.1
            ? norm / 0.1
            : norm > 0.72
            ? Math.max(0, 1 - (norm - 0.72) / 0.28)
            : 1;

        const windDrift = Math.sin(p.life * p.swaySpeed + p.swayPhase) * 26 * p.depth;
        p.x += (p.vx + windDrift) * dt;
        p.y += p.vy * dt;
        p.rot += p.rotSpeed * dt;
        p.flipPhase += p.flipSpeed * dt;

        const img = petalImgs[p.imgIndex];
        if (!img.complete) continue;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(1, 0.52 + 0.48 * Math.cos(p.flipPhase));
        ctx.globalAlpha = p.alpha * (0.48 + 0.35 * (p.depth - 0.65));
        ctx.drawImage(img, -p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
      }

      if (petals.length > 0) {
        animId = requestAnimationFrame(render);
      } else {
        animId = 0;
        ctx.clearRect(0, 0, width, height);
      }
    };

    return () => {
      if (animId) cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("royal:rose-petals", handleTrigger);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[15] h-full w-full"
      aria-hidden="true"
    />
  );
}
