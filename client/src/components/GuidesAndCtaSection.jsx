import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { GUIDES, SERVICES } from '../data/services';

export function GuidesAndCtaSection({ onSelectService, onBookConsultation }) {
  return (
    <>
      {/* Practical Guides Section */}
      <section id="guides" className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="flex items-center gap-2.5 mb-2">
                <span className="h-[2px] w-6 bg-orange-600" />
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-orange-600">
                  Applicant Notes &amp; Guides
                </span>
              </div>
              <h2 className="font-display font-extrabold text-fluid-h2 text-navy-900">
                Documentation Tips Before You Book
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onSelectService(SERVICES[0])}
              className="self-start sm:self-auto min-h-[42px] px-4 rounded-lg border border-slate-300 text-sm font-semibold text-navy-900 hover:bg-slate-50 inline-flex items-center gap-1.5 transition"
            >
              Open Document Advisor
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {GUIDES.map((guide) => {
              const targetService =
                SERVICES.find((s) => s.id === guide.serviceId) || SERVICES[0];
              return (
                <article
                  key={guide.title}
                  onClick={() => onSelectService(targetService)}
                  className="group rounded-2xl border border-slate-200 overflow-hidden bg-white shadow-sm hover:shadow-soft transition cursor-pointer flex flex-col"
                >
                  <div className="h-44 overflow-hidden bg-slate-100">
                    <img
                      src={guide.image}
                      alt={guide.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-orange-600 mb-2">
                        {guide.tag}
                      </span>
                      <h3 className="font-display font-bold text-base sm:text-lg text-navy-900 leading-snug mb-2 group-hover:text-orange-600 transition-colors">
                        {guide.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed mb-4">
                        {guide.summary}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 group-hover:text-orange-600">
                      Check Required Docs
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Split Golden-Hour Travel CTA Banner matching Reference 3 */}
      <section className="bg-slate-50 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl overflow-hidden bg-navy-900 text-white shadow-elevated grid lg:grid-cols-12">
            <div className="lg:col-span-5 relative min-h-[220px]">
              <img
                src={`${import.meta.env.BASE_URL}images/cta-window.jpg`}
                alt="Traveler holding passport by airplane window"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="hidden lg:block absolute inset-y-0 right-0 w-16 bg-orange-600"
                style={{ clipPath: 'polygon(100% 0, 0 100%, 100% 100%)' }}
              />
            </div>

            <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-amber-400 mb-2">
                Urgent Travel or Pending Verification?
              </span>
              <h2 className="font-display font-extrabold text-fluid-h2 text-white mb-3">
                Get Your Paperwork Sorted Without Delays
              </h2>
              <p className="text-sm sm:text-base text-slate-300 max-w-xl mb-6 leading-relaxed">
                Speak directly with our desk for a clear timeline, fee breakdown, and exact
                document checklist tailored to your city and case.
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onBookConsultation?.()}
                  className="min-h-[46px] px-6 rounded-lg bg-orange-600 hover:bg-orange-500 text-white font-semibold text-sm inline-flex items-center gap-2 transition"
                >
                  Book Free Consultation
                  <ArrowRight className="w-4 h-4" />
                </button>
                <Link
                  to="/contact"
                  className="min-h-[46px] px-6 rounded-lg border border-white/25 hover:bg-white/10 text-white font-semibold text-sm inline-flex items-center transition"
                >
                  Visit Contact Page
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
