import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { PhoneCall, MapPin, Clock3 } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { HeroSection } from '../components/HeroSection';
import { ServicesSection } from '../components/ServicesSection';
import { AboutTrustBand } from '../components/AboutTrustBand';
import { ProcessSection } from '../components/ProcessSection';
import { TrustMetricsSection } from '../components/TrustMetricsSection';
import { GuidesAndCtaSection } from '../components/GuidesAndCtaSection';
import { FaqFooterSection } from '../components/FaqFooterSection';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { SERVICES, OFFICE_INFO } from '../data/services';

const ConsultationForm = lazy(() =>
  import('../components/ConsultationForm').then((m) => ({
    default: m.ConsultationForm,
  }))
);
const ServiceChecklistDrawer = lazy(() =>
  import('../components/ServiceChecklistDrawer').then((m) => ({
    default: m.ServiceChecklistDrawer,
  }))
);
const ConsultationModal = lazy(() =>
  import('../components/ConsultationModal').then((m) => ({
    default: m.ConsultationModal,
  }))
);

function DeferredConsultationForm({ defaultService }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (visible) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '300px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <div ref={ref} className="min-h-[440px]">
      {visible ? (
        <Suspense
          fallback={<div className="h-[440px] rounded-xl bg-slate-100 animate-pulse" />}
        >
          <ConsultationForm defaultService={defaultService} />
        </Suspense>
      ) : (
        <div className="h-[440px] rounded-xl bg-slate-100 animate-pulse" aria-hidden="true" />
      )}
    </div>
  );
}

export function HomePage() {
  const [selectedService, setSelectedService] = useState(null);
  const [consultOpen, setConsultOpen] = useState(false);
  const [prefillService, setPrefillService] = useState('');
  const [drawerMounted, setDrawerMounted] = useState(false);
  const [consultMounted, setConsultMounted] = useState(false);

  const openService = (svc) => {
    setDrawerMounted(true);
    setSelectedService(svc);
  };

  const openConsultation = (serviceTitle = '') => {
    setPrefillService(serviceTitle);
    setSelectedService(null);
    setConsultMounted(true);
    setConsultOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar onBookConsultation={() => openConsultation('')} />

      <main className="flex-1">
        <HeroSection
          onBookConsultation={() => openConsultation('')}
          onOpenAdvisor={(svc) => openService(svc || SERVICES[0])}
        />

        <ServicesSection onSelectService={openService} />

        <AboutTrustBand onBookConsultation={() => openConsultation('')} />

        <ProcessSection />

        <TrustMetricsSection />

        <GuidesAndCtaSection
          onSelectService={openService}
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
                </div>
              </div>

              <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-soft">
                <h3 className="font-display font-bold text-xl text-navy-900 mb-1">
                  Schedule Your Callback
                </h3>
                <p className="text-sm text-slate-500 mb-6">
                  Select your service and preferred time slot below.
                </p>
                <DeferredConsultationForm defaultService={prefillService} />
              </div>
            </div>
          </div>
        </section>
      </main>

      <FaqFooterSection onSelectService={openService} />

      {drawerMounted && (
        <Suspense fallback={null}>
          <ServiceChecklistDrawer
            service={selectedService}
            onClose={() => setSelectedService(null)}
            onSelectService={openService}
            onApply={(serviceTitle) => openConsultation(serviceTitle)}
          />
        </Suspense>
      )}

      {consultMounted && (
        <Suspense fallback={null}>
          <ConsultationModal
            open={consultOpen}
            defaultService={prefillService}
            onClose={() => setConsultOpen(false)}
          />
        </Suspense>
      )}

      <WhatsAppButton />
    </div>
  );
}
