import { MessageCircle } from 'lucide-react';

interface FloatingWhatsAppProps {
  onOpenAppointment: () => void;
}

export default function FloatingWhatsApp({ onOpenAppointment }: FloatingWhatsAppProps) {
  return (
    <div className="fixed bottom-6 right-6 z-40 group">
      {/* Subtle Glow - Hover Only */}
      <div className="absolute -inset-1 rounded-full bg-[#008A4E]/30 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

      {/* Floating Button */}
      <button
        onClick={onOpenAppointment}
        className="relative flex items-center gap-2.5 px-4 py-3.5 sm:px-5 sm:py-4 rounded-full bg-[#008A4E] hover:bg-[#006B3C] text-[#FFFFFF] font-bold border border-[#006B3C] shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105 active:scale-95"
        aria-label="WhatsApp"
      >
        <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-[#FFFFFF]">
          <MessageCircle className="w-5 h-5 text-[#FFFFFF]" />
        </div>

        <span className="hidden sm:inline-block font-bold text-xs sm:text-sm tracking-wide text-[#FFFFFF]">
          WhatsApp
        </span>
      </button>
    </div>
  );
}
