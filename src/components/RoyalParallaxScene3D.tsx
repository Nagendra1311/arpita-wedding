"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Generates a soft warm radial bokeh sprite texture once in memory.
 */
function createGoldBokehTexture(): THREE.CanvasTexture | null {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const half = size / 2;
  const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0, "rgba(255, 250, 225, 1)");
  grad.addColorStop(0.28, "rgba(253, 230, 138, 0.72)");
  grad.addColorStop(0.65, "rgba(212, 175, 55, 0.22)");
  grad.addColorStop(1, "rgba(212, 175, 55, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Lazy-loaded Three.js 3D parallax layer placed behind the main invitation cards.
 * Moves three distinct spatial strata (gold bokeh dust, faceted rose/gold crystals,
 * and delicate celestial mandala rings) in sync with GSAP ScrollTrigger + subtle pointer parallax.
 */
export function RoyalParallaxScene3D() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const container = containerRef.current;
    if (!container) return;

    gsap.registerPlugin(ScrollTrigger);

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: window.innerWidth >= 768,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const isMobile = window.innerWidth < 768;
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.4 : 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);

    const canvasEl = renderer.domElement;
    canvasEl.style.width = "100%";
    canvasEl.style.height = "100%";
    canvasEl.style.pointerEvents = "none";
    container.appendChild(canvasEl);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      48,
      window.innerWidth / window.innerHeight,
      0.1,
      80
    );
    camera.position.set(0, 0, 14);

    // Subtle warm luxury lighting for the beveled gold gems
    const ambientLight = new THREE.AmbientLight(0xfff6e0, 1.35);
    scene.add(ambientLight);

    const goldKeyLight = new THREE.DirectionalLight(0xfde68a, 1.8);
    goldKeyLight.position.set(6, 8, 10);
    scene.add(goldKeyLight);

    const roseRimLight = new THREE.DirectionalLight(0xe11d48, 0.9);
    roseRimLight.position.set(-7, -4, 6);
    scene.add(roseRimLight);

    const bokehTexture = createGoldBokehTexture();

    // 1. Multi-depth 3D floating gold bokeh & ember dust strata
    const dustCount = isMobile ? 70 : 150;
    const dustGeo = new THREE.BufferGeometry();
    const dustPositions = new Float32Array(dustCount * 3);
    const dustColors = new Float32Array(dustCount * 3);

    const palette = [
      new THREE.Color("#D4AF37"),
      new THREE.Color("#FDE68A"),
      new THREE.Color("#F59E0B"),
      new THREE.Color("#FB7185"),
    ];

    for (let i = 0; i < dustCount; i++) {
      const i3 = i * 3;
      dustPositions[i3] = (Math.random() - 0.5) * 24;
      dustPositions[i3 + 1] = (Math.random() - 0.5) * 28;
      dustPositions[i3 + 2] = (Math.random() - 0.5) * 22 - 2; // span deep z=-13 .. +9

      const col = palette[i % palette.length];
      dustColors[i3] = col.r;
      dustColors[i3 + 1] = col.g;
      dustColors[i3 + 2] = col.b;
    }

    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
    dustGeo.setAttribute("color", new THREE.BufferAttribute(dustColors, 3));

    const dustMat = new THREE.PointsMaterial({
      size: isMobile ? 0.28 : 0.34,
      map: bokehTexture || undefined,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });

    const dustPoints = new THREE.Points(dustGeo, dustMat);
    scene.add(dustPoints);

    // 2. Outer-margin 3D Filigree Rings & Faceted Champagne Gems
    const ornamentsGroup = new THREE.Group();
    scene.add(ornamentsGroup);

    const ringGeo = new THREE.TorusGeometry(1.7, 0.025, 10, 48);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      metalness: 0.85,
      roughness: 0.24,
      transparent: true,
      opacity: 0.42,
    });

    const gemGeo = new THREE.OctahedronGeometry(0.24, 0);
    const gemMat = new THREE.MeshStandardMaterial({
      color: 0xfde68a,
      emissive: 0x4a0e2e,
      emissiveIntensity: 0.25,
      metalness: 0.9,
      roughness: 0.16,
      transparent: true,
      opacity: 0.65,
    });

    interface FloatingOrnament {
      mesh: THREE.Object3D;
      baseY: number;
      rotSpeedX: number;
      rotSpeedY: number;
      floatSpeed: number;
      phase: number;
    }

    const floatingItems: FloatingOrnament[] = [];

    // Left & Right celestial rings framed cleanly outside center content column
    const ringConfigs = isMobile
      ? [
          { x: -3.2, y: 3.4, z: -5.5, scale: 0.85 },
          { x: 3.3, y: -3.6, z: -6.5, scale: 0.95 },
        ]
      : [
          { x: -7.2, y: 2.8, z: -3.5, scale: 1.05 },
          { x: 7.4, y: -1.6, z: -4.2, scale: 1.2 },
          { x: -6.8, y: -6.8, z: -6.0, scale: 0.9 },
          { x: 7.0, y: 5.8, z: -7.2, scale: 0.8 },
        ];

    ringConfigs.forEach((cfg, idx) => {
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.set(cfg.x, cfg.y, cfg.z);
      ring.scale.setScalar(cfg.scale);
      ring.rotation.set(0.5 + idx * 0.3, idx * 0.6, 0);
      ornamentsGroup.add(ring);

      floatingItems.push({
        mesh: ring,
        baseY: cfg.y,
        rotSpeedX: 0.08 + idx * 0.02,
        rotSpeedY: 0.14 + idx * 0.03,
        floatSpeed: 0.6 + idx * 0.15,
        phase: idx * 1.4,
      });
    });

    // Small faceted 3D gold diamonds in mid-depth margins
    const gemCount = isMobile ? 6 : 12;
    for (let i = 0; i < gemCount; i++) {
      const gem = new THREE.Mesh(gemGeo, gemMat);
      const side = i % 2 === 0 ? -1 : 1;
      const xSpread = isMobile
        ? side * (2.1 + Math.random() * 1.8)
        : side * (5.2 + Math.random() * 4.0);
      const baseY = (Math.random() - 0.5) * 18;
      const z = -1 - Math.random() * 8;
      gem.position.set(xSpread, baseY, z);
      gem.scale.setScalar(0.65 + Math.random() * 0.65);
      ornamentsGroup.add(gem);

      floatingItems.push({
        mesh: gem,
        baseY,
        rotSpeedX: 0.35 + Math.random() * 0.4,
        rotSpeedY: 0.45 + Math.random() * 0.4,
        floatSpeed: 0.9 + Math.random() * 0.5,
        phase: Math.random() * Math.PI * 2,
      });
    }

    // GSAP ScrollTrigger drives smooth 3D scroll progress
    const scrollState = { progress: 0 };
    const scrollCtx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.9,
        onUpdate: (self) => {
          scrollState.progress = self.progress;
        },
      });
    });

    // Gentle desktop pointer parallax
    const pointerTarget = { x: 0, y: 0 };
    const pointerSmooth = { x: 0, y: 0 };

    const handlePointerMove = (e: MouseEvent) => {
      if (isMobile) return;
      pointerTarget.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerTarget.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!renderer) return;
      const width = window.innerWidth;
      const height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, width < 768 ? 1.4 : 2));
      renderer.setSize(width, height);
    };
    window.addEventListener("resize", handleResize);

    let animId = 0;
    const clock = new THREE.Clock();
    let elapsed = 0;

    const animate = () => {
      if (document.hidden || !renderer) {
        clock.getDelta();
        animId = requestAnimationFrame(animate);
        return;
      }

      const delta = Math.min(clock.getDelta(), 0.05);
      elapsed += delta;

      // Smooth pointer parallax easing
      pointerSmooth.x += (pointerTarget.x - pointerSmooth.x) * 0.05;
      pointerSmooth.y += (pointerTarget.y - pointerSmooth.y) * 0.05;

      // 3D Parallax Scrolling camera + layered world travel
      const p = scrollState.progress;
      camera.position.x = pointerSmooth.x * 0.65;
      camera.position.y = -pointerSmooth.y * 0.45 - p * 4.8;
      camera.position.z = 14 - Math.sin(p * Math.PI) * 2.2;
      camera.rotation.y = -pointerSmooth.x * 0.03;
      camera.rotation.x = pointerSmooth.y * 0.025 + p * 0.08;

      // Differential depth parallax between stars & filigree ornaments
      dustPoints.rotation.y = elapsed * 0.018 + p * 0.45;
      dustPoints.position.y = p * 2.4;

      ornamentsGroup.position.y = p * 1.4;
      ornamentsGroup.rotation.z = p * 0.18;

      for (let i = 0; i < floatingItems.length; i++) {
        const item = floatingItems[i];
        item.mesh.rotation.x += item.rotSpeedX * delta;
        item.mesh.rotation.y += item.rotSpeedY * delta;
        item.mesh.position.y =
          item.baseY + Math.sin(elapsed * item.floatSpeed + item.phase) * 0.35;
      }

      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
      scrollCtx.revert();
      dustGeo.dispose();
      dustMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      gemGeo.dispose();
      gemMat.dispose();
      bokehTexture?.dispose();
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 z-[4] overflow-hidden"
      aria-hidden="true"
    />
  );
}

export default RoyalParallaxScene3D;
