"use client";

import React, { useCallback, useEffect, useRef } from "react";
import gsap from "gsap";
import { RoyalCurtainReveal } from "./RoyalCurtainReveal";

interface RoyalOpeningIntroProps {
  onCurtainOpening: () => void;
  onComplete: () => void;
}

export const INTRO_SESSION_KEY = "arpita_manish_royal_intro_seen_v1";

/**
 * 3-Stage Cinematic Royal Entrance (~3.8s total with smooth overlapping phases):
 * Stage 1 (0 - 1.1s): Deep Midnight Plum backdrop + SVG stroke-drawn golden A ♥ M monogram
 * Stage 2 (0.95 - 2.45s): Dark burgundy pleated velvet curtains part from center
 * Stage 3 (2.1 - 3.8s): Hero couple reveal, Jharokha arch drawing & celebratory fireworks
 */
export function RoyalOpeningIntro({
  onCurtainOpening,
  onComplete,
}: RoyalOpeningIntroProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const monogramStageRef = useRef<HTMLDivElement | null>(null);
  const monogramAPathRef = useRef<SVGPathElement | null>(null);
  const monogramMPathRef = useRef<SVGPathElement | null>(null);
  const heartPathRef = useRef<SVGPathElement | null>(null);
  const ringRef = useRef<SVGCircleElement | null>(null);
  const sheenRef = useRef<HTMLDivElement | null>(null);

  const leftCurtainRef = useRef<HTMLDivElement>(null);
  const rightCurtainRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const finishedRef = useRef(false);

  const onCurtainOpeningRef = useRef(onCurtainOpening);
  const onCompleteRef = useRef(onComplete);
  onCurtainOpeningRef.current = onCurtainOpening;
  onCompleteRef.current = onComplete;

  const finishIntro = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, "1");
    } catch {
      // Ignore storage access restriction
    }
    onCurtainOpeningRef.current();
    onCompleteRef.current();
  }, []);

  const handleSkip = () => {
    tlRef.current?.kill();
    window.dispatchEvent(
      new CustomEvent("royal:firework-burst", { detail: { type: "heroPair" } })
    );
    finishIntro();
  };

  useEffect(() => {
    if (typeof window === "undefined") return;

    const aPath = monogramAPathRef.current;
    const mPath = monogramMPathRef.current;
    const hPath = heartPathRef.current;
    const ring = ringRef.current;
    const monogramStage = monogramStageRef.current;
    const leftCurtain = leftCurtainRef.current;
    const rightCurtain = rightCurtainRef.current;
    const sheen = sheenRef.current;

    if (!aPath || !mPath || !hPath || !ring || !monogramStage || !leftCurtain || !rightCurtain) {
      finishIntro();
      return;
    }

    const ctx = gsap.context(() => {
      const aLen = aPath.getTotalLength();
      const mLen = mPath.getTotalLength();
      const hLen = hPath.getTotalLength();
      const rLen = ring.getTotalLength();

      gsap.set(aPath, { strokeDasharray: aLen, strokeDashoffset: aLen });
      gsap.set(mPath, { strokeDasharray: mLen, strokeDashoffset: mLen });
      gsap.set(hPath, { strokeDasharray: hLen, strokeDashoffset: hLen, fillOpacity: 0 });
      gsap.set(ring, { strokeDasharray: rLen, strokeDashoffset: rLen });

      const tl = gsap.timeline({
        onComplete: finishIntro,
      });
      tlRef.current = tl;

      // STAGE 1: Golden A ♥ M Monogram Stroke Drawing & Sheen (0s -> 1.15s)
      tl.to(ring, { strokeDashoffset: 0, duration: 0.75, ease: "power2.out" }, 0.05)
        .to(aPath, { strokeDashoffset: 0, duration: 0.72, ease: "power2.inOut" }, 0.12)
        .to(mPath, { strokeDashoffset: 0, duration: 0.76, ease: "power2.inOut" }, 0.2)
        .to(
          hPath,
          { strokeDashoffset: 0, fillOpacity: 0.88, duration: 0.52, ease: "power2.out" },
          0.35
        );

      if (sheen) {
        tl.fromTo(
          sheen,
          { xPercent: -130, opacity: 0 },
          { xPercent: 160, opacity: 0.8, duration: 0.65, ease: "power2.inOut" },
          0.55
        );
      }

      // Smooth fade of monogram into parting velvet curtains
      tl.to(
        monogramStage,
        { opacity: 0, scale: 1.06, duration: 0.45, ease: "power2.in" },
        1.05
      );

      // STAGE 2: Burgundy Velvet Curtains Part Organically from Center (1.05s -> 2.75s)
      tl.call(
        () => {
          onCurtainOpeningRef.current();
        },
        undefined,
        1.45
      )
        .to(
          leftCurtain,
          {
            xPercent: -102,
            scaleX: 0.74,
            skewY: -1.4,
            duration: 1.55,
            ease: "power3.inOut",
          },
          1.15
        )
        .to(
          rightCurtain,
          {
            xPercent: 102,
            scaleX: 0.74,
            skewY: 1.4,
            duration: 1.55,
            ease: "power3.inOut",
          },
          1.15
        )
        // STAGE 3: Launch coordinated Golden Fireworks + Brief Rose Petals behind Hero Reveal
        .call(
          () => {
            window.dispatchEvent(
              new CustomEvent("royal:firework-burst", { detail: { type: "heroPair" } })
            );
            window.dispatchEvent(
              new CustomEvent("royal:rose-petals", { detail: { count: 14 } })
            );
          },
          undefined,
          2.25
        )
        .to(
          overlayRef.current,
          {
            opacity: 0,
            duration: 0.45,
            ease: "power1.out",
          },
          2.65
        );
    });

    return () => {
      ctx.revert();
    };
  }, [finishIntro]);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[90] overflow-hidden select-none"
      role="presentation"
    >
      {/* Velvet Curtain Wings (Stage 2) */}
      <RoyalCurtainReveal
        leftCurtainRef={leftCurtainRef}
        rightCurtainRef={rightCurtainRef}
      />

      {/* Centered Stage 1: Royal A ♥ M Monogram with Soft Golden Glow */}
      <div
        ref={monogramStageRef}
        className="relative z-[93] flex h-full w-full flex-col items-center justify-center px-6 pointer-events-none"
      >
        {/* Warm Radial Gold Aura */}
        <div
          className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-3xl opacity-65"
          style={{
            background:
              "radial-gradient(circle, rgba(253, 230, 138, 0.25) 0%, rgba(212, 175, 55, 0.08) 52%, transparent 75%)",
          }}
        />

        <div className="relative flex flex-col items-center overflow-hidden rounded-full p-6">
          {/* Metallic Light Sheen Sweep */}
          <div
            ref={sheenRef}
            className="pointer-events-none absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-[#FFF8DC]/45 to-transparent skew-x-[-20deg]"
          />

          <svg
            viewBox="0 0 240 240"
            className="w-40 h-40 sm:w-52 sm:h-52 drop-shadow-[0_0_25px_rgba(253,230,138,0.35)]"
            fill="none"
          >
            <defs>
              <linearGradient id="introGoldStroke" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#B8860B" />
                <stop offset="40%" stopColor="#FDE68A" />
                <stop offset="65%" stopColor="#FFF8DC" />
                <stop offset="100%" stopColor="#D4AF37" />
              </linearGradient>
            </defs>

            {/* Fine Outer Medallion Circle */}
            <circle
              ref={ringRef}
              cx="120"
              cy="120"
              r="102"
              stroke="url(#introGoldStroke)"
              strokeWidth="1.6"
            />

            {/* Calligraphic Stroke-Drawn 'A' */}
            <path
              ref={monogramAPathRef}
              d="M52 146 L74 88 L96 146 M60 128 L88 128"
              stroke="url(#introGoldStroke)"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Center Royal Heart */}
            <path
              ref={heartPathRef}
              d="M120 132 C120 132 106 121 106 112 C106 106.5 110.5 103 115 103 C118 103 119.5 105 120 107 C120.5 105 122 103 125 103 C129.5 103 134 106.5 134 112 C134 121 120 132 120 132 Z"
              stroke="#FDE68A"
              fill="#D4AF37"
              strokeWidth="1.6"
            />

            {/* Calligraphic Stroke-Drawn 'M' */}
            <path
              ref={monogramMPathRef}
              d="M144 146 L144 88 L166 125 L188 88 L188 146"
              stroke="url(#introGoldStroke)"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <p className="mt-2 font-serif text-[11px] sm:text-xs uppercase tracking-[0.34em] text-[#FDE68A]/90">
            Shubh Vivah
          </p>
        </div>
      </div>

      {/* Discreet Skip Intro Button (Safe Area Aware) */}
      <button
        type="button"
        onClick={handleSkip}
        className="fixed bottom-[max(1.5rem,env(safe-area-inset-bottom))] right-[max(1.25rem,env(safe-area-inset-right))] z-[95] min-h-[40px] px-4 py-2 rounded-full bg-black/35 hover:bg-black/55 border border-[#FDE68A]/40 text-[#FDE68A]/90 hover:text-[#FFF9E6] font-sans text-[11px] uppercase tracking-[0.2em] backdrop-blur-md transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDE68A] cursor-pointer"
      >
        Skip Intro
      </button>
    </div>
  );
}
