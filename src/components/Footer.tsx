import { Phone, MapPin, Clock, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';

export default function Footer() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#002B19] text-[#FFFFFF] relative z-10 border-t border-[#008A4E]/30 pt-16 pb-12 overflow-hidden">
      {/* Soft Background Accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#008A4E]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#DDF5EA]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/15"
        >
          
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-1 lg:col-span-1">
            <button
              onClick={() => scrollTo('home')}
              className="focus:outline-none block text-left group"
              aria-label="Dr. Abdi Speciality Dental Clinic Home"
            >
              <div className="flex items-center gap-3 sm:gap-4">
                <img
                  src="/logo.png"
                  alt="Dr. Abdi Speciality Dental Clinic Logo"
                  className="h-12 sm:h-14 lg:h-16 w-auto object-contain shrink-0 transition-transform duration-300 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="flex flex-col justify-center text-left font-serif-luxury font-bold text-white tracking-tight leading-[1.15] group-hover:text-[#DDF5EA] transition-colors">
                  <span className="block text-base sm:text-lg lg:text-xl">
                    Dr. Abdi Speciality
                  </span>
                  <span className="block text-base sm:text-lg lg:text-xl">
                    Dental Clinic
                  </span>
                </div>
              </div>
            </button>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed pt-1">
              Addis Ababa’s premier specialty dental clinic delivering expert surgical, restorative, and aesthetic dentistry in a serene, patient-focused environment.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-serif-luxury font-bold text-base text-[#DDF5EA] tracking-wide">Quick Navigation</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-white/85">
              <li>
                <button onClick={() => scrollTo('home')} className="hover:text-[#DDF5EA] transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('services')} className="hover:text-[#DDF5EA] transition-colors">
                  Specialty Services
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('contact')} className="hover:text-[#DDF5EA] transition-colors">
                  Contact & Location
                </button>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div className="space-y-4">
            <h4 className="font-serif-luxury font-bold text-base text-[#DDF5EA] tracking-wide">Clinic Hours</h4>
            <div className="space-y-2 text-xs sm:text-sm text-white/85">
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#DDF5EA] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Sunday – Saturday</p>
                  <p className="text-xs text-white/75">8:00 AM – 8:00 PM</p>
                </div>
              </div>
              <p className="text-[11px] text-[#DDF5EA] font-medium pt-1">
                Emergency & same-day appointments available.
              </p>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-serif-luxury font-bold text-base text-[#DDF5EA] tracking-wide">Contact Info</h4>
            <ul className="space-y-3 text-xs sm:text-sm text-white/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#DDF5EA] shrink-0 mt-0.5" />
                <a
                  href="https://share.google/3soZpWNFKC42Fpm9z"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#DDF5EA] transition-colors hover:underline"
                >
                  Solyana Building, 4th Floor, Lideta (Near Balcha Hospital), Addis Ababa, Ethiopia
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#DDF5EA] shrink-0 mt-0.5" />
                <a href="tel:0910892915" className="hover:text-[#DDF5EA] transition-colors font-semibold">
                  091 089 2915
                </a>
              </li>
            </ul>
          </div>

        </motion.div>

        {/* Centered Bottom Bar & Developer Credits */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="pt-8 flex flex-col items-center justify-center text-center gap-2 text-xs text-white/75"
        >
          <p>© 2026 Dr. Abdi Speciality Dental Clinic. All rights reserved.</p>

          <div className="flex items-center justify-center gap-1.5 text-xs text-white/85 pt-0.5">
            <span>Crafted by</span>
            <a
              href="https://t.me/rahwa_fd"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#DDF5EA] hover:underline font-semibold flex items-center gap-1"
            >
              <span>Rahwa Socials</span>
              <ExternalLink className="w-3 h-3 text-[#DDF5EA]" />
            </a>
          </div>
        </motion.div>

      </div>
    </footer>
  );
}
