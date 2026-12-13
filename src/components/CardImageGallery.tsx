"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize2, X, Layers } from "lucide-react";
import { weddingConfig } from "@/config/weddingConfig";
import { Card3DTilt } from "./Card3DTilt";
import { ShimmerDivider, RoyalLotusCrest } from "./RoyalOrnaments";
import { SideReveal } from "./ScrollReveal";

export function CardImageGallery() {
  const { cardImages, couple } = weddingConfig;
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"cover" | "details">("cover");

  useEffect(() => {
    if (!selectedImage) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedImage(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedImage]);

  return (
    <section
      id="printed-invitation"
      className="relative z-[10] w-full pt-10 pb-20 px-4 overflow-x-clip bg-gradient-to-b from-[#FFF7E6] via-[#FFFDF9] to-[#29091C]"
    >
      <div className="max-w-4xl mx-auto">
      {/* Section Header */}
      <SideReveal direction="left">
        <div className="text-center mb-8">
          <RoyalLotusCrest className="mb-2" />
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#4A0E2E]/10 border border-[#D4AF37]/50 text-[#9F1239] mb-3">
            <Layers className="w-3.5 h-3.5 text-[#9F1239]" />
            <span className="font-sans text-xs uppercase tracking-[0.22em] font-semibold">
              Original Invitation Card
            </span>
          </div>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#4A0E2E] tracking-wider">
            Royal Wedding Invitation
          </h2>
          <ShimmerDivider className="my-3" />
          <p className="font-cormorant italic text-base text-[#7A1D49] max-w-md mx-auto">
            Tap on either card to view in full crystal-clear resolution.
          </p>

          {/* Tab Switcher */}
          <div className="flex items-center justify-center gap-2 mt-6 font-sans">
            <button
              onClick={() => setActiveTab("cover")}
              className={`px-5 py-2 rounded-full text-xs uppercase tracking-wider font-semibold transition-all cursor-pointer ${
                activeTab === "cover"
                  ? "bg-gradient-to-r from-[#4A0E2E] to-[#7A1D49] text-[#FFF9E6] shadow-md font-bold"
                  : "bg-white text-[#4A0E2E] border border-[#D4AF37]/40 hover:bg-[#FFF3E0]"
              }`}
            >
              Front Cover Card
            </button>
            <button
              onClick={() => setActiveTab("details")}
              className={`px-5 py-2 rounded-full text-xs uppercase tracking-wider font-semibold transition-all cursor-pointer ${
                activeTab === "details"
                  ? "bg-gradient-to-r from-[#4A0E2E] to-[#7A1D49] text-[#FFF9E6] shadow-md font-bold"
                  : "bg-white text-[#4A0E2E] border border-[#D4AF37]/40 hover:bg-[#FFF3E0]"
              }`}
            >
              Ceremony Details Card
            </button>
          </div>
        </div>
      </SideReveal>

      {/* Card Display Container with 3D Tilt */}
      <SideReveal direction="right" delay={0.1}>
        <div className="flex justify-center">
        <Card3DTilt intensity={8} glare={true} className="max-w-2xl w-full">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            onClick={() => setSelectedImage(activeTab === "cover" ? cardImages.cover : cardImages.details)}
            className="group relative cursor-pointer rounded-3xl overflow-hidden shadow-[0_16px_42px_rgba(74,14,46,0.14)] border border-[#D4AF37]/45 w-full bg-white p-2.5"
          >
            {/* Card Image */}
            <div className="relative w-full aspect-[4/3] sm:aspect-[1.414/1]">
              <Image
                src={activeTab === "cover" ? cardImages.cover : cardImages.details}
                alt={`${couple.fullName} Wedding Invitation Card`}
                fill
                className="object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                sizes="(max-width: 768px) 100vw, 800px"
                priority
              />

              {/* Always-visible tap cue on touchscreens, smooth hover overlay on desktop */}
              <div className="md:hidden absolute bottom-2.5 right-2.5 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#29091C]/88 text-[#FDE68A] font-sans text-[10px] uppercase tracking-wider font-semibold border border-[#D4AF37]/50 shadow-md backdrop-blur-sm">
                <Maximize2 className="w-3 h-3 text-[#FDE68A]" />
                <span>Tap to Zoom</span>
              </div>
              <div className="hidden md:flex absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 items-center justify-center">
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 text-[#4A0E2E] font-serif text-xs uppercase tracking-wider font-semibold shadow-lg backdrop-blur-sm">
                  <Maximize2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Tap to Enlarge</span>
                </div>
              </div>
            </div>
          </motion.div>
        </Card3DTilt>
        </div>
      </SideReveal>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl max-h-[90vh] w-full h-full flex items-center justify-center"
            >
              <div className="relative w-full h-full max-h-[85vh]">
                <Image
                  src={selectedImage}
                  alt="Expanded Wedding Invitation Card"
                  fill
                  className="object-contain drop-shadow-2xl"
                  sizes="100vw"
                  priority
                />
              </div>

              {/* Close Button */}
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-2 right-2 p-3 rounded-full bg-black/60 text-white hover:bg-black/90 transition-colors shadow-lg cursor-pointer"
                aria-label="Close enlarged card"
              >
                <X className="w-6 h-6" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      </div>
    </section>
  );
}
