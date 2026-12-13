"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface GoldenDividerProps {
  variant?: "dark" | "light";
  className?: string;
}

/**
 * Symmetrical Mughal ornamental golden divider with subtle SVG path-drawing on scroll.
 */
export function GoldenDivider({
  variant = "dark",
  className = "",
}: GoldenDividerProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const lineLeftRef = useRef<SVGPathElement | null>(null);
  const lineRightRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const root = rootRef.current;
    const left = lineLeftRef.current;
    const right = lineRightRef.current;
    if (!root || !left || !right) return;

    const len = left.getTotalLength();
    const ctx = gsap.context(() => {
      gsap.set([left, right], {
        strokeDasharray: len,
        strokeDashoffset: len,
      });

      gsap.to([left, right], {
        strokeDashoffset: 0,
        duration: 1.0,
        ease: "power2.out",
        scrollTrigger: {
          trigger: root,
          start: "top 88%",
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const strokePrimary = variant === "dark" ? "#FDE68A" : "#B8860B";
  const strokeAccent = variant === "dark" ? "#D4AF37" : "#D4AF37";

  return (
    <div
      ref={rootRef}
      className={`w-full max-w-md mx-auto flex items-center justify-center py-2 px-6 select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 360 28"
        className="w-full h-7 overflow-visible"
        fill="none"
      >
        {/* Left ornamental line drawing outward from center */}
        <path
          ref={lineLeftRef}
          d="M164 14 C140 14 134 9 116 14 L12 14"
          stroke={strokePrimary}
          strokeWidth="1.2"
          strokeOpacity="0.65"
          strokeLinecap="round"
        />
        {/* Right ornamental line drawing outward from center */}
        <path
          ref={lineRightRef}
          d="M196 14 C220 14 226 9 244 14 L348 14"
          stroke={strokePrimary}
          strokeWidth="1.2"
          strokeOpacity="0.65"
          strokeLinecap="round"
        />

        {/* Center Mughal Diamond & Floral Crest */}
        <path
          d="M180 4 L188 14 L180 24 L172 14 Z"
          stroke={strokeAccent}
          strokeWidth="1.35"
          fill={variant === "dark" ? "rgba(253,230,138,0.16)" : "rgba(212,175,55,0.14)"}
        />
        <circle cx="180" cy="14" r="2.2" fill={strokePrimary} />
        <circle cx="164" cy="14" r="1.5" fill={strokeAccent} opacity="0.8" />
        <circle cx="196" cy="14" r="1.5" fill={strokeAccent} opacity="0.8" />
      </svg>
    </div>
  );
}
