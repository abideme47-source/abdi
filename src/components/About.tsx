import { ShieldCheck, Sparkles, Heart, Award, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  const highlights = [
    {
      title: 'Specialty Dental Care',
      description: 'Focused clinical expertise spanning surgical implantology, cosmetic smile design, periodontics, and advanced orthodontics.',
      icon: Award
    },
    {
      title: 'Advanced Treatments',
      description: 'Incorporating digital 3D scans, low-dose radiographics, and micro-endodontics for rapid, predictable patient outcomes.',
      icon: Sparkles
    },
    {
      title: 'Patient-Centered Approach',
      description: 'Gentle, empathetic care designed for total anxiety relief, comfortable visits, and transparent communication.',
      icon: Heart
    },
    {
      title: 'Modern Clinical Standard',
      description: 'Hospital-grade autoclaves and strict hygiene protocols inside a tranquil specialty environment in Bole, Addis Ababa.',
      icon: ShieldCheck
    }
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-20 relative z-10 bg-[#DDF5EA]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ 
                  y: -6,
                  scale: 1.03,
                  boxShadow: "0 22px 40px -10px rgba(0, 138, 78, 0.15)"
                }}
                className="glass-card rounded-2xl p-5 sm:p-6 lg:p-7 flex flex-col justify-between group relative overflow-hidden transition-all duration-300 hover:border-[#008A4E]/40"
              >
                <div className="space-y-3.5 sm:space-y-4">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#DDF5EA] flex items-center justify-center text-[#008A4E] shadow-sm border border-[#008A4E]/25 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#008A4E]" />
                  </div>
                  <h3 className="font-serif-luxury font-bold text-lg sm:text-xl text-[#222222] transition-colors group-hover:text-[#008A4E]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6B7280] leading-relaxed">
                    {item.description}
                  </p>
                </div>
                
                <div className="pt-3.5 sm:pt-4 mt-5 sm:mt-6 border-t border-[#008A4E]/15 flex items-center text-xs font-semibold text-[#008A4E] gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5 text-[#008A4E]" />
                  <span>Clinical Standard</span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
