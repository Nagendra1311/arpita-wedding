"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FireworkEngine } from "./fireworks/FireworkEngine";
import type { FireworkStyle } from "./fireworks/FireworkPatterns";

export interface FireworkCustomBurstDetail {
  type?: "heroPair" | "willow" | "rsvpSpecial" | "finale";
  style?: FireworkStyle;
}

interface CinematicFireworksProps {
  quiet?: boolean;
  startPaused?: boolean;
}

/**
 * Full-viewport HTML5 Canvas rendering realistic scroll-triggered royal fireworks
 * behind wedding foreground content (z-[5]) and palace foreground silhouettes (z-[7]).
 */
export function CinematicFireworks({
  quiet = false,
  startPaused = false,
}: CinematicFireworksProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<FireworkEngine | null>(null);
  const quietRef = useRef(quiet);

  useEffect(() => {
    quietRef.current = quiet;
    engineRef.current?.setPaused(quiet);
  }, [quiet]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    gsap.registerPlugin(ScrollTrigger);

    let engine: FireworkEngine;
    try {
      engine = new FireworkEngine(canvas);
    } catch {
      return;
    }
    engineRef.current = engine;
    engine.setPaused(startPaused || quietRef.current);
    engine.start();

    const firedSections = new Set<string>();
    let ambientTimer: number | null = null;

    const scheduleNextAmbient = () => {
      // Natural randomized 3.4 - 6.0s intervals with peaceful moments between bursts
      const delayMs = 3400 + Math.random() * 2600;
      ambientTimer = window.setTimeout(() => {
        if (!document.hidden && !quietRef.current) {
          const scrollY = window.scrollY;
          const vh = window.innerHeight;
          const docH = document.documentElement.scrollHeight;
          const isHaldiVisible = (() => {
            const haldi = document.getElementById("haldi-section");
            if (!haldi) return false;
            const rect = haldi.getBoundingClientRect();
            return rect.top < vh * 0.65 && rect.bottom > vh * 0.35;
          })();

          // Avoid unnecessary nighttime fireworks when bright morning Haldi dominates screen
          if (!isHaldiVisible) {
            const inHeroOrFooter = scrollY < vh * 0.85 || scrollY + vh > docH - 650;
            engine.setDarkBackdropMode(inHeroOrFooter);
            if (Math.random() > 0.78) {
              engine.launchCoordinatedPair("willow", "chrysanthemum", 0.88);
            } else {
              engine.launch({
                zone: Math.random() > 0.5 ? "left" : "right",
                scale: 0.75 + Math.random() * 0.3,
              });
            }
          }
        }
        scheduleNextAmbient();
      }, delayMs);
    };
    scheduleNextAmbient();

    const handleResize = () => engine.resize();
    window.addEventListener("resize", handleResize);

    // Track light vs dark zone contrast smoothly on passive scroll
    const handleScrollContrast = () => {
      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      const darkHero = scrollY < vh * 0.85;
      const darkFooterOrRsvp = (() => {
        const sangeet = document.getElementById("sangeet-section");
        const wedding = document.getElementById("wedding-section");
        const rsvp = document.getElementById("rsvp-section");
        const footer = document.getElementById("card-footer");
        return [sangeet, wedding, rsvp, footer].some((el) => {
          if (!el) return false;
          const r = el.getBoundingClientRect();
          return r.top < vh * 0.7 && r.bottom > vh * 0.25;
        });
      })();
      engine.setDarkBackdropMode(darkHero || darkFooterOrRsvp);
    };
    window.addEventListener("scroll", handleScrollContrast, { passive: true });
    handleScrollContrast();

    // Custom trigger API for Opening Intro reveal, Date reveal & RSVP celebration
    const handleCustomBurst = (ev: Event) => {
      if (quietRef.current) return;
      const detail = (ev as CustomEvent<FireworkCustomBurstDetail>).detail;
      const type = detail?.type ?? "heroPair";
      engine.setPaused(false);
      if (type === "heroPair") {
        engine.setDarkBackdropMode(true);
        engine.launchCoordinatedPair("willow", "chrysanthemum", 1.0);
      } else if (type === "finale") {
        engine.setDarkBackdropMode(true);
        engine.launchFinale();
      } else if (type === "rsvpSpecial") {
        engine.setDarkBackdropMode(true);
        engine.launchCoordinatedPair("doubleBurst", "willow", 0.98);
      } else {
        engine.launch({ style: detail?.style ?? "willow", zone: "right", scale: 0.95 });
      }
    };
    window.addEventListener("royal:firework-burst", handleCustomBurst);

    // GSAP ScrollTrigger milestones (Section 8)
    // Fires each milestone celebration ONCE per visit to prevent rapid scroll spam
    const ctx = gsap.context(() => {
      const registerOnce = (
        id: string,
        selector: string,
        callback: () => void,
        start = "top 68%"
      ) => {
        const el = document.querySelector(selector);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start,
          onEnter: () => {
            if (firedSections.has(id) || quietRef.current) return;
            firedSections.add(id);
            callback();
          },
        });
      };

      // Couple Introduction — One elegant Golden Willow
      registerOnce("couple-intro", "#couple-intro", () => {
        engine.launch({ style: "willow", zone: "right", scale: 0.9, colorIndex: 0 });
      });

      // Wedding Countdown — Small distant golden firework
      registerOnce("countdown", "#wedding-countdown", () => {
        engine.setDarkBackdropMode(true);
        engine.launch({ style: "peony", zone: "left", scale: 0.72, colorIndex: 2 });
      });

      // Sangeet — Double Burst (champagne & rose gold)
      registerOnce("sangeet", "#sangeet-section", () => {
        engine.setDarkBackdropMode(true);
        engine.launch({ style: "doubleBurst", zone: "left", scale: 0.95, colorIndex: 3 });
        window.setTimeout(() => {
          engine.launch({ style: "doubleBurst", zone: "right", scale: 0.9, colorIndex: 0 });
        }, 320);
      });

      // Wedding Ceremony — Large Chrysanthemum + Golden Willow coordinated
      registerOnce("wedding", "#wedding-section", () => {
        engine.setDarkBackdropMode(true);
        engine.launchCoordinatedPair("chrysanthemum", "willow", 1.05);
      });

      // RSVP Section — Subtle background celebration
      registerOnce("rsvp", "#rsvp-section", () => {
        engine.setDarkBackdropMode(true);
        engine.launch({ style: "ring", zone: "left", scale: 0.85, colorIndex: 0 });
      });

      // Final Thank You Section — Grand Wedding Fireworks Finale
      registerOnce(
        "finale",
        "#card-footer",
        () => {
          engine.setDarkBackdropMode(true);
          engine.launchFinale();
        },
        "top 78%"
      );
    });

    return () => {
      if (ambientTimer !== null) window.clearTimeout(ambientTimer);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScrollContrast);
      window.removeEventListener("royal:firework-burst", handleCustomBurst);
      ctx.revert();
      engine.destroy();
      engineRef.current = null;
    };
  }, [startPaused]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[5] h-full w-full"
      aria-hidden="true"
    />
  );
}
