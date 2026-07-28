import { MapPin, Clock, Phone, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface ContactProps {
  onOpenAppointment: () => void;
}

export default function Contact({ onOpenAppointment }: ContactProps) {
  const mapUrl = "https://share.google/3soZpWNFKC42Fpm9z";

  return (
    <section id="contact" className="py-12 sm:py-16 lg:py-24 relative z-10 bg-[#DDF5EA]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-8 sm:mb-12"
        >
          <h2 className="font-serif-luxury text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-bold text-[#222222]">
            Contact Us
          </h2>
        </motion.div>

        {/* Centered Luxury Glass Card */}
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            whileHover={{ 
              y: -6,
              scale: 1.01,
              boxShadow: "0 25px 50px -10px rgba(0, 138, 78, 0.15)"
            }}
            className="group rounded-3xl p-5 sm:p-8 lg:p-12 border border-[#008A4E]/25 shadow-xl relative overflow-hidden text-[#222222] bg-[#FFFFFF] transition-all duration-300"
          >
            {/* Ambient Background Aura - active on hover */}
            <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#008A4E]/15 blur-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#D9A323]/15 blur-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center relative z-10">
              
              {/* Information Column */}
              <div className="space-y-4 sm:space-y-6">
                <div className="space-y-3 sm:space-y-4 text-sm text-[#6B7280]">
                  {/* Address */}
                  <motion.div 
                    whileHover={{ x: 4, scale: 1.01 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-start gap-3 sm:gap-3.5 p-3.5 sm:p-4 rounded-2xl bg-[#FAFBF9] border border-[#008A4E]/15 transition-colors hover:border-[#008A4E]"
                  >
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#DDF5EA] text-[#008A4E] flex items-center justify-center shrink-0 border border-[#008A4E]/30 shadow-sm">
                      <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-[#008A4E]" />
                    </div>
                    <div>
                      <p className="font-semibold text-xs sm:text-sm text-[#222222]">Location</p>
                      <p className="text-xs sm:text-sm text-[#6B7280] mt-0.5">Solyana Building, 4th Floor, Lideta (Near Balcha Hospital), Addis Ababa, Ethiopia</p>
                    </div>
                  </motion.div>

                  {/* Hours */}
                  <motion.div 
                    whileHover={{ x: 4, scale: 1.01 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-start gap-3 sm:gap-3.5 p-3.5 sm:p-4 rounded-2xl bg-[#FAFBF9] border border-[#008A4E]/15 transition-colors hover:border-[#008A4E]"
                  >
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#DDF5EA] text-[#008A4E] flex items-center justify-center shrink-0 border border-[#008A4E]/30 shadow-sm">
                      <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-[#008A4E]" />
                    </div>
                    <div>
                      <p className="font-semibold text-xs sm:text-sm text-[#222222]">Opening Hours</p>
                      <p className="text-xs sm:text-sm text-[#6B7280] mt-0.5">Sunday – Saturday: 8:00 AM – 8:00 PM</p>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Map Preview & Action Right Column */}
              <div className="space-y-4 sm:space-y-6 flex flex-col justify-between h-full">
                {/* Embedded Map Card */}
                <div className="relative rounded-2xl overflow-hidden border border-[#008A4E]/20 shadow-md bg-[#FAFBF9] h-40 sm:h-48">
                  <iframe
                    title="Dr Abdi Specialty Dental Clinic Google Map Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15761.648119049871!2d38.739722!3d9.011389!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85f33f6dfd1d%3A0x8e2283e3e2cf6c0b!2sLideta%2C%20Addis%20Ababa!5e0!3m2!1sen!2set!4v1710000000000!5m2!1sen!2set"
                    className="w-full h-full border-0 filter contrast-105"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  
                  <div className="absolute bottom-2.5 left-2.5 right-2.5 p-2 sm:p-2.5 rounded-xl bg-white/95 text-[#222222] text-xs flex items-center justify-between border border-[#008A4E]/30 backdrop-blur-md">
                    <span className="font-medium text-[10px] sm:text-[11px] text-[#222222]">Solyana Bldg, Lideta, Addis Ababa</span>
                    <a
                      href={mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] uppercase font-bold text-[#008A4E] hover:underline flex items-center gap-1"
                    >
                      Get Directions →
                    </a>
                  </div>
                </div>

                {/* Direct Action Buttons: Call & WhatsApp */}
                <div className="grid grid-cols-2 gap-2.5 sm:gap-3 pt-1 sm:pt-2">
                  <motion.button
                    onClick={onOpenAppointment}
                    whileHover={{ y: -2, scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ duration: 0.2 }}
                    className="py-3 sm:py-3.5 rounded-xl bg-[#008A4E] hover:bg-[#006B3C] text-[#FFFFFF] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#FFFFFF]" />
                    <span>WhatsApp</span>
                  </motion.button>

                  <motion.a
                    href="tel:0910892915"
                    whileHover={{ y: -2, scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ duration: 0.2 }}
                    className="py-3 sm:py-3.5 rounded-xl bg-[#FAFBF9] hover:bg-[#DDF5EA] text-[#222222] font-bold text-xs sm:text-sm border border-[#008A4E]/30 flex items-center justify-center gap-2 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#008A4E]" />
                    <span>Call</span>
                  </motion.a>
                </div>

              </div>

            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
