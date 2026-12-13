"use client";

import React from "react";

interface RoyalCurtainRevealProps {
  leftCurtainRef: React.RefObject<HTMLDivElement>;
  rightCurtainRef: React.RefObject<HTMLDivElement>;
}

/**
 * Luxurious dark burgundy velvet curtain panels with pleated lighting folds,
 * shadows, and champagne-gold embroidered borders parting from the center.
 */
export function RoyalCurtainReveal({
  leftCurtainRef,
  rightCurtainRef,
}: RoyalCurtainRevealProps) {
  // Multi-pleated velvet light & shadow bands for realistic drapery depth
  const velvetPleatsLeft =
    "repeating-linear-gradient(90deg, #210414 0px, #3E0B26 24px, #521034 42px, #2E071C 64px, #16030D 84px)";
  const velvetPleatsRight =
    "repeating-linear-gradient(270deg, #210414 0px, #3E0B26 24px, #521034 42px, #2E071C 64px, #16030D 84px)";

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[91] flex overflow-hidden"
      aria-hidden="true"
    >
      {/* Top scalloped burgundy velvet pelmet shadow */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-10 z-30"
        style={{
          background:
            "linear-gradient(to bottom, rgba(14, 2, 8, 0.92) 0%, rgba(31, 6, 21, 0.55) 60%, transparent 100%)",
        }}
      />

      {/* LEFT VELVET CURTAIN WING */}
      <div
        ref={leftCurtainRef}
        className="relative w-1/2 h-full origin-left will-change-transform"
        style={{
          backgroundImage: `${velvetPleatsLeft}`,
          boxShadow: "inset -28px 0 65px rgba(0, 0, 0, 0.72), 16px 0 42px rgba(0, 0, 0, 0.75)",
        }}
      >
        {/* Velvet soft sheen gradient overlay */}
        <div
          className="absolute inset-0 opacity-65"
          style={{
            background:
              "radial-gradient(ellipse at 70% 42%, rgba(120, 22, 68, 0.36) 0%, transparent 65%)",
          }}
        />

        {/* Metallic Gold Embroidered Edge Trim */}
        <div className="absolute inset-y-0 right-0 w-3.5 sm:w-5 flex items-center justify-end">
          <div className="h-full w-full bg-gradient-to-l from-[#D4AF37]/80 via-[#FDE68A]/55 to-transparent" />
          <div
            className="absolute inset-y-0 right-1 w-[2px] opacity-85"
            style={{
              backgroundImage:
                "repeating-linear-gradient(to bottom, #FDE68A 0px, #FDE68A 8px, transparent 8px, transparent 13px)",
            }}
          />
        </div>
      </div>

      {/* RIGHT VELVET CURTAIN WING */}
      <div
        ref={rightCurtainRef}
        className="relative w-1/2 h-full origin-right will-change-transform"
        style={{
          backgroundImage: `${velvetPleatsRight}`,
          boxShadow: "inset 28px 0 65px rgba(0, 0, 0, 0.72), -16px 0 42px rgba(0, 0, 0, 0.75)",
        }}
      >
        {/* Velvet soft sheen gradient overlay */}
        <div
          className="absolute inset-0 opacity-65"
          style={{
            background:
              "radial-gradient(ellipse at 30% 42%, rgba(120, 22, 68, 0.36) 0%, transparent 65%)",
          }}
        />

        {/* Metallic Gold Embroidered Edge Trim */}
        <div className="absolute inset-y-0 left-0 w-3.5 sm:w-5 flex items-center justify-start">
          <div className="h-full w-full bg-gradient-to-r from-[#D4AF37]/80 via-[#FDE68A]/55 to-transparent" />
          <div
            className="absolute inset-y-0 left-1 w-[2px] opacity-85"
            style={{
              backgroundImage:
                "repeating-linear-gradient(to bottom, #FDE68A 0px, #FDE68A 8px, transparent 8px, transparent 13px)",
            }}
          />
        </div>
      </div>
    </div>
  );
}
