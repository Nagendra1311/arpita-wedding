"use client";

import React from "react";
import { Shirt, Sparkles } from "lucide-react";
import { weddingConfig } from "@/config/weddingConfig";
import { Card3DTilt } from "./Card3DTilt";
import { ShimmerDivider, RoyalLotusCrest } from "./RoyalOrnaments";
import { SideReveal } from "./ScrollReveal";

const PALETTE_SWATCHES: Record<string, { color: string; label: string; lightBorder?: boolean }[]> = {
  Sangeet: [
    { color: "#3D0C26", label: "Burgundy" },
    { color: "#581C87", label: "Plum" },
    { color: "#D4AF37", label: "Gold" },
  ],
  Haldi: [
    { color: "#FACC15", label: "Marigold" },
    { color: "#FDE68A", label: "Pastel" },
    { color: "#F59E0B", label: "Saffron" },
  ],
  Wedding: [
    { color: "#881337", label: "Crimson" },
    { color: "#D4AF37", label: "Gold" },
    { color: "#FDF2F8", label: "Ivory", lightBorder: true },
  ],
};

export function WardrobePlanner3D() {
  const { events } = weddingConfig;

  return (
    <section id="wardrobe-planner" className="relative w-full max-w-5xl mx-auto py-14 px-4 overflow-hidden">
      <SideReveal direction="right">
        <div className="text-center mb-10">
          <RoyalLotusCrest className="mb-2" />
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#4A0E2E]/10 border border-[#D4AF37]/50 text-[#9F1239] text-xs font-serif uppercase tracking-[0.25em] font-semibold mb-3">
            <Shirt className="w-3.5 h-3.5 text-[#B45309]" />
            <span>Wardrobe Planner</span>
          </div>
          <h2 className="font-serif text-3xl md:text-4xl font-extrabold text-[#4A0E2E] tracking-wider">
            Attire Inspirations
          </h2>
          <ShimmerDivider className="my-3" />
          <p className="font-cormorant italic text-base text-[#7A1D49]">
            Curated color palettes and dress inspirations for each celebratory ritual.
          </p>
        </div>
      </SideReveal>

      {/* 3D CARDS GRID (Sides slide in cleanly) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {events.map((evt, idx) => {
          const swatches = PALETTE_SWATCHES[evt.title] || [];
          const slideDir: "left" | "up" | "right" = idx === 0 ? "left" : idx === 2 ? "right" : "up";

          return (
            <SideReveal key={evt.title} direction={slideDir} delay={idx * 0.1} className="h-full">
              <Card3DTilt intensity={8} glare={true} className="h-full">
                <div
                  className="h-full rounded-3xl p-6 pt-8 bg-gradient-to-b from-white via-[#FFFDF9] to-[#FFF6FA] border border-[#D4AF37]/50 shadow-[0_16px_40px_rgba(74,14,46,0.09)] flex flex-col justify-between text-center relative overflow-hidden"
                >
                <div
                  className="absolute inset-x-0 top-0 h-2"
                  style={{ background: `linear-gradient(90deg, ${evt.accentColor}, #D4AF37, ${evt.accentColor})` }}
                />

                <div>
                  <div
                    className="inline-block px-4 py-1 rounded-full text-white font-serif text-[11px] uppercase tracking-widest font-bold mb-3 shadow-sm"
                    style={{ backgroundColor: evt.accentColor }}
                  >
                    {evt.title}
                  </div>

                  <p className="font-serif text-xs font-bold text-[#4A0E2E] tracking-wider">
                    {evt.date} &bull; {evt.time}
                  </p>

                  {/* Theme box */}
                  <div className="my-4 p-3 rounded-2xl bg-[#FFF9FB] border border-[#D4AF37]/30">
                    <span className="text-[10px] font-serif uppercase tracking-widest text-[#B45309] block font-bold">
                      Theme
                    </span>
                    <span className="font-serif text-sm font-bold text-[#4A0E2E] block mt-0.5">
                      {evt.theme}
                    </span>
                  </div>

                  {/* Dress Code */}
                  <p className="font-cormorant italic text-base font-bold text-[#521334]">
                    {evt.dressCode}
                  </p>
                </div>

                {/* Labeled Color Palette Swatches */}
                <div className="mt-5 pt-4 border-t border-stone-200/80 flex flex-col items-center">
                  <span className="text-[10px] font-serif uppercase tracking-widest text-stone-500 mb-2.5 font-bold">
                    Suggested Palette
                  </span>
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    {swatches.map((swatch) => (
                      <div
                        key={swatch.label}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FFF9FB] border border-stone-200 text-[10px] font-serif font-semibold text-[#4A0E2E]"
                      >
                        <span
                          className={`w-3 h-3 rounded-full shrink-0 ${
                            swatch.lightBorder ? "border border-stone-300" : "border border-white shadow-sm"
                          }`}
                          style={{ backgroundColor: swatch.color }}
                        />
                        <span>{swatch.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card3DTilt>
          </SideReveal>
          );
        })}
      </div>

      {/* Gracious Note matching printed invitation card */}
      <p className="mt-6 text-center font-cormorant italic text-sm text-[#7A1D49] flex items-center justify-center gap-1.5">
        <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
        <span>The guide is suggestive &mdash; please feel free to dress comfortably and celebrate joyfully!</span>
      </p>
    </section>
  );
}
