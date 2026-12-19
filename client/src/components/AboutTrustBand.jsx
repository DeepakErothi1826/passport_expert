import { ArrowRight } from 'lucide-react';
import { TRUST_METRICS } from '../data/services';

export function AboutTrustBand({ onBookConsultation }) {
  return (
    <section className="py-10 sm:py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl overflow-hidden bg-navy-900 text-white shadow-elevated grid lg:grid-cols-12">
          {/* Left Navy Editorial Panel */}
          <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-center relative">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="h-[2px] w-6 bg-orange-500" />
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-amber-400">
                Why Clients Work With Us
              </span>
            </div>

            <h2 className="font-display font-extrabold text-fluid-h2 text-white mb-4">
              Built to Prevent Rejections &amp; Wasted Office Visits
            </h2>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-8">
              Most delays at PSKs, Aadhaar centres, and SDM offices happen because of minor spelling
              mismatches, missing annexures, or outdated address proofs. Our desk catches those
              issues before your appointment date.
            </p>

            <div className="grid grid-cols-3 gap-4 pb-8 mb-8 border-b border-white/15">
              {TRUST_METRICS.map((m) => (
                <div key={m.label}>
                  <div className="font-display font-extrabold text-xl sm:text-3xl text-amber-400">
                    {m.value}
                  </div>
                  <div className="text-[11px] sm:text-xs text-slate-300 mt-1">{m.label}</div>
                </div>
              ))}
            </div>

            <div>
              <button
                type="button"
                onClick={() => onBookConsultation?.()}
                className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-lg bg-white text-navy-900 hover:bg-amber-400 font-semibold text-sm transition"
              >
                Speak With a Case Specialist
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Candid Office Photograph */}
          <div className="lg:col-span-6 relative min-h-[280px] sm:min-h-[360px]">
            <img
              src={`${import.meta.env.BASE_URL}images/about-consultation.webp`}
              alt="Passport Expert specialist reviewing document checklist with clients"
              width="900"
              height="675"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="hidden lg:block absolute inset-y-0 left-0 w-16 bg-navy-900"
              style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
