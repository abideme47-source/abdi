import { ElementType } from 'react';
import { Sparkles, Award, Heart, ShieldCheck, CheckCircle, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { WHY_CHOOSE_US_DATA } from '../data/whyChooseData';

const ICON_MAP: Record<string, ElementType> = {
  Sparkles,
  Award,
  Heart,
  ShieldCheck,
  CheckCircle,
  Star
};

export default function WhyChooseUs() {
  return (
    <section className="py-12 sm:py-16 lg:py-24 relative z-10 bg-[#DDF5EA]/20">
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
            Why Choose Us
          </h2>
        </motion.div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {WHY_CHOOSE_US_DATA.map((item, index) => {
            const IconComponent = ICON_MAP[item.iconName] || Star;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ 
                  y: -6,
                  scale: 1.03,
                  boxShadow: "0 22px 45px -10px rgba(0, 138, 78, 0.15)"
                }}
                className="glass-card rounded-3xl p-5 sm:p-6 lg:p-8 relative flex flex-col justify-between group transition-all duration-300 border border-[#008A4E]/15 hover:border-[#008A4E]/40 bg-white"
              >
                <div>
                  <div className="flex items-center justify-between mb-4 sm:mb-6">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#DDF5EA] flex items-center justify-center text-[#008A4E] shadow-sm group-hover:scale-110 transition-transform duration-300 border border-[#008A4E]/25">
                      <IconComponent className="w-6 h-6 sm:w-7 sm:h-7 text-[#008A4E]" />
                    </div>
                  </div>

                  <h3 className="font-serif-luxury font-bold text-xl sm:text-2xl text-[#222222] mb-2 sm:mb-3 group-hover:text-[#008A4E] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#6B7280] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
