import { X, CheckCircle, Clock, MessageCircle, Calendar, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Service } from '../types';

interface ServiceModalProps {
  service: Service | null;
  onClose: () => void;
  onBookAppointment: (serviceTitle: string) => void;
}

export default function ServiceModal({ service, onClose }: ServiceModalProps) {
  if (!service) return null;

  const whatsappDirectUrl = `https://wa.me/251910892915?text=${encodeURIComponent(
    `Hello Dr Abdi Specialty Dental Clinic, I would like to book a dental appointment for ${service.title}.`
  )}`;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#222222]/70 backdrop-blur-xl"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="relative w-full max-w-3xl rounded-3xl overflow-hidden shadow-2xl border border-[#008A4E]/30 text-[#222222] bg-[#FFFFFF] backdrop-blur-2xl max-h-[88vh] sm:max-h-[90vh] flex flex-col my-auto z-10"
        >
          {/* Close Button - Fixed at top-right of the modal window */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-30 p-2.5 rounded-full bg-white/90 hover:bg-[#DDF5EA] text-[#222222] border border-[#008A4E]/30 transition-all shadow-lg active:scale-95"
            aria-label="Close modal"
          >
            <X className="w-5 h-5 text-[#222222]" />
          </button>

          {/* Section 1: Header Image & Service Name */}
          <div className="relative h-44 sm:h-56 shrink-0 overflow-hidden bg-[#FAFBF9]">
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-full object-cover opacity-85"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#FFFFFF] via-[#FFFFFF]/60 to-transparent" />

            {/* Service Name */}
            <div className="absolute bottom-4 sm:bottom-5 left-5 sm:left-6 right-16">
              <h2 className="font-serif-luxury text-xl sm:text-3xl font-bold text-[#222222] leading-tight">
                {service.title}
              </h2>
            </div>
          </div>

          {/* Modal Body Content - Internal scrollable container */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-8 space-y-6 sm:space-y-8 overscroll-contain touch-pan-y">
            
            {/* Section 1: Short Introduction */}
            <div className="p-4 rounded-2xl bg-[#DDF5EA]/40 border border-[#008A4E]/20">
              <p className="text-sm sm:text-base text-[#222222] leading-relaxed font-medium">
                {service.shortDescription}
              </p>
            </div>

            {/* Section 2: Treatment Overview */}
            <div>
              <h3 className="font-serif-luxury font-bold text-lg text-[#008A4E] mb-2">
                Treatment Overview
              </h3>
              <p className="text-sm text-[#6B7280] leading-relaxed">
                {service.overview}
              </p>
            </div>

            {/* Quick Metadata */}
            {(service.duration || service.suitableFor) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-[#FAFBF9] border border-[#008A4E]/20">
                {service.duration && (
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#D9A323] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-[#6B7280] uppercase font-semibold">Treatment Duration</p>
                      <p className="text-sm font-medium text-[#222222]">{service.duration}</p>
                    </div>
                  </div>
                )}
                {service.suitableFor && (
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-[#008A4E] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-[#6B7280] uppercase font-semibold">Suitable For</p>
                      <p className="text-sm font-medium text-[#222222]">{service.suitableFor}</p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Section 3: Key Clinical Benefits */}
            <div>
              <h3 className="font-serif-luxury font-bold text-lg text-[#008A4E] mb-4 flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#008A4E]" />
                <span>Key Clinical Benefits</span>
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {service.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#222222] bg-[#FAFBF9] p-3 rounded-xl border border-[#008A4E]/15">
                    <CheckCircle className="w-4 h-4 text-[#008A4E] shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Section 4: Step-by-Step Clinical Process */}
            <div>
              <h3 className="font-serif-luxury font-bold text-lg text-[#008A4E] mb-4 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#D9A323]" />
                <span>Step-by-Step Clinical Process</span>
              </h3>
              <div className="space-y-3">
                {service.process.map((step, i) => (
                  <div key={i} className="flex items-start gap-3 p-3.5 rounded-xl bg-[#FAFBF9] border border-[#008A4E]/15">
                    <div className="w-6 h-6 rounded-full bg-[#008A4E] text-[#FFFFFF] text-xs font-bold flex items-center justify-center shrink-0">
                      {i + 1}
                    </div>
                    <span className="text-xs sm:text-sm text-[#222222] pt-0.5">{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 5: Recovery & Comfort Expectations */}
            <div className="p-4 rounded-2xl bg-[#DDF5EA]/50 border border-[#008A4E]/30">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#008A4E] mb-1">
                Recovery & Comfort Expectations
              </h4>
              <p className="text-xs sm:text-sm text-[#222222]">
                {service.recovery}
              </p>
            </div>

          </div>

          {/* Modal Footer Actions */}
          <div className="p-5 border-t border-[#222222]/10 bg-[#FAFBF9] flex flex-col sm:flex-row items-center justify-between gap-3">
            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#008A4E] hover:bg-[#006B3C] text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors shadow-md"
            >
              <MessageCircle className="w-4 h-4 text-[#FFFFFF]" />
              <span>Inquire via WhatsApp</span>
            </a>

            <button
              onClick={onClose}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white hover:bg-[#DDF5EA] text-[#222222] font-semibold text-xs sm:text-sm border border-[#008A4E]/30 transition-colors text-center"
            >
              Close
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}

