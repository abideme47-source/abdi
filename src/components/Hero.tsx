import { useState, useEffect, MouseEvent } from 'react';
import { MessageCircle, Phone, MapPin, ShieldCheck, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeroProps {
  onOpenAppointment: () => void;
}

const ROTATING_STATEMENTS = [
  "Advanced Specialty Care for Every Patient",
  "Where Precision Dentistry Meets Compassion",
  "Modern Technology. Expert Hands. Better Smiles.",
  "Comprehensive Dental Solutions Under One Roof",
  "Creating Healthy Smiles Through Advanced Dentistry"
];

export default function Hero({ onOpenAppointment }: HeroProps) {
  const [statementIndex, setStatementIndex] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      setStatementIndex((prev) => (prev + 1) % ROTATING_STATEMENTS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = (clientX / innerWidth - 0.5) * 20; // -10 to +10px
    const y = (clientY / innerHeight - 0.5) * 20;
    setMousePos({ x, y });
  };

  return (
    <section 
      id="home" 
      onMouseMove={handleMouseMove}
      className="relative min-h-[85vh] sm:min-h-[90vh] pt-24 sm:pt-32 lg:pt-36 pb-12 sm:pb-16 lg:pb-24 flex items-center overflow-hidden bg-[#FAFBF9] text-[#222222]"
    >
      {/* Background Soft Luxury Ambient Auras */}
      <div className="absolute top-1/4 right-10 w-[300px] sm:w-[550px] h-[300px] sm:h-[550px] rounded-full bg-[#008A4E]/10 blur-[100px] sm:blur-[140px] pointer-events-none animate-blob-1" />
      <div className="absolute bottom-10 left-10 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] rounded-full bg-[#D9A323]/10 blur-[110px] sm:blur-[150px] pointer-events-none animate-blob-2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-8 items-center">
          
          {/* Left Content Column */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7 flex flex-col justify-center space-y-6 sm:space-y-8"
          >
            {/* Headline with text-clipped metallic shine animation */}
            <div>
              <h1 className="font-serif-luxury text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-[#222222] leading-[1.1]">
                Excellence in{' '}
                <span className="inline-block relative whitespace-nowrap align-baseline">
                  <span 
                    className="font-display-italic font-normal select-none bg-clip-text text-transparent inline-block pb-1"
                    style={{
                      backgroundImage: 'linear-gradient(110deg, #D9A323 0%, #D9A323 35%, #FFFFFF 50%, #D9A323 65%, #D9A323 100%)',
                      backgroundSize: '250% 100%',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      animation: 'headline-text-shine 6s cubic-bezier(0.4, 0, 0.2, 1) infinite'
                    }}
                  >
                    Every Smile
                  </span>

                  {/* Underline accent */}
                  <span className="absolute bottom-1 left-0 right-0 h-[2px] bg-[#D9A323]/60 rounded-full" />
                </span>
              </h1>
            </div>

            {/* Rotating Statement System */}
            <motion.div 
              layout 
              transition={{ layout: { duration: 0.3, ease: "easeOut" } }}
              className="glass-panel px-4 sm:px-5 py-3 sm:py-3.5 rounded-2xl border border-[#008A4E]/15 flex items-center gap-2.5 sm:gap-3 shadow-sm bg-white"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-[#008A4E] shrink-0 animate-pulse" />
              <div className="relative w-full overflow-hidden min-h-[28px] flex items-center">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={statementIndex}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.45, ease: "easeInOut" }}
                    className="font-serif-luxury text-xs sm:text-base font-medium text-[#222222] tracking-wide"
                  >
                    {ROTATING_STATEMENTS[statementIndex]}
                  </motion.p>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Hero CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-1 sm:pt-2">
              {/* Primary CTA: WhatsApp */}
              <motion.button
                onClick={onOpenAppointment}
                whileHover={{ y: -3, scale: 1.02, boxShadow: "0 20px 30px -10px rgba(0, 138, 78, 0.35)" }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="group relative flex items-center justify-center gap-2.5 sm:gap-3 px-6 sm:px-8 py-3.5 sm:py-4 rounded-2xl bg-[#008A4E] hover:bg-[#006B3C] text-[#FFFFFF] font-bold text-sm sm:text-base shadow-xl transition-all"
              >
                <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[#FFFFFF] group-hover:rotate-12 transition-transform duration-300" />
                <span>WhatsApp</span>
              </motion.button>

              {/* Secondary CTA: Call */}
              <motion.a
                href="tel:0910892915"
                whileHover={{ y: -3, scale: 1.02, boxShadow: "0 15px 25px -10px rgba(0, 138, 78, 0.12)" }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="flex items-center justify-center gap-2.5 sm:gap-3 px-6 sm:px-8 py-3.5 sm:py-4 rounded-2xl bg-white hover:bg-[#DDF5EA] text-[#222222] font-semibold text-sm sm:text-base border border-[#008A4E]/25 shadow-sm backdrop-blur-md transition-colors hover:border-[#008A4E]"
              >
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-[#008A4E]" />
                <span>Call</span>
              </motion.a>
            </div>

            {/* Quick Trust Badges */}
            <div className="grid grid-cols-3 gap-1.5 sm:gap-3 pt-5 sm:pt-6 border-t border-[#222222]/10 text-[10px] xs:text-xs text-[#6B7280]">
              <motion.div whileHover={{ y: -2 }} transition={{ duration: 0.2 }} className="flex items-center gap-1.5 sm:gap-2 cursor-default">
                <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#008A4E] shrink-0" />
                <span className="font-medium text-[#222222]">Sterile Standard</span>
              </motion.div>
              <motion.div whileHover={{ y: -2 }} transition={{ duration: 0.2 }} className="flex items-center gap-1.5 sm:gap-2 cursor-default">
                <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D9A323] shrink-0" />
                <span className="font-medium text-[#222222]">Specialty Care</span>
              </motion.div>
              <motion.div whileHover={{ y: -2 }} transition={{ duration: 0.2 }} className="flex items-center gap-1.5 sm:gap-2 cursor-default">
                <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#008A4E] shrink-0" />
                <span className="font-medium text-[#222222]">Lideta, Addis Ababa</span>
              </motion.div>
            </div>

          </motion.div>

          {/* Right Column: Floating 3D Transparent Tooth PNG */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-5 relative flex justify-center items-center py-2 sm:py-6 group"
          >
            {/* Subtle Ambient Radial Glow Behind Tooth - Active on hover */}
            <div className="absolute w-56 h-56 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full bg-gradient-to-tr from-[#D9A323]/20 via-[#008A4E]/15 to-transparent blur-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Floating 3D Tooth PNG with soft float and slight mouse interaction */}
            <motion.div
              animate={{ 
                y: [0, -18, 0],
                x: mousePos.x,
                rotate: [0, 1.5, -1.5, 0]
              }}
              transition={{
                y: { duration: 6, ease: "easeInOut", repeat: Infinity },
                x: { duration: 0.5, ease: "easeOut" },
                rotate: { duration: 8, ease: "easeInOut", repeat: Infinity }
              }}
              className="relative w-48 sm:w-64 md:w-72 lg:w-96 xl:w-[420px] max-w-[65vw] sm:max-w-none aspect-square flex items-center justify-center filter drop-shadow-[0_25px_35px_rgba(0,138,78,0.18)] select-none"
            >
              <img 
                src="https://static.vecteezy.com/system/resources/thumbnails/050/907/602/small/3d-rendered-white-tooth-isolated-on-transparent-background-png.png" 
                alt="3D White Tooth Dr Abdi Specialty Dental" 
                className="w-full h-full object-contain pointer-events-none"
                loading="eager"
              />
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

