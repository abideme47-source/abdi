import { useState, useEffect, FormEvent } from 'react';
import { X, MessageCircle, User, Phone, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES_DATA } from '../data/servicesData';
import { AppointmentFormData } from '../types';

interface AppointmentModalProps {
  isOpen: boolean;
  preselectedService?: string;
  onClose: () => void;
}

export default function AppointmentModal({ isOpen, preselectedService = '', onClose }: AppointmentModalProps) {
  const [formData, setFormData] = useState<AppointmentFormData>({
    fullName: '',
    phone: '',
    service: preselectedService || 'Dental Implants',
    preferredDate: '',
    preferredTime: '10:00 AM',
    notes: ''
  });

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const message = `Hello Dr Abdi Specialty Dental Clinic,

I would like to book a dental appointment with the following details:

*Name:* ${formData.fullName}
*Phone:* ${formData.phone || 'N/A'}
*Service:* ${formData.service}
*Preferred Date:* ${formData.preferredDate || 'As soon as possible'}
*Preferred Time:* ${formData.preferredTime}
${formData.notes ? `*Notes/Symptoms:* ${formData.notes}` : ''}

Thank you!`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/251910892915?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto no-scrollbar">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#222222]/70 backdrop-blur-xl"
        />

        {/* Glass Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="relative w-full max-w-xl rounded-3xl overflow-hidden shadow-2xl border border-[#008A4E]/30 text-[#222222] bg-[#FFFFFF] backdrop-blur-2xl p-6 sm:p-8 z-10 my-auto"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-[#FAFBF9] hover:bg-[#DDF5EA] text-[#222222] border border-[#008A4E]/20 transition-colors"
            aria-label="Close appointment modal"
          >
            <X className="w-5 h-5 text-[#222222]" />
          </button>

          {/* Header */}
          <div className="space-y-2 mb-6">
            <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#222222]">
              Book Your Dental Visit
            </h2>
            <p className="text-xs sm:text-sm text-[#6B7280]">
              Fill in your details below to generate a pre-formatted WhatsApp booking message directly to Dr Abdi Dental team.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Full Name */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#008A4E] mb-1.5">
                Full Name *
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  placeholder="e.g. Abebe Bikila"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#FAFBF9] border border-[#008A4E]/20 text-[#222222] placeholder-[#6B7280]/60 focus:outline-none focus:border-[#008A4E] text-sm pl-10"
                />
                <User className="w-4 h-4 text-[#008A4E] absolute left-3.5 top-3.5" />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#008A4E] mb-1.5">
                Phone Number
              </label>
              <div className="relative">
                <input
                  type="tel"
                  placeholder="e.g. 0911 234 567"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#FAFBF9] border border-[#008A4E]/20 text-[#222222] placeholder-[#6B7280]/60 focus:outline-none focus:border-[#008A4E] text-sm pl-10"
                />
                <Phone className="w-4 h-4 text-[#008A4E] absolute left-3.5 top-3.5" />
              </div>
            </div>

            {/* Dental Service */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#008A4E] mb-1.5">
                Select Specialty Service *
              </label>
              <select
                value={formData.service}
                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#FAFBF9] border border-[#008A4E]/20 text-[#222222] focus:outline-none focus:border-[#008A4E] text-sm"
              >
                {SERVICES_DATA.map((svc) => (
                  <option key={svc.id} value={svc.title} className="bg-[#FFFFFF] text-[#222222]">
                    {svc.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Date & Time Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#008A4E] mb-1.5">
                  Preferred Date
                </label>
                <div className="relative">
                  <input
                    type="date"
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#FAFBF9] border border-[#008A4E]/20 text-[#222222] focus:outline-none focus:border-[#008A4E] text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#008A4E] mb-1.5">
                  Preferred Time
                </label>
                <select
                  value={formData.preferredTime}
                  onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#FAFBF9] border border-[#008A4E]/20 text-[#222222] focus:outline-none focus:border-[#008A4E] text-sm"
                >
                  <option value="8:30 AM">8:30 AM</option>
                  <option value="10:00 AM">10:00 AM</option>
                  <option value="11:30 AM">11:30 AM</option>
                  <option value="2:00 PM">2:00 PM</option>
                  <option value="4:00 PM">4:00 PM</option>
                  <option value="6:00 PM">6:00 PM</option>
                </select>
              </div>
            </div>

            {/* Additional Notes */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#008A4E] mb-1.5">
                Notes or Symptoms (Optional)
              </label>
              <textarea
                rows={2}
                placeholder="e.g. Mild pain in lower right molar, or interested in veneers consultation..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#FAFBF9] border border-[#008A4E]/20 text-[#222222] placeholder-[#6B7280]/60 focus:outline-none focus:border-[#008A4E] text-sm"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full mt-2 py-4 rounded-xl bg-[#008A4E] hover:bg-[#006B3C] text-[#FFFFFF] font-bold text-sm shadow-xl flex items-center justify-center gap-2 hover:scale-[1.01] transition-transform"
            >
              <MessageCircle className="w-5 h-5 text-[#FFFFFF]" />
              <span>Confirm & Send on WhatsApp</span>
            </button>
          </form>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
