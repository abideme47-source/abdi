import { useState, useEffect } from 'react';
import { Phone, MessageCircle, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  onOpenAppointment: () => void;
}

export default function Navbar({ onOpenAppointment }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      const sections = ['home', 'services', 'contact'];
      const scrollPosition = window.scrollY + 250;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Services', id: 'services' },
    { name: 'Contact', id: 'contact' },
  ];

  const scrollTo = (id: string) => {
    setIsMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
          isScrolled
            ? 'py-3 sm:py-4 px-4 sm:px-8 max-w-7xl mx-auto top-2 sm:top-4'
            : 'py-4 sm:py-6 px-4 sm:px-12'
        }`}
      >
        <div
          className={`transition-all duration-500 rounded-2xl backdrop-blur-2xl ${
            isScrolled
              ? 'bg-[#FFFFFF]/95 border border-[#008A4E]/20 shadow-[0_8px_32px_rgba(0,138,78,0.08)] px-4 sm:px-6 py-2.5'
              : 'bg-[#FFFFFF]/85 border border-[#008A4E]/15 shadow-sm px-4 sm:px-6 py-2.5'
          }`}
        >
          <div className="flex items-center justify-between">
            {/* Logo Brand */}
            <button
              onClick={() => scrollTo('home')}
              className="group flex items-center gap-2.5 sm:gap-3.5 focus:outline-none py-0.5 transition-transform hover:scale-[1.01]"
              aria-label="Dr. Abdi Speciality Dental Clinic Home"
            >
              <img
                src="/logo.png"
                alt="Dr. Abdi Speciality Dental Clinic Logo"
                className="h-10 sm:h-12 md:h-13 lg:h-14 w-auto object-contain shrink-0"
                referrerPolicy="no-referrer"
              />
              <div className="flex flex-col justify-center text-left font-serif-luxury font-bold text-[#222222] tracking-tight leading-[1.15]">
                <span className="block text-xs sm:text-sm md:text-base text-[#222222]">
                  Dr. Abdi Speciality
                </span>
                <span className="block text-xs sm:text-sm md:text-base text-[#222222]">
                  Dental Clinic
                </span>
              </div>
            </button>

            {/* Desktop Navigation Links (xl and above) */}
            <nav className="hidden xl:flex items-center gap-8 bg-[#DDF5EA]/60 backdrop-blur-xl px-6 py-2 rounded-full border border-[#008A4E]/20 shadow-sm">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => scrollTo(link.id)}
                    className={`relative text-sm font-semibold tracking-wide transition-all py-1 hover:scale-105 ${
                      isActive ? 'text-[#008A4E] font-bold' : 'text-[#6B7280] hover:text-[#008A4E]'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <motion.div
                        layoutId="activeNavUnderline"
                        className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#008A4E] rounded-full"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Desktop Action Buttons (xl and above) */}
            <div className="hidden xl:flex items-center gap-3">
              {/* Call */}
              <motion.a
                href="tel:0910892915"
                whileHover={{ y: -2, scale: 1.04, boxShadow: "0 8px 20px -6px rgba(0,138,78,0.2)" }}
                whileTap={{ scale: 0.96 }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-[#DDF5EA] text-[#222222] border border-[#008A4E]/30 text-xs sm:text-sm font-semibold transition-colors hover:border-[#008A4E]"
              >
                <Phone className="w-3.5 h-3.5 text-[#008A4E]" />
                <span>Call</span>
              </motion.a>

              {/* WhatsApp */}
              <motion.button
                onClick={onOpenAppointment}
                whileHover={{ y: -2, scale: 1.04, boxShadow: "0 12px 24px -8px rgba(0, 138, 78, 0.4)" }}
                whileTap={{ scale: 0.96 }}
                transition={{ duration: 0.2 }}
                className="relative overflow-hidden flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#008A4E] hover:bg-[#006B3C] text-[#FFFFFF] text-xs sm:text-sm font-bold shadow-md transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#FFFFFF]" />
                <span>WhatsApp</span>
              </motion.button>
            </div>

            {/* Mobile / Tablet Menu Trigger (< xl) */}
            <div className="flex xl:hidden items-center gap-2">
              <AnimatePresence mode="wait">
                {isMobileMenuOpen ? (
                  <motion.a
                    key="expanded-call-btn"
                    initial={{ opacity: 0, scale: 0.9, x: 5 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.9, x: 5 }}
                    transition={{ duration: 0.2 }}
                    href="tel:0910892915"
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-[#DDF5EA] text-[#222222] border border-[#008A4E]/30 text-xs font-bold transition-colors shadow-sm"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#008A4E]" />
                    <span>Call</span>
                  </motion.a>
                ) : (
                  <motion.a
                    key="collapsed-phone-icon"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.2 }}
                    href="tel:0910892915"
                    className="p-2.5 rounded-xl bg-[#DDF5EA] border border-[#008A4E]/30 text-[#008A4E] hover:bg-[#008A4E] hover:text-[#FFFFFF] transition-colors"
                    aria-label="Call"
                  >
                    <Phone className="w-4 h-4" />
                  </motion.a>
                )}
              </AnimatePresence>

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2.5 rounded-xl bg-[#008A4E] text-[#FFFFFF] border border-[#006B3C] shadow-sm transition-transform active:scale-95"
                aria-label="Toggle Navigation Menu"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Glass Slide Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop Overlay to dim content behind */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-[#222222]/70 backdrop-blur-md z-30 xl:hidden"
            />

            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 0, scale: 1 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="fixed inset-x-4 top-20 sm:top-24 z-40 xl:hidden"
            >
              <div className="rounded-3xl p-6 shadow-2xl border border-[#008A4E]/30 flex flex-col gap-6 text-[#222222] bg-[#FFFFFF] backdrop-blur-2xl">
                {/* Navigation Links */}
                <div className="flex flex-col gap-3">
                  {navLinks.map((link) => (
                    <button
                      key={link.id}
                      onClick={() => scrollTo(link.id)}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl text-left text-base font-medium transition-all ${
                        activeSection === link.id
                          ? 'bg-[#DDF5EA] text-[#008A4E] font-bold border border-[#008A4E]/30'
                          : 'text-[#6B7280] hover:bg-[#DDF5EA]/50 hover:text-[#222222]'
                      }`}
                    >
                      <span>{link.name}</span>
                      <span className="text-xs opacity-60">→</span>
                    </button>
                  ))}
                </div>

                {/* Mobile Actions */}
                <div className="pt-2 border-t border-[#222222]/10">
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      onOpenAppointment();
                    }}
                    className="w-full py-3.5 rounded-xl bg-[#008A4E] hover:bg-[#006B3C] text-[#FFFFFF] font-bold text-sm shadow-lg flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4 text-[#FFFFFF]" />
                    <span>WhatsApp</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
