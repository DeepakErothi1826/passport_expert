import { useState } from 'react';
import {
  MapPin,
  Phone,
  Clock,
  Star,
  ExternalLink,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { ConsultationForm } from '../components/ConsultationForm';
import { ConsultationModal } from '../components/ConsultationModal';
import { FaqFooterSection } from '../components/FaqFooterSection';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { OFFICE_INFO } from '../data/services';

export function ContactPage() {
  const [consultOpen, setConsultOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar onBookConsultation={() => setConsultOpen(true)} />

      {/* Header Banner */}
      <section className="bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 text-white pt-28 pb-14 sm:pt-32 sm:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-300 text-xs font-semibold">
              <Star className="w-3.5 h-3.5 fill-current" />
              {OFFICE_INFO.rating} ({OFFICE_INFO.reviewCount})
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-semibold">
              <Clock className="w-3.5 h-3.5" />
              {OFFICE_INFO.hours}
            </span>
          </div>

          <h1 className="font-display font-extrabold text-fluid-h2 sm:text-4xl lg:text-5xl text-white mb-3">
            Visit Our Mumbai Office or Book a Callback
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
            Walk into our Antop Hill desk between 10:00 AM and 10:00 PM for in-person document
            verification, or call us directly for Passport, Aadhaar, PAN, Birth &amp; Marriage
            certificate assistance.
          </p>
        </div>
      </section>

      {/* Main Content Grid */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Office Details & Google Map */}
          <div className="lg:col-span-6 space-y-5">
            <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-soft space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-navy-900 text-amber-400 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display font-bold text-base text-navy-900">
                    Office Address
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed mt-1">
                    {OFFICE_INFO.address}
                  </p>
                  <a
                    href={OFFICE_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-600 hover:text-orange-500 mt-2.5"
                  >
                    Get Directions on Google Maps
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-5 grid sm:grid-cols-2 gap-5">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-sm text-navy-900">
                      Call / Helpline
                    </div>
                    <a
                      href={OFFICE_INFO.phoneHref}
                      className="text-sm font-semibold text-slate-700 hover:text-orange-600 mt-0.5 block"
                    >
                      {OFFICE_INFO.phoneDisplay}
                    </a>
                    <a
                      href={`https://wa.me/${OFFICE_INFO.whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:underline mt-1"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      Chat on WhatsApp
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-sm text-navy-900">
                      Working Hours
                    </div>
                    <p className="text-sm text-slate-700 mt-0.5">10:00 AM – 10:00 PM</p>
                    <p className="text-xs text-slate-500 mt-0.5">Open Daily (Extended Hours)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-soft">
              <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between gap-2">
                <span className="font-display font-bold text-sm text-navy-900">
                  Passport Expert — Antop Hill, Mumbai
                </span>
                <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full">
                  5.0 ★ Google Rated
                </span>
              </div>
              <iframe
                title="Passport Expert Mumbai Office Location"
                src={OFFICE_INFO.mapsEmbedUrl}
                className="w-full h-72 sm:h-80 border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right: Callback & Inquiry Form */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-soft">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-600 mb-1.5">
              <ShieldCheck className="w-4 h-4" />
              Quick Specialist Callback
            </div>
            <h2 className="font-display font-bold text-2xl text-navy-900 mb-1.5">
              Send Your Documentation Query
            </h2>
            <p className="text-sm text-slate-500 mb-6">
              Share your name, phone number, and service required. Our team responds promptly
              between 10:00 AM and 10:00 PM.
            </p>
            <ConsultationForm />
          </div>
        </div>
      </main>

      <FaqFooterSection />

      <ConsultationModal open={consultOpen} onClose={() => setConsultOpen(false)} />

      <WhatsAppButton />
    </div>
  );
}
