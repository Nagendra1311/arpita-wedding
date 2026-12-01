"use client";

import React, { useEffect, useRef } from "react";

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  alpha: number;
  decay: number;
  size: number;
  trail: { x: number; y: number }[];
}

interface Rocket {
  x: number;
  y: number;
  targetY: number;
  vy: number;
  color: string;
}

const MAX_SPARKS = 140;

export function DiwaliCrackers() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let isInView = true;

    const setCanvasSize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = rect.width || window.innerWidth || 800;
      const h = rect.height || 700;

      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return { w, h };
    };

    let { w, h } = setCanvasSize();

    const handleResize = () => {
      ({ w, h } = setCanvasSize());
    };

    window.addEventListener("resize", handleResize);

    const observer = new IntersectionObserver(
      (entries) => {
        isInView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const sparks: Spark[] = [];
    const rockets: Rocket[] = [];

    const festiveColors = [
      "#FFD700", // Bright Gold
      "#FF6D00", // Vibrant Saffron / Marigold
      "#FF1744", // Royal Festive Crimson
      "#FFF176", // Lemon Sparkler
      "#00E676", // Emerald Anar Green
      "#E040FB", // Festive Magenta
      "#FFFFFF", // Diamond White Spark
    ];

    const pushSpark = (spark: Spark) => {
      if (sparks.length >= MAX_SPARKS) {
        sparks.shift();
      }
      sparks.push(spark);
    };

    const explode = (ex: number, ey: number, baseColor?: string) => {
      const count = Math.floor(Math.random() * 14) + 32;
      const chosenColor = baseColor || festiveColors[Math.floor(Math.random() * festiveColors.length)];

      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 4.2 + 1.2;
        const color = Math.random() > 0.35 ? chosenColor : "#FFFFFF";

        pushSpark({
          x: ex,
          y: ey,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color,
          alpha: 1,
          decay: Math.random() * 0.018 + 0.016,
          size: Math.random() * 2.5 + 1.2,
          trail: [],
        });
      }
    };

    const launchRocket = () => {
      const startX = Math.random() * (w * 0.8) + w * 0.1;
      const startY = h - 10;
      const targetY = Math.random() * (h * 0.5) + 40;
      const color = festiveColors[Math.floor(Math.random() * festiveColors.length)];

      rockets.push({
        x: startX,
        y: startY,
        targetY,
        vy: -(Math.random() * 3 + 6.5),
        color,
      });
    };

    const emitAnarSparks = () => {
      const emitSide = (x: number, color: string) => {
        const angle = -Math.PI / 2 + (Math.random() * 0.7 - 0.35);
        const speed = Math.random() * 4 + 2;
        pushSpark({
          x,
          y: h - 15,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color: Math.random() > 0.5 ? color : "#FFFFFF",
          alpha: 0.9,
          decay: 0.038,
          size: Math.random() * 2 + 1,
          trail: [],
        });
      };

      emitSide(Math.random() * 40 + 20, "#FFD700");
      emitSide(w - (Math.random() * 40 + 20), "#FFA000");
    };

    explode(w * 0.25, h * 0.25, "#FFD700");
    explode(w * 0.75, h * 0.3, "#FF1744");

    let lastRocketTime = Date.now();
    let lastDirectBurstTime = Date.now();

    const render = () => {
      if (!isInView || document.hidden) {
        animId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, w, h);
      const now = Date.now();

      if (now - lastRocketTime > 1400) {
        launchRocket();
        lastRocketTime = now;
      }

      if (now - lastDirectBurstTime > 2100) {
        explode(
          Math.random() * (w * 0.8) + w * 0.1,
          Math.random() * (h * 0.45) + 50
        );
        lastDirectBurstTime = now;
      }

      emitAnarSparks();

      for (let r = rockets.length - 1; r >= 0; r--) {
        const rock = rockets[r];
        rock.y += rock.vy;

        // Glow halo without costly shadowBlur
        ctx.globalAlpha = 0.35;
        ctx.beginPath();
        ctx.arc(rock.x, rock.y, 6, 0, Math.PI * 2);
        ctx.fillStyle = rock.color;
        ctx.fill();

        ctx.globalAlpha = 1;
        ctx.beginPath();
        ctx.arc(rock.x, rock.y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = "#FFFFFF";
        ctx.fill();

        if (Math.random() > 0.35) {
          pushSpark({
            x: rock.x + (Math.random() * 4 - 2),
            y: rock.y + (Math.random() * 4 + 2),
            vx: (Math.random() - 0.5) * 1.5,
            vy: Math.random() * 1.5 + 0.5,
            color: "#FFD700",
            alpha: 0.8,
            decay: 0.05,
            size: 1.5,
            trail: [],
          });
        }

        if (rock.y <= rock.targetY || rock.vy >= 0) {
          explode(rock.x, rock.y, rock.color);
          rockets.splice(r, 1);
        }
      }

      for (let s = sparks.length - 1; s >= 0; s--) {
        const sp = sparks[s];
        sp.trail.push({ x: sp.x, y: sp.y });
        if (sp.trail.length > 4) sp.trail.shift();

        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vy += 0.07;
        sp.vx *= 0.98;
        sp.alpha -= sp.decay;

        if (sp.alpha <= 0) {
          sparks.splice(s, 1);
          continue;
        }

        const safeAlpha = Math.max(0, sp.alpha);

        if (sp.trail.length > 1) {
          ctx.globalAlpha = safeAlpha * 0.7;
          ctx.beginPath();
          ctx.moveTo(sp.trail[0].x, sp.trail[0].y);
          for (let t = 1; t < sp.trail.length; t++) {
            ctx.lineTo(sp.trail[t].x, sp.trail[t].y);
          }
          ctx.strokeStyle = sp.color;
          ctx.lineWidth = sp.size * 0.7;
          ctx.stroke();
        }

        // Soft outer glow + crisp core
        ctx.globalAlpha = safeAlpha * 0.3;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size * 2.1, 0, Math.PI * 2);
        ctx.fillStyle = sp.color;
        ctx.fill();

        ctx.globalAlpha = safeAlpha;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
        ctx.fillStyle = sp.color;
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-20 w-full h-full"
      style={{ pointerEvents: "none" }}
      aria-hidden="true"
    />
  );
}
