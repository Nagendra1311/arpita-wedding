"use client";

import React from "react";
import { Heart, Music, Sun, Utensils, Calendar, Clock } from "lucide-react";
import { weddingConfig } from "@/config/weddingConfig";
import { Card3DTilt } from "./Card3DTilt";
import { DiwaliCrackers } from "./DiwaliCrackers";
import { ShimmerDivider, RoyalLotusCrest } from "./RoyalOrnaments";
import { SideReveal } from "./ScrollReveal";

const EVENT_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Music,
  Sun,
  Heart,
  Utensils,
};

export function WeddingEvents3D() {
  const { events } = weddingConfig;

  const getCalendarLink = (title: string, calDate: string) => {
    const text = encodeURIComponent(`${title} - ${weddingConfig.couple.fullName} Wedding`);
    const details = encodeURIComponent(
      `Celebrating ${title} of ${weddingConfig.couple.fullName}!\nVenue: ${weddingConfig.event.venueName}, ${weddingConfig.event.venueAddress}`
    );
    const location = encodeURIComponent(`${weddingConfig.event.venueName}, ${weddingConfig.event.venueAddress}`);
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${text}&dates=${calDate}&details=${details}&location=${location}`;
  };

  return (
    <section id="wedding-events" className="relative w-full max-w-5xl mx-auto py-14 px-4 overflow-hidden">
      {/* DIWALI CRACKERS & SPARKLERS FESTIVE BACKGROUND */}
      <DiwaliCrackers />

      <div className="relative z-10">
        {/* Editorial Header */}
        <SideReveal direction="right">
          <div className="text-center mb-10">
            <RoyalLotusCrest className="mb-2" />
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#4A0E2E]/10 border border-[#D4AF37]/50 text-[#9F1239] text-xs font-serif uppercase tracking-[0.25em] font-semibold mb-3">
              <Heart className="w-3.5 h-3.5 fill-[#BE123C] text-[#BE123C]" />
              <span>Ceremonial Itinerary</span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-extrabold text-[#4A0E2E] tracking-wider">
              Be a Part of Our Special Celebrations
            </h2>
            <ShimmerDivider className="my-3" />
            <p className="font-cormorant italic text-base text-[#7A1D49]">
              Two unforgettable days of sacred rituals, music, colors, and blessings.
            </p>
          </div>
        </SideReveal>

        {/* HORIZONTAL TIMELINE CONNECTOR ON DESKTOP */}
        <div className="relative">
          <div className="hidden md:block absolute top-14 left-16 right-16 h-[1.5px] bg-gradient-to-r from-[#BE123C]/30 via-[#D4AF37] to-[#881337]/30 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
            {events.map((item, idx) => {
              const IconComponent = EVENT_ICONS[item.icon] || Heart;
              const bgGradient = item.bgGradient || "from-[#881337]/10 via-[#FFFDF9] to-[#FCEDF2]";
              const glowColor = item.glowColor || "rgba(212, 175, 55, 0.35)";
              const calDate = item.calDate || "20270118T123000Z/20270118T183000Z";
              const slideDir: "left" | "up" | "right" = idx === 0 ? "left" : idx === 2 ? "right" : "up";

              return (
                <SideReveal key={item.title} direction={slideDir} delay={idx * 0.1} className="h-full">
                  <Card3DTilt intensity={8} glare={true} className="h-full">
                    <div
                      className={`h-full flex flex-col justify-between p-6 rounded-3xl bg-gradient-to-b ${bgGradient} backdrop-blur-md border ${
                        item.isMain ? "border-[#D4AF37] ring-2 ring-[#D4AF37]/35" : "border-[#D4AF37]/45"
                      } shadow-[0_16px_40px_rgba(74,14,46,0.1)] relative group overflow-hidden text-center`}
                    >
                    {/* Gold top highlight bar */}
                    <div className="absolute inset-x-4 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />

                    {/* Day Step Tag */}
                    <div className="flex justify-center mb-4">
                      <span className="px-3 py-0.5 rounded-full bg-white/90 border border-[#D4AF37]/40 text-[10px] font-serif uppercase tracking-[0.2em] font-bold text-[#7A1D49]">
                        Ceremony 0{idx + 1}
                      </span>
                    </div>

                    {/* Top Content */}
                    <div className="flex flex-col items-center">
                      <div
                        className="relative w-16 h-16 rounded-full flex items-center justify-center shadow-lg border-2 border-white mb-4 transition-transform duration-300 group-hover:scale-110"
                        style={{
                          backgroundColor: item.accentColor,
                          boxShadow: `0 8px 25px ${glowColor}`,
                        }}
                      >
                        <IconComponent className="w-7 h-7 text-white drop-shadow-md" />
                        {item.isMain && (
                          <span className="absolute -top-1 -right-1 flex h-5 w-5 rounded-full bg-[#FDE68A] border border-[#881337] items-center justify-center text-[10px] font-bold text-[#881337] shadow">
                            ★
                          </span>
                        )}
                      </div>

                      <h3 className="font-serif text-2xl font-extrabold text-[#4A0E2E] tracking-wider uppercase">
                        {item.title}
                      </h3>

                      <div className="mt-1 font-serif text-xs font-bold text-[#881337] tracking-wider">
                        {item.date}
                      </div>

                      <div className="my-3 py-1.5 px-4 rounded-full bg-white/85 border border-[#D4AF37]/50 text-xs font-serif text-[#7A1D49] font-bold inline-flex items-center gap-1.5 shadow-sm">
                        <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                        <span>{item.timingDetail ? `${item.time} • ${item.timingDetail}` : item.time}</span>
                      </div>

                      <p className="font-cormorant italic text-sm text-[#521334] leading-snug mb-3">
                        {item.description}
                      </p>

                      {/* Theme & Dress Code Card */}
                      <div className="p-3.5 rounded-2xl bg-white/80 border border-[#D4AF37]/30 w-full text-center shadow-inner">
                        <div className="mb-2">
                          <span className="text-[10px] uppercase font-serif tracking-widest text-[#B45309] block font-bold">
                            Theme
                          </span>
                          <span className="font-serif text-sm font-bold text-[#4A0E2E] block mt-0.5">
                            {item.theme}
                          </span>
                        </div>
                        <div className="pt-2 border-t border-[#D4AF37]/20">
                          <span className="text-[10px] uppercase font-serif tracking-wider text-stone-500 block font-semibold">
                            Dress Code
                          </span>
                          <span className="font-cormorant italic text-sm font-bold text-[#7A1D49] block mt-0.5">
                            {item.dressCode}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Add to Calendar Button */}
                    <div className="mt-5">
                      <a
                        href={getCalendarLink(item.title, calDate)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full bg-[#4A0E2E] hover:bg-[#5D123A] text-[#FDE68A] text-xs font-serif uppercase tracking-wider font-bold border border-[#D4AF37]/70 shadow-md transition-all duration-300"
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        <span>Add to Calendar</span>
                      </a>
                    </div>
                  </div>
                </Card3DTilt>
              </SideReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
