import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PhoneCall, MapPin, Clock3 } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { HeroSection } from '../components/HeroSection';
import { ServicesSection } from '../components/ServicesSection';
import { AboutTrustBand } from '../components/AboutTrustBand';
import { ServiceChecklistDrawer } from '../components/ServiceChecklistDrawer';
import { ProcessSection } from '../components/ProcessSection';
import { TrustMetricsSection } from '../components/TrustMetricsSection';
import { GuidesAndCtaSection } from '../components/GuidesAndCtaSection';
import { ConsultationForm } from '../components/ConsultationForm';
import { ConsultationModal } from '../components/ConsultationModal';
import { FaqFooterSection } from '../components/FaqFooterSection';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { SERVICES, OFFICE_INFO } from '../data/services';

export function HomePage() {
  const [selectedService, setSelectedService] = useState(null);
  const [consultOpen, setConsultOpen] = useState(false);
  const [prefillService, setPrefillService] = useState('');

  const openConsultation = (serviceTitle = '') => {
    setPrefillService(serviceTitle);
    setSelectedService(null);
    setConsultOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar onBookConsultation={() => openConsultation('')} />

      <main className="flex-1">
        <HeroSection
          onBookConsultation={() => openConsultation('')}
          onOpenAdvisor={(svc) => setSelectedService(svc || SERVICES[0])}
        />

        <ServicesSection onSelectService={(svc) => setSelectedService(svc)} />

        <AboutTrustBand onBookConsultation={() => openConsultation('')} />

        <ProcessSection />

        <TrustMetricsSection />

        <GuidesAndCtaSection
          onSelectService={(svc) => setSelectedService(svc)}
          onBookConsultation={() => openConsultation('')}
        />

        {/* Inline Consultation & Callback Section */}
        <section id="contact" className="py-16 sm:py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-5">
                <div>
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="h-[2px] w-6 bg-orange-600" />
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-orange-600">
                      Talk to Our Desk
                    </span>
                  </div>
                  <h2 className="font-display font-extrabold text-fluid-h2 text-navy-900 mb-3">
                    Request a Free Consultation Callback
                  </h2>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                    Not sure whether you qualify for Tatkaal, which address proof works best, or
                    how to fix a name mismatch? Leave your details for a quick, clear assessment.
                  </p>
                </div>

                <div className="space-y-3">
                  {[
                    {
                      icon: Clock3,
                      title: OFFICE_INFO.hours,
                      sub: 'Available morning 10:00 AM to 10:00 PM for calls & walk-ins.',
                    },
                    {
                      icon: MapPin,
                      title: OFFICE_INFO.shortLocation,
                      sub: OFFICE_INFO.address,
                    },
                    {
                      icon: PhoneCall,
                      title: `Helpline: ${OFFICE_INFO.phoneDisplay}`,
                      sub: 'Call or WhatsApp directly for urgent Tatkaal & document help.',
                    },
                  ].map(({ icon: Icon, title, sub }) => (
                    <div
                      key={title}
                      className="flex items-start gap-3.5 rounded-xl bg-white border border-slate-200 p-4 shadow-sm"
                    >
                      <div className="w-10 h-10 rounded-lg bg-navy-900 text-amber-400 flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-display font-bold text-sm text-navy-900">{title}</div>
                        <div className="text-xs text-slate-600 mt-0.5 leading-relaxed">{sub}</div>
                      </div>
                    </div>
                  ))}
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-orange-600 hover:text-orange-500 pt-1"
                  >
                    View Office Map &amp; Contact Page →
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-soft">
                <h3 className="font-display font-bold text-xl text-navy-900 mb-1">
                  Schedule Your Callback
                </h3>
                <p className="text-sm text-slate-500 mb-6">
                  Select your service and preferred time slot below.
                </p>
                <ConsultationForm defaultService={prefillService} />
              </div>
            </div>
          </div>
        </section>
      </main>

      <FaqFooterSection onSelectService={(svc) => setSelectedService(svc)} />

      <ServiceChecklistDrawer
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onSelectService={(svc) => setSelectedService(svc)}
        onApply={(serviceTitle) => openConsultation(serviceTitle)}
      />

      <ConsultationModal
        open={consultOpen}
        defaultService={prefillService}
        onClose={() => setConsultOpen(false)}
      />

      <WhatsAppButton />
    </div>
  );
}
