"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Deterministic subtle stationary star coordinates (avoid hydration mismatch & flickering)
const STATIC_STARS = [
  { x: "8%", y: "9%", size: 1.5, op: 0.45 },
  { x: "16%", y: "18%", size: 1, op: 0.3 },
  { x: "23%", y: "6%", size: 1.5, op: 0.5 },
  { x: "34%", y: "14%", size: 1, op: 0.35 },
  { x: "42%", y: "8%", size: 1.5, op: 0.4 },
  { x: "52%", y: "11%", size: 1, op: 0.32 },
  { x: "61%", y: "6%", size: 1.5, op: 0.48 },
  { x: "70%", y: "15%", size: 1, op: 0.35 },
  { x: "78%", y: "8%", size: 1.5, op: 0.45 },
  { x: "87%", y: "13%", size: 1, op: 0.36 },
  { x: "93%", y: "7%", size: 1.5, op: 0.5 },
  { x: "12%", y: "27%", size: 1, op: 0.25 },
  { x: "47%", y: "22%", size: 1, op: 0.28 },
  { x: "84%", y: "25%", size: 1, op: 0.3 },
  { x: "6%", y: "36%", size: 1.2, op: 0.24 },
  { x: "92%", y: "33%", size: 1.2, op: 0.26 },
];

/**
 * Multilayered 3D nighttime Rajasthani palace environment:
 * Layer 1 (z-1): Deep plum sky, moonlight radial bloom, subtle stationary stars
 * Layer 2 (z-2): Distant misty Aravalli mountain ridge
 * [Layer z-5]: Shared CinematicFireworks canvas rises & explodes behind palace domes
 * Layer 3 (z-7): Illuminated Udaipur palace architecture with masked sky horizon
 * Layer 4 (z-9): Darker foreground garden foliage framing corners
 */
export function PalaceBackground({
  heroRef,
}: {
  heroRef: React.RefObject<HTMLElement>;
}) {
  const skyLayerRef = useRef<HTMLDivElement | null>(null);
  const mountainLayerRef = useRef<HTMLDivElement | null>(null);
  const palaceLayerRef = useRef<HTMLDivElement | null>(null);
  const foregroundLayerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const triggerEl = heroRef.current;
    if (!triggerEl) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        if (skyLayerRef.current) {
          gsap.to(skyLayerRef.current, {
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: triggerEl,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }

        if (mountainLayerRef.current) {
          gsap.to(mountainLayerRef.current, {
            yPercent: 10,
            ease: "none",
            scrollTrigger: {
              trigger: triggerEl,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }

        if (palaceLayerRef.current) {
          gsap.to(palaceLayerRef.current, {
            yPercent: 16,
            scale: 1.04,
            ease: "none",
            scrollTrigger: {
              trigger: triggerEl,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }

        if (foregroundLayerRef.current) {
          gsap.to(foregroundLayerRef.current, {
            yPercent: 24,
            ease: "none",
            scrollTrigger: {
              trigger: triggerEl,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }
      });

      mm.add("(max-width: 767px)", () => {
        if (palaceLayerRef.current) {
          gsap.to(palaceLayerRef.current, {
            yPercent: 9,
            ease: "none",
            scrollTrigger: {
              trigger: triggerEl,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }
      });
    });

    return () => ctx.revert();
  }, [heroRef]);

  return (
    <>
      {/* LAYER 1: DISTANT NIGHT SKY, MOONLIGHT & STATIONARY STARS (z-[1]) */}
      <div
        ref={skyLayerRef}
        className="pointer-events-none absolute inset-0 z-[1] overflow-hidden bg-gradient-to-b from-[#1F0615] via-[#29091C] to-[#3B0A24]"
        aria-hidden="true"
      >
        {/* Soft moonlight & royal gold horizon radiance */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 68% 54% at 68% 36%, rgba(253, 230, 138, 0.14) 0%, rgba(120, 24, 72, 0.22) 42%, transparent 78%), radial-gradient(ellipse 90% 42% at 50% 88%, rgba(255, 179, 71, 0.16) 0%, transparent 72%)",
          }}
        />

        {/* Subtle stationary pinpoint stars */}
        {STATIC_STARS.map((star, idx) => (
          <span
            key={idx}
            className="absolute rounded-full bg-[#FFF9E6]"
            style={{
              left: star.x,
              top: star.y,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.op,
            }}
          />
        ))}
      </div>

      {/* LAYER 2: DISTANT MISTY MOUNTAINS & ATMOSPHERIC HAZE (z-[2]) */}
      <div
        ref={mountainLayerRef}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] z-[2] overflow-hidden"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 360"
          preserveAspectRatio="none"
          className="w-full h-full opacity-55"
        >
          <defs>
            <linearGradient id="mountainHaze" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B0A24" stopOpacity="0.15" />
              <stop offset="55%" stopColor="#29091C" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#1F0615" stopOpacity="0.98" />
            </linearGradient>
          </defs>
          <path
            d="M0 245 Q180 185 340 218 T710 198 T1090 170 T1440 215 L1440 360 L0 360 Z"
            fill="url(#mountainHaze)"
          />
          <path
            d="M0 278 Q220 228 450 256 T940 220 T1440 250 L1440 360 L0 360 Z"
            fill="#1F0615"
            fillOpacity="0.6"
          />
        </svg>
      </div>

      {/* LAYER 3 (z-[7]): ILLUMINATED ROYAL PALACE ARCHITECTURE
          Sits above CinematicFireworks (z-[5]) along the lower skyline via soft vertical fade mask */}
      <div
        ref={palaceLayerRef}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[56%] sm:h-[62%] z-[7] overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 26%, rgba(0,0,0,0.95) 54%, black 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 26%, rgba(0,0,0,0.95) 54%, black 100%)",
        }}
        aria-hidden="true"
      >
        <div className="relative w-full h-full">
          <Image
            src="/images/palace-night-hero.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-bottom opacity-95"
          />
          {/* Subtle plum shadow grounding at bottom horizon */}
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#1F0615] via-[#1F0615]/55 to-transparent" />
        </div>
      </div>

      {/* LAYER 4 (z-[9]): FOREGROUND GARDEN SILHOUETTES & CORNER VIGNETTE */}
      <div
        ref={foregroundLayerRef}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 sm:h-36 z-[9]"
        style={{
          background:
            "linear-gradient(to top, #1F0615 0%, rgba(31, 6, 21, 0.72) 45%, transparent 100%)",
        }}
        aria-hidden="true"
      />
    </>
  );
}
