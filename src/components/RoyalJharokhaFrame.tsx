"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface RoyalJharokhaFrameProps {
  imageSrc?: string;
  alt?: string;
  revealActive?: boolean;
}

/**
 * Handcrafted Mughal/Rajasthani Scalloped Jharokha Arch Frame.
 * Uses exact SVG clipPath around Pic_hi.jpg, SVG stroke-drawing gold borders,
 * symmetrical floral corner engravings, subtle 10s metallic sheen, and <= 2 deg tilt.
 */
export function RoyalJharokhaFrame({
  imageSrc = "/images/Pic_hi.jpg",
  alt = "Arpita & Manish Wedding Portrait",
  revealActive = true,
}: RoyalJharokhaFrameProps) {
  const uid = useId().replace(/:/g, "");
  const clipId = `jharokha-clip-${uid}`;
  const outerGradId = `jharokha-gold-outer-${uid}`;
  const innerGradId = `jharokha-gold-inner-${uid}`;

  const containerRef = useRef<HTMLDivElement | null>(null);
  const tiltRef = useRef<HTMLDivElement | null>(null);
  const outerBorderRef = useRef<SVGPathElement | null>(null);
  const innerBorderRef = useRef<SVGPathElement | null>(null);
  const photoWrapRef = useRef<HTMLDivElement | null>(null);

  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const hasDrawnRef = useRef(false);

  // Scalloped 5-cusp Mughal Jharokha Arch SVG paths inside a 460x580 viewBox
  const outerArchPath =
    "M230 22 C214 44 192 52 174 52 C156 52 138 68 128 84 C112 90 92 108 82 128 C64 138 42 162 34 190 L34 554 L426 554 L426 190 C418 162 396 138 378 128 C368 108 348 90 332 84 C322 68 304 52 286 52 C268 52 246 44 230 22 Z";

  const normalizedArchClipPath =
    "M0.5000 0.0603 C0.4696 0.0948 0.4261 0.1086 0.3891 0.1086 C0.3522 0.1086 0.3152 0.1345 0.2957 0.1603 C0.2630 0.1707 0.2217 0.2000 0.2022 0.2328 C0.1652 0.2483 0.1196 0.2862 0.1022 0.3328 L0.1022 0.9345 L0.8978 0.9345 L0.8978 0.3328 C0.8804 0.2862 0.8348 0.2483 0.7978 0.2328 C0.7783 0.2000 0.7370 0.1707 0.7043 0.1603 C0.6848 0.1345 0.6478 0.1086 0.6109 0.1086 C0.5739 0.1086 0.5304 0.0948 0.5000 0.0603 Z";

  const innerArchPath =
    "M230 35 C216 55 196 63 179 63 C162 63 145 78 136 93 C121 99 102 116 93 135 C76 144 55 166 47 193 L47 542 L413 542 L413 193 C405 166 384 144 367 135 C358 116 339 99 324 93 C315 78 298 63 281 63 C264 63 244 55 230 35 Z";

  // SVG stroke-drawing + gentle zoom-out entrance synced with curtain/intro reveal
  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const outer = outerBorderRef.current;
    const inner = innerBorderRef.current;
    const photoWrap = photoWrapRef.current;
    if (!outer || !inner) return;

    if (reduced) {
      outer.style.strokeDasharray = "none";
      inner.style.strokeDasharray = "none";
      if (photoWrap) photoWrap.style.transform = "scale(1)";
      return;
    }

    const outerLen = outer.getTotalLength();
    const innerLen = inner.getTotalLength();

    if (!revealActive) {
      gsap.set(outer, { strokeDasharray: outerLen, strokeDashoffset: outerLen });
      gsap.set(inner, { strokeDasharray: innerLen, strokeDashoffset: innerLen });
      if (photoWrap) gsap.set(photoWrap, { scale: 1.07, opacity: 0.7 });
      return;
    }

    if (hasDrawnRef.current) return;
    hasDrawnRef.current = true;

    const ctx = gsap.context(() => {
      gsap.set(outer, { strokeDasharray: outerLen, strokeDashoffset: outerLen });
      gsap.set(inner, { strokeDasharray: innerLen, strokeDashoffset: innerLen });

      gsap.to(outer, {
        strokeDashoffset: 0,
        duration: 1.25,
        ease: "power2.inOut",
      });
      gsap.to(inner, {
        strokeDashoffset: 0,
        duration: 1.25,
        delay: 0.14,
        ease: "power2.inOut",
      });

      if (photoWrap) {
        gsap.fromTo(
          photoWrap,
          { scale: 1.07, opacity: 0.85 },
          { scale: 1, opacity: 1, duration: 1.35, ease: "power3.out" }
        );
      }
    });

    return () => ctx.revert();
  }, [revealActive]);

  // Subtle vertical parallax on scroll
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = containerRef.current;
    if (!el) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.to(el, {
        yPercent: -6,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top center",
          end: "bottom top",
          scrub: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  // Desktop fine-pointer-only <= 2 degree subtle 3D perspective tilt
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (
      typeof window === "undefined" ||
      window.innerWidth < 1024 ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -ny * 3.6, // max ~1.8 deg
      ry: nx * 3.6,  // max ~1.8 deg
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div
      ref={containerRef}
      className="relative flex items-center justify-center w-[min(74vw,30svh)] min-[360px]:w-[min(78vw,37svh)] min-[390px]:w-[min(78vw,40svh)] sm:w-[min(66vw,44svh)] md:w-[min(42vw,54dvh)] lg:w-[min(40vw,64dvh)] max-w-[475px] mx-auto select-none"
      style={{ perspective: "1200px" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Warm ambient golden palace backlight glow behind Jharokha frame */}
      <div
        className="pointer-events-none absolute -inset-4 rounded-t-[240px] rounded-b-3xl opacity-75 blur-2xl"
        style={{
          background:
            "radial-gradient(circle at 50% 42%, rgba(253, 230, 138, 0.24) 0%, rgba(212, 175, 55, 0.14) 45%, transparent 72%)",
        }}
        aria-hidden="true"
      />

      <div
        ref={tiltRef}
        className="relative w-full aspect-[460/580] transition-transform duration-500 ease-out"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transformStyle: "preserve-3d",
        }}
      >
        {/* COUPLE PORTRAIT CLIPPED INSIDE INNER SCALLOPED JHAROKHA ARCH */}
        <svg
          width="0"
          height="0"
          className="absolute pointer-events-none"
          aria-hidden="true"
        >
          <defs>
            <clipPath id={clipId} clipPathUnits="objectBoundingBox">
              <path d={normalizedArchClipPath} />
            </clipPath>
          </defs>
        </svg>

        <svg
          viewBox="0 0 460 580"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={outerGradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B8860B" />
              <stop offset="28%" stopColor="#FDE68A" />
              <stop offset="52%" stopColor="#FFF8DC" />
              <stop offset="76%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#9A6B16" />
            </linearGradient>

            <linearGradient id={innerGradId} x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="50%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#FDE68A" />
            </linearGradient>
          </defs>
        </svg>

        {/* Photograph container masked cleanly by the normalized objectBoundingBox SVG arch */}
        <div
          className="absolute inset-0 bg-[#1F0615] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
          style={{
            clipPath: `url(#${clipId})`,
            WebkitClipPath: `url(#${clipId})`,
          }}
        >
          {/* Seamless top & horizontal framing padding inside matching #1F0615 plum ground
              so Manish's hair/glasses and Arpita's face sit well clear of the top arch scallops */}
          <div
            ref={photoWrapRef}
            className="relative w-full h-full pt-[15%] px-[5%] will-change-transform bg-[#1F0615]"
          >
            <div className="relative w-full h-full">
              <Image
                src={imageSrc}
                alt={alt}
                fill
                priority
                sizes="(max-width: 768px) 80vw, 475px"
                className="object-cover object-[50%_4%]"
              />
            </div>

            {/* Subtle soft inner arch depth vignette preserving natural couple colors & faces */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                boxShadow: "inset 0 0 42px rgba(24, 4, 16, 0.7)",
                background:
                  "linear-gradient(to top, rgba(31, 6, 21, 0.55) 0%, transparent 18%)",
              }}
            />

            {/* Periodic 10s thin metallic reflection shimmer */}
            <div
              className="pointer-events-none absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-[#FFF8DC]/20 to-transparent animate-jharokha-shimmer"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* DOUBLE-LAYERED METALLIC GOLD JHAROKHA BORDERS & ROYAL ENGRAVINGS */}
        <svg
          viewBox="0 0 460 580"
          className="relative z-10 w-full h-full pointer-events-none overflow-visible drop-shadow-[0_4px_14px_rgba(0,0,0,0.45)]"
          fill="none"
        >
          {/* Decorative Outer Rectangular Pillar Frame Outline (matching palace Jharokha silhouette) */}
          <rect
            x="22"
            y="16"
            width="416"
            height="548"
            rx="4"
            stroke={`url(#${outerGradId})`}
            strokeWidth="1.15"
            strokeOpacity="0.42"
          />

          {/* Outer Scalloped Gold Arch Border */}
          <path
            ref={outerBorderRef}
            d={outerArchPath}
            stroke={`url(#${outerGradId})`}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />

          {/* Inner Fine Champagne-Gold Rim */}
          <path
            ref={innerBorderRef}
            d={innerArchPath}
            stroke={`url(#${innerGradId})`}
            strokeWidth="1.25"
            strokeLinejoin="round"
            strokeOpacity="0.92"
          />

          {/* Top Crown Finial & Symmetrical Floral Crown Engravings */}
          <g stroke={`url(#${outerGradId})`} strokeWidth="1.3" strokeLinecap="round">
            {/* Apex Kalash / Lotus Bud Crown */}
            <path d="M230 6 C225 14 226 19 230 22 C234 19 235 14 230 6 Z" fill="#FDE68A" fillOpacity="0.45" />
            <path d="M222 17 Q215 11 208 16 Q215 21 224 20" fill="#D4AF37" fillOpacity="0.3" />
            <path d="M238 17 Q245 11 252 16 Q245 21 236 20" fill="#D4AF37" fillOpacity="0.3" />
            {/* Symmetrical floral scroll vines hugging upper scallops */}
            <path d="M188 38 C176 26 158 29 149 41 C160 44 173 43 185 45" opacity="0.88" />
            <path d="M272 38 C284 26 302 29 311 41 C300 44 287 43 275 45" opacity="0.88" />
            <circle cx="144" cy="43" r="2" fill="#FDE68A" stroke="none" />
            <circle cx="316" cy="43" r="2" fill="#FDE68A" stroke="none" />
          </g>

          {/* Left & Right Side Symmetrical Botanical Engravings */}
          <g stroke={`url(#${innerGradId})`} strokeWidth="1.1" strokeLinecap="round" opacity="0.85">
            {/* Left Side Vine Blossom */}
            <path d="M14 246 Q6 266 14 288 Q21 268 14 246 Z" fill="#D4AF37" fillOpacity="0.25" />
            <path d="M14 252 Q2 246 4 234" />
            <path d="M14 284 Q3 292 6 304" />
            <circle cx="14" cy="267" r="2.2" fill="#FDE68A" stroke="none" />

            {/* Right Side Vine Blossom */}
            <path d="M446 246 Q454 266 446 288 Q439 268 446 246 Z" fill="#D4AF37" fillOpacity="0.25" />
            <path d="M446 252 Q458 246 456 234" />
            <path d="M446 284 Q457 292 454 304" />
            <circle cx="446" cy="267" r="2.2" fill="#FDE68A" stroke="none" />
          </g>

          {/* Bottom Pedestal Sill Ornament */}
          <path
            d="M34 554 L426 554"
            stroke={`url(#${outerGradId})`}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <circle cx="230" cy="560" r="3" fill="#FDE68A" opacity="0.9" />
          <circle cx="212" cy="560" r="1.5" fill="#D4AF37" opacity="0.7" />
          <circle cx="248" cy="560" r="1.5" fill="#D4AF37" opacity="0.7" />
        </svg>
      </div>
    </div>
  );
}
