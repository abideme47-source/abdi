import { useState } from 'react';
import BackgroundEffect from './components/BackgroundEffect';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import WhyChooseUs from './components/WhyChooseUs';
import Services from './components/Services';
import AdvancedKnowledge from './components/AdvancedKnowledge';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import ServiceModal from './components/ServiceModal';
import AppointmentModal from './components/AppointmentModal';
import { Service } from './types';

export default function App() {
  const [selectedServiceForModal, setSelectedServiceForModal] = useState<Service | null>(null);
  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState(false);
  const [preselectedServiceTitle, setPreselectedServiceTitle] = useState('');

  const handleOpenAppointmentWithService = (title: string) => {
    setPreselectedServiceTitle(title);
    setIsAppointmentModalOpen(true);
  };

  const handleOpenAppointmentGeneral = () => {
    setPreselectedServiceTitle('');
    setIsAppointmentModalOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-[#F7F4EF] text-[#2C2A28] font-sans selection:bg-[#C5A46D]/30 selection:text-[#2C2A28] overflow-x-hidden">
      {/* Global Organic Dynamic Background Effect */}
      <BackgroundEffect />

      {/* Floating Header Navbar */}
      <Navbar onOpenAppointment={handleOpenAppointmentGeneral} />

      {/* Main Page Layout */}
      <main className="relative z-10">
        <Hero onOpenAppointment={handleOpenAppointmentGeneral} />
        <About />
        <WhyChooseUs />
        <Services 
          onSelectService={(svc) => setSelectedServiceForModal(svc)} 
          onOpenAppointmentWithService={handleOpenAppointmentWithService}
        />
        <AdvancedKnowledge />
        <Contact onOpenAppointment={handleOpenAppointmentGeneral} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp Quick Trigger */}
      <FloatingWhatsApp onOpenAppointment={handleOpenAppointmentGeneral} />

      {/* Service Inspection Modal */}
      <ServiceModal
        service={selectedServiceForModal}
        onClose={() => setSelectedServiceForModal(null)}
        onBookAppointment={(serviceTitle) => {
          setSelectedServiceForModal(null);
          handleOpenAppointmentWithService(serviceTitle);
        }}
      />

      {/* Appointment Booking Modal */}
      <AppointmentModal
        isOpen={isAppointmentModalOpen}
        preselectedService={preselectedServiceTitle}
        onClose={() => setIsAppointmentModalOpen(false)}
      />
    </div>
  );
}
