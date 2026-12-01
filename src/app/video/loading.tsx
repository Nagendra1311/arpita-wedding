export default function VideoLoading() {
  return (
    <div className="relative w-full h-[100dvh] bg-[#060504] flex flex-col items-center justify-center p-6 text-center select-none overflow-hidden">
      <div className="w-16 h-16 rounded-full border-2 border-[#D4AF37]/30 border-t-[#FDE68A] animate-spin mb-5 shadow-[0_0_25px_rgba(212,175,55,0.25)]" />
      <p className="font-serif text-xs uppercase tracking-[0.28em] text-[#FDE68A] font-semibold">
        Loading Video Invitation
      </p>
      <p className="font-cormorant italic text-sm text-[#FDE68A]/70 mt-1">
        Arpita &amp; Manish
      </p>
    </div>
  );
}
