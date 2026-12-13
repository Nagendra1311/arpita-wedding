"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Send, X, Sparkles, MessageCircle, Phone } from "lucide-react";
import { weddingConfig } from "@/config/weddingConfig";
import { triggerCelebration } from "./CelebrationEffects";
import { Card3DTilt } from "./Card3DTilt";
import { SideReveal } from "./ScrollReveal";

export function RsvpEnvelope3D() {
  const { couple, rsvp } = weddingConfig;
  const [showWishesModal, setShowWishesModal] = useState(false);
  const [guestName, setGuestName] = useState("");
  const [guestCount, setGuestCount] = useState("2");
  const [customWish, setCustomWish] = useState("");
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);

  useEffect(() => {
    if (!showWishesModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowWishesModal(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showWishesModal]);

  const handleAttending = () => {
    triggerCelebration(0.5, 0.6);
    window.dispatchEvent(
      new CustomEvent("royal:firework-burst", { detail: { type: "rsvpSpecial" } })
    );
    const msg = encodeURIComponent(
      `Dear ${couple.fullName}, we are delighted to attend your wedding celebration! Wishing you both a lifetime of love and joy! ❤️\n\n#ManniKiMini`
    );
    window.open(`https://wa.me/${rsvp.whatsappNumber}?text=${msg}`, "_blank", "noopener,noreferrer");
  };

  const handleSendWish = (e: React.FormEvent) => {
    e.preventDefault();
    triggerCelebration(0.5, 0.6);
    window.dispatchEvent(
      new CustomEvent("royal:firework-burst", { detail: { type: "rsvpSpecial" } })
    );
    const namePart = guestName.trim() ? `From: ${guestName.trim()}\n` : "";
    const guestsPart = `Guests Attending: ${guestCount}\n\n`;
    const wishBody = customWish.trim() || "Sending you our heartfelt blessings on your special day!";
    const msg = encodeURIComponent(
      `Dearest ${couple.fullName},\n\n${namePart}${guestsPart}${wishBody}\n\nWith love and blessings for #ManniKiMini!`
    );
    window.open(`https://wa.me/${rsvp.whatsappNumber}?text=${msg}`, "_blank", "noopener,noreferrer");
    setShowWishesModal(false);
  };

  return (
    <section id="rsvp-section" className="relative w-full py-16 sm:py-24 px-4 text-white overflow-x-clip">
      {/* Night Royal Plum Background (z-[1]) so z-[5] RSVP Fireworks illuminate behind card */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#3B0A24] via-[#29091C] to-[#1F0615]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-14 z-[11] bg-gradient-to-b from-[#FFF9FB] to-transparent"
        aria-hidden="true"
      />
      {/* Subtle Top & Bottom Gold Borders */}
      <div className="pointer-events-none absolute top-0 inset-x-0 h-[1px] z-[12] bg-gradient-to-r from-transparent via-[#FDE68A]/70 to-transparent" />
      <div className="pointer-events-none absolute bottom-0 inset-x-0 h-[1px] z-[12] bg-gradient-to-r from-transparent via-[#FDE68A]/70 to-transparent" />

      <div className="relative z-[20] max-w-4xl mx-auto">
        <Card3DTilt intensity={5} glare={false}>
          <div className="rounded-3xl bg-[#29091C]/80 backdrop-blur-md p-6 sm:p-10 border border-[#FDE68A]/45 shadow-[0_25px_65px_rgba(0,0,0,0.45)]">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              {/* LEFT: 3D INTERACTIVE ENVELOPE WITH OPENING FLAP (Slides from Left) */}
              <SideReveal direction="left" delay={0.1} className="md:col-span-5 flex justify-center py-4">
                <div
                  className="relative w-56 sm:w-64 aspect-[1.35/1] cursor-pointer select-none group"
                  style={{ perspective: "1000px" }}
                  onMouseEnter={() => setIsEnvelopeOpen(true)}
                  onMouseLeave={() => setIsEnvelopeOpen(false)}
                  onClick={() => setIsEnvelopeOpen(!isEnvelopeOpen)}
                >
                  {/* Envelope Base Body */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-[#FFFDF9] to-[#FCE7F3] p-2 border-2 border-[#FDE68A]/80 shadow-[0_20px_45px_rgba(0,0,0,0.45)] flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-2 rounded-xl bg-gradient-to-tr from-[#FDE68A]/20 via-[#BE123C]/10 to-[#FDE68A]/30" />

                    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 150" fill="none">
                      <path d="M0 150 L85 80" stroke="rgba(180, 83, 9, 0.25)" strokeWidth="1.5" />
                      <path d="M200 150 L115 80" stroke="rgba(180, 83, 9, 0.25)" strokeWidth="1.5" />
                    </svg>

                    {/* Inside Invitation Letter */}
                    <motion.div
                      animate={{
                        y: isEnvelopeOpen ? -36 : 0,
                        scale: isEnvelopeOpen ? 1.04 : 0.95,
                      }}
                      transition={{ type: "spring", stiffness: 260, damping: 20 }}
                      className="absolute inset-x-4 top-4 bottom-4 rounded-xl bg-gradient-to-b from-[#FFFDF9] to-[#FFF5F8] border border-[#D4AF37]/70 shadow-lg p-3 flex flex-col items-center justify-center z-10"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] mb-1" />
                      <span className="font-serif text-[11px] font-bold text-[#4A0E2E] uppercase tracking-wider">
                        {couple.fullName}
                      </span>
                      <span className="font-cormorant italic text-[10px] text-[#7A1D49]">
                        Cordially Invites You
                      </span>
                      <span className="font-serif text-[9px] text-[#B45309] font-bold tracking-widest mt-1">
                        18 JAN 2027
                      </span>
                    </motion.div>
                  </div>

                  {/* 3D Top Flap */}
                  <motion.div
                    animate={{
                      rotateX: isEnvelopeOpen ? -140 : 0,
                    }}
                    transition={{ type: "spring", stiffness: 220, damping: 18 }}
                    style={{ transformOrigin: "top center", transformStyle: "preserve-3d" }}
                    className="absolute inset-x-0 top-0 h-1/2 z-20 pointer-events-none"
                  >
                    <svg className="w-full h-full drop-shadow-md" viewBox="0 0 200 75" preserveAspectRatio="none">
                      <polygon points="0,0 200,0 100,75" fill="#FFFDF9" stroke="#FDE68A" strokeWidth="2" />
                    </svg>

                    {/* Gold Wax Seal */}
                    <motion.div
                      animate={{
                        scale: isEnvelopeOpen ? 0.8 : 1,
                        opacity: isEnvelopeOpen ? 0.3 : 1,
                      }}
                      className="absolute top-[48px] left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-gradient-to-br from-[#FFFBEB] via-[#D4AF37] to-[#785311] p-0.5 shadow-[0_8px_20px_rgba(0,0,0,0.4)] flex items-center justify-center border-2 border-[#FEF3C7] pointer-events-auto cursor-pointer"
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsEnvelopeOpen(!isEnvelopeOpen);
                      }}
                    >
                      <div className="w-full h-full rounded-full bg-gradient-to-tr from-[#946A17] via-[#D4AF37] to-[#FFFBEB] flex items-center justify-center shadow-inner">
                        <Heart className="w-5 h-5 fill-[#FFFBEB] text-[#FFFBEB] drop-shadow-md" />
                      </div>
                    </motion.div>
                  </motion.div>
                </div>
              </SideReveal>

              {/* RIGHT: HEADING, CTAS & DIRECT WHATSAPP/PHONE CONTACT (Slides from Right) */}
              <SideReveal direction="right" delay={0.15} className="md:col-span-7 flex flex-col justify-center text-center md:text-left">
                <span className="font-serif text-[11px] uppercase tracking-[0.25em] text-[#FDE68A] font-bold mb-1">
                  Kindly Respond
                </span>

                <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-white tracking-wide">
                  Will You Be There?
                </h2>

                <p className="font-cormorant italic text-base sm:text-lg text-[#FCE7F3]/90 mt-2 mb-6">
                  Your presence and warm blessings mean the world to us. Let us know you&apos;re joining!
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-3">
                  <button
                    onClick={handleAttending}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#FDE68A] to-[#D4AF37] text-[#2C061A] font-serif text-xs uppercase tracking-wider font-bold shadow-[0_8px_25px_rgba(212,175,55,0.4)] hover:brightness-110 active:scale-95 transition-all cursor-pointer"
                  >
                    <Heart className="w-4 h-4 fill-[#4A0E2E] text-[#4A0E2E]" />
                    <span>Yes, I&apos;m Attending</span>
                  </button>

                  <button
                    onClick={() => setShowWishesModal(true)}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white/15 hover:bg-white/25 text-white border border-[#FDE68A]/60 font-serif text-xs uppercase tracking-wider font-bold shadow-md active:scale-95 transition-all cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5 text-[#FDE68A]" />
                    <span>Send Wishes &amp; RSVP</span>
                  </button>
                </div>

                {/* Direct Contact strip */}
                <div className="mt-6 pt-4 border-t border-white/15 flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs font-serif text-[#FFF9E6]/90">
                  <a
                    href={`https://wa.me/${rsvp.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#FDE68A] transition-colors font-semibold"
                  >
                    <MessageCircle className="w-4 h-4 text-[#25D366] fill-[#25D366]" />
                    <span>WhatsApp: {rsvp.phoneFormatted || "+91 70658 91834"}</span>
                  </a>
                  <span className="text-white/30">|</span>
                  <a
                    href={`tel:+${rsvp.whatsappNumber}`}
                    className="inline-flex items-center gap-1.5 hover:text-[#FDE68A] transition-colors font-semibold"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#FDE68A]" />
                    <span>Call Us</span>
                  </a>
                </div>
              </SideReveal>
            </div>
          </div>
        </Card3DTilt>
      </div>

      {/* SEND WISHES MODAL */}
      <AnimatePresence>
        {showWishesModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
            onClick={() => setShowWishesModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-3xl bg-gradient-to-b from-[#FFFDF9] to-[#FDF2F7] text-[#2C061A] p-6 sm:p-8 border-2 border-[#D4AF37]/60 shadow-2xl"
            >
              <button
                onClick={() => setShowWishesModal(false)}
                className="absolute top-4 right-4 p-2 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center mb-5">
                <span className="text-xs font-serif uppercase tracking-[0.2em] text-[#B45309] font-bold">
                  Warmest Blessings
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#4A0E2E] mt-1">
                  Send Your Wishes
                </h3>
              </div>

              <form onSubmit={handleSendWish} className="space-y-4">
                <div>
                  <label className="block text-xs font-serif uppercase tracking-wider text-stone-700 mb-1 font-semibold">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="e.g. Rahul & Family"
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/30 outline-none text-sm bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-serif uppercase tracking-wider text-stone-700 mb-1 font-semibold">
                    Number of Guests Attending
                  </label>
                  <select
                    value={guestCount}
                    onChange={(e) => setGuestCount(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/30 outline-none text-sm bg-white"
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4+">4+ Guests (Family)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-serif uppercase tracking-wider text-stone-700 mb-1 font-semibold">
                    Your Blessing / Message
                  </label>
                  <textarea
                    rows={3}
                    value={customWish}
                    onChange={(e) => setCustomWish(e.target.value)}
                    placeholder="Wishing you a lifetime of love and happiness together..."
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/30 outline-none text-sm bg-white resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-gradient-to-r from-[#4A0E2E] via-[#6B1D45] to-[#4A0E2E] text-[#FDE68A] border border-[#D4AF37]/70 font-serif text-xs uppercase tracking-wider font-bold shadow-lg hover:brightness-110 active:scale-95 transition-all cursor-pointer"
                >
                  Send Blessing via WhatsApp &rarr;
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
