import { useState, useEffect } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ADVANCED_KNOWLEDGE_DATA } from '../data/knowledgeData';

export default function AdvancedKnowledge() {
  const [activeInsightIndex, setActiveInsightIndex] = useState(0);

  // Auto-rotate insights every 30 seconds smoothly
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveInsightIndex((prev) => (prev + 1) % ADVANCED_KNOWLEDGE_DATA.length);
    }, 30000);
    return () => clearInterval(timer);
  }, []);

  const currentTopic = ADVANCED_KNOWLEDGE_DATA[activeInsightIndex];

  return (
    <section className="py-12 sm:py-16 lg:py-24 relative z-10 bg-[#FAFBF9]">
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
            Dental Insights
          </h2>
        </motion.div>

        {/* Featured Auto-Rotating Insight Card */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          whileHover={{ 
            scale: 1.01,
            boxShadow: "0 25px 50px -12px rgba(0, 138, 78, 0.12)"
          }}
          transition={{ duration: 0.5 }}
          className="group rounded-3xl p-5 sm:p-8 lg:p-10 border border-[#008A4E]/25 text-[#222222] shadow-xl relative overflow-hidden bg-white"
        >
          {/* Ambient Glow - active on hover */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#008A4E]/10 rounded-full blur-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#D9A323]/10 rounded-full blur-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Animated Insight Layout */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeInsightIndex}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center relative z-10"
            >
              {/* Left Column */}
              <div className="lg:col-span-7 space-y-4 sm:space-y-6">
                
                {/* Large Topic Title */}
                <h3 className="font-serif-luxury text-xl xs:text-2xl sm:text-3xl lg:text-4xl font-bold text-[#222222] leading-tight">
                  {currentTopic.title}
                </h3>

                {/* Short Professional Description */}
                <p className="text-xs sm:text-sm md:text-base text-[#6B7280] leading-relaxed">
                  {currentTopic.summary}
                </p>

                {/* Benefits List with ArrowRight Icon */}
                <div className="pt-1 sm:pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                  {currentTopic.keyTakeaways.map((benefit, i) => (
                    <motion.div 
                      key={i} 
                      whileHover={{ scale: 1.02, x: 3 }}
                      transition={{ duration: 0.2 }}
                      className="flex items-start gap-2 sm:gap-2.5 p-2.5 sm:p-3 rounded-xl bg-[#FAFBF9] border border-[#008A4E]/15 text-xs sm:text-sm text-[#222222] transition-colors hover:border-[#008A4E]"
                    >
                      <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#008A4E] shrink-0 mt-0.5" />
                      <span className="font-medium">{benefit}</span>
                    </motion.div>
                  ))}
                </div>

              </div>

              {/* Right Column: Premium Dental Image */}
              <div className="lg:col-span-5 relative h-48 sm:h-64 lg:h-96 rounded-2xl overflow-hidden border border-[#008A4E]/20 shadow-xl">
                <img
                  src={currentTopic.image}
                  alt={currentTopic.title}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#222222]/40 via-transparent to-transparent" />
              </div>

            </motion.div>
          </AnimatePresence>

        </motion.div>

      </div>
    </section>
  );
}
