import { useState, ElementType } from 'react';
import { 
  Stethoscope, ClipboardList, CheckCircle, Smile, Sun, Shield, Award, Layers, Anchor, 
  Activity, Grid, Eye, Sliders, Heart, ShieldCheck, Clock, Scissors, Crosshair, ExternalLink, 
  ChevronDown, ChevronUp 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES_DATA } from '../data/servicesData';
import { Service } from '../types';

interface ServicesProps {
  onSelectService: (service: Service) => void;
  onOpenAppointmentWithService: (serviceTitle: string) => void;
}

const ICON_MAP: Record<string, ElementType> = {
  Stethoscope,
  ClipboardList,
  CheckCircle,
  Smile,
  Sun,
  Shield,
  Award,
  Layers,
  Anchor,
  Activity,
  Grid,
  Eye,
  Sliders,
  Heart,
  ShieldCheck,
  Clock,
  Scissors,
  Crosshair
};

export default function Services({ onSelectService }: ServicesProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  const categories = ['All', 'General & Preventive', 'Cosmetic Dentistry', 'Restorative & Implants', 'Orthodontics', 'Specialty Surgery'];

  const filteredServices = SERVICES_DATA.filter((svc) => {
    if (selectedCategory === 'All') return true;
    return svc.category === selectedCategory;
  });

  const visibleServices = isExpanded ? filteredServices : filteredServices.slice(0, 6);
  const hasMore = filteredServices.length > 6;

  return (
    <section id="services" className="py-12 sm:py-16 lg:py-24 relative z-10 bg-[#FAFBF9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-8 sm:mb-10"
        >
          <h2 className="font-serif-luxury text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-bold text-[#222222]">
            Specialized Dental Services
          </h2>
        </motion.div>

        {/* Category Filters */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-8 sm:mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setIsExpanded(false);
              }}
              className={`px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all hover:scale-105 ${
                selectedCategory === cat
                  ? 'bg-[#008A4E] text-[#FFFFFF] shadow-md border border-[#008A4E]'
                  : 'bg-white text-[#6B7280] hover:text-[#222222] hover:bg-[#DDF5EA] border border-[#222222]/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          <AnimatePresence mode="popLayout">
            {visibleServices.map((service, index) => {
              const IconComponent = ICON_MAP[service.iconName] || ShieldCheck;
              return (
                <motion.div
                  key={service.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  whileHover={{ 
                    y: -5,
                    boxShadow: "0 18px 36px -8px rgba(0, 138, 78, 0.15)"
                  }}
                  transition={{ duration: 0.3, delay: index * 0.03 }}
                  className="glass-card rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col justify-between group relative transition-all duration-300 border border-[#008A4E]/15 hover:border-[#008A4E]/40 bg-white"
                >
                  <div className="space-y-3.5 sm:space-y-4">
                    {/* Icon */}
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#DDF5EA] text-[#008A4E] flex items-center justify-center shadow-sm border border-[#008A4E]/20 group-hover:scale-105 transition-transform duration-300">
                      <IconComponent className="w-5 h-5 sm:w-6 sm:h-6 text-[#008A4E]" />
                    </div>

                    {/* Title & Short Description */}
                    <div>
                      <h3 className="font-serif-luxury font-bold text-lg sm:text-xl text-[#222222] group-hover:text-[#008A4E] transition-colors">
                        {service.title}
                      </h3>
                      <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-[#6B7280] line-clamp-3 leading-relaxed">
                        {service.shortDescription}
                      </p>
                    </div>
                  </div>

                  {/* Learn More Action Button */}
                  <div className="mt-5 sm:mt-6 pt-3.5 sm:pt-4 border-t border-[#008A4E]/15">
                    <button
                      onClick={() => onSelectService(service)}
                      className="w-full py-2 sm:py-2.5 px-4 rounded-xl bg-[#FAFBF9] hover:bg-[#008A4E] hover:text-[#FFFFFF] text-[#222222] font-semibold text-xs border border-[#008A4E]/20 hover:border-[#008A4E] flex items-center justify-center gap-2 transition-all group-hover:shadow-md"
                    >
                      <span>Learn More</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#008A4E] group-hover:text-[#FFFFFF]" />
                    </button>
                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Show More Button */}
        {hasMore && (
          <div className="mt-8 sm:mt-12 text-center">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-3.5 rounded-full bg-[#008A4E] hover:bg-[#006B3C] text-[#FFFFFF] font-bold text-xs sm:text-sm shadow-xl backdrop-blur-md transition-all hover:scale-105 active:scale-95"
            >
              <span>{isExpanded ? 'Show Less' : 'Show More Services'}</span>
              {isExpanded ? (
                <ChevronUp className="w-4 h-4 text-[#FFFFFF]" />
              ) : (
                <ChevronDown className="w-4 h-4 text-[#FFFFFF]" />
              )}
            </button>
          </div>
        )}

      </div>
    </section>
  );
}

