"use client";

import React from "react";

/**
 * Crisp Royal Lotus & Filigree Crest for section headers
 */
export function RoyalLotusCrest({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center select-none ${className}`} aria-hidden="true">
      <svg viewBox="0 0 120 36" fill="none" className="w-28 h-8 text-[#D4AF37]">
        <path d="M4 22 H40 C44 22 47 20 49 18" stroke="currentColor" strokeWidth="1" opacity="0.65" />
        <path d="M116 22 H80 C76 22 73 20 71 18" stroke="currentColor" strokeWidth="1" opacity="0.65" />
        <circle cx="8" cy="22" r="1.5" fill="currentColor" opacity="0.7" />
        <circle cx="112" cy="22" r="1.5" fill="currentColor" opacity="0.7" />

        <path
          d="M60 4 C64 11 66 17 60 25 C54 17 56 11 60 4 Z"
          fill="currentColor"
          fillOpacity="0.22"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M60 25 C52 22 48 16 49 10 C54 12 58 18 60 25 Z"
          fill="currentColor"
          fillOpacity="0.14"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <path
          d="M60 25 C68 22 72 16 71 10 C66 12 62 18 60 25 Z"
          fill="currentColor"
          fillOpacity="0.14"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <path d="M45 27 C52 29 68 29 75 27" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
        <circle cx="60" cy="30" r="1.6" fill="currentColor" />
      </svg>
    </div>
  );
}

/**
 * Traditional Hanging Temple Bells Toran accent (Inspired by Arpita & Manish's wedding card)
 */
export function RoyalTempleBellsBanner({ className = "" }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none flex items-start justify-between px-6 sm:px-12 select-none ${className}`}
      aria-hidden="true"
    >
      {[1, 2].map((side) => (
        <svg key={side} viewBox="0 0 60 44" fill="none" className="w-12 h-9 sm:w-14 sm:h-10 text-[#D4AF37] opacity-75">
          {/* Hanging cord */}
          <line x1="16" y1="0" x2="16" y2="18" stroke="currentColor" strokeWidth="1" />
          <line x1="42" y1="0" x2="42" y2="12" stroke="currentColor" strokeWidth="1" />
          {/* Tall Bell */}
          <path
            d="M16 18 C12 18 10 23 9 29 H23 C22 23 20 18 16 18 Z"
            fill="currentColor"
            fillOpacity="0.28"
            stroke="currentColor"
            strokeWidth="1.1"
          />
          <circle cx="16" cy="31" r="1.8" fill="currentColor" />
          {/* Small Bell */}
          <path
            d="M42 12 C39 12 37.5 16 37 20 H47 C46.5 16 45 12 42 12 Z"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1"
          />
          <circle cx="42" cy="21.5" r="1.4" fill="currentColor" />
        </svg>
      ))}
    </div>
  );
}

/**
 * Ornate Royal Section Divider for editorial rhythm
 */
export function RoyalSectionSeparator({ className = "" }: { className?: string }) {
  return (
    <div className={`w-full max-w-3xl mx-auto px-6 py-2 flex items-center justify-center gap-4 select-none ${className}`} aria-hidden="true">
      <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#D4AF37]/45 to-[#D4AF37]/75" />
      <div className="flex items-center gap-2 text-[#D4AF37]">
        <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/70" />
        <div className="w-2.5 h-2.5 rotate-45 border border-[#D4AF37] bg-[#FFF9E6]" />
        <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/70" />
      </div>
      <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#D4AF37]/45 to-[#D4AF37]/75" />
    </div>
  );
}

/**
 * Royal Corner Flourish for luxury cards
 */
export function RoyalCornerFlourish({
  position = "top-left",
  className = "",
}: {
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  className?: string;
}) {
  const getTransform = () => {
    switch (position) {
      case "top-right":
        return "scale-x-[-1] right-2 top-2";
      case "bottom-left":
        return "scale-y-[-1] left-2 bottom-2";
      case "bottom-right":
        return "scale-[-1] right-2 bottom-2";
      default:
        return "left-2 top-2";
    }
  };

  return (
    <div className={`pointer-events-none absolute select-none z-10 w-7 h-7 opacity-40 ${getTransform()} ${className}`}>
      <svg viewBox="0 0 40 40" fill="none" className="w-full h-full text-[#D4AF37]">
        <path
          d="M2 38 V14 C2 7.37 7.37 2 14 2 H38"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <circle cx="14" cy="14" r="2" fill="currentColor" />
      </svg>
    </div>
  );
}

/**
 * Shimmer Divider with golden diamond
 */
export function ShimmerDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 my-3 select-none ${className}`}>
      <div className="h-[1px] w-14 bg-gradient-to-r from-transparent via-[#D4AF37] to-[#D4AF37]" />
      <div className="relative rotate-45 w-2 h-2 bg-[#D4AF37] shadow-[0_0_8px_rgba(212,175,55,0.65)]">
        <div className="absolute inset-0.5 bg-[#FFF9E6]" />
      </div>
      <div className="h-[1px] w-14 bg-gradient-to-l from-transparent via-[#D4AF37] to-[#D4AF37]" />
    </div>
  );
}

/**
 * Subtle static Mandala Watermark (exported for LoveStory3D / ornamental cards)
 */
export function MandalaBackground({
  size = 450,
  opacity = 0.05,
  className = "",
}: {
  size?: number;
  opacity?: number;
  className?: string;
  reverse?: boolean;
}) {
  return (
    <div
      className={`pointer-events-none absolute select-none flex items-center justify-center ${className}`}
      style={{ width: size, height: size, opacity }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 200 200" fill="none" className="w-full h-full text-[#D4AF37]">
        <circle cx="100" cy="100" r="95" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 3" />
        <circle cx="100" cy="100" r="88" stroke="currentColor" strokeWidth="0.6" />
        <circle cx="100" cy="100" r="58" stroke="currentColor" strokeWidth="0.8" />
        <circle cx="100" cy="100" r="30" stroke="currentColor" strokeWidth="0.9" />
        <circle cx="100" cy="100" r="6" fill="currentColor" fillOpacity="0.4" />
      </svg>
    </div>
  );
}
