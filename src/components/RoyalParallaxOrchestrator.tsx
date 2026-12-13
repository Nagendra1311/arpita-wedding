"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Headless GSAP ScrollTrigger orchestrator applying smooth 3D parallax scrubbing
 * to [data-parallax-depth] and [data-parallax-arch] elements across sections.
 */
export function RoyalParallaxOrchestrator() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop & tablet subtle 3D perspective parallax
      mm.add("(min-width: 768px)", () => {
        gsap.utils.toArray<HTMLElement>("[data-parallax-depth]").forEach((el) => {
          const depth = Number(el.dataset.parallaxDepth || "30");
          const rotateXDeg = Number(el.dataset.parallaxTilt || "0");

          gsap.fromTo(
            el,
            {
              y: depth,
              rotateX: rotateXDeg,
              transformPerspective: 1100,
            },
            {
              y: -depth,
              rotateX: -rotateXDeg,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.15,
              },
            }
          );
        });
      });

      // Lighter mobile parallax amplitude to preserve comfortable reading & 60fps
      mm.add("(max-width: 767px)", () => {
        gsap.utils.toArray<HTMLElement>("[data-parallax-depth]").forEach((el) => {
          const depth = Math.round(Number(el.dataset.parallaxDepth || "30") * 0.42);
          gsap.fromTo(
            el,
            { y: depth },
            {
              y: -depth,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.0,
              },
            }
          );
        });
      });
    });

    return () => {
      ctx.revert();
    };
  }, []);

  return null;
}
