import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ShieldCheck, Phone, Clock, MapPin, AlertTriangle } from 'lucide-react';
import { FAQS, SERVICES, OFFICE_INFO } from '../data/services';

export function FaqFooterSection({ onSelectService }) {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <>
      <section id="faq" className="py-16 sm:py-20 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 mb-2">
              <span className="h-[2px] w-5 bg-orange-600" />
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-orange-600">
                Common Questions
              </span>
              <span className="h-[2px] w-5 bg-orange-600" />
            </div>
            <h2 className="font-display font-extrabold text-fluid-h2 text-navy-900 mb-2">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Straight answers on Tatkaal timelines, PSK visits, fees, and privacy.
            </p>
          </div>

          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full min-h-[54px] px-5 py-3.5 flex items-center justify-between gap-4 text-left font-display font-bold text-sm sm:text-base text-navy-900 hover:bg-white transition"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-orange-600' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed border-t border-slate-200/70 pt-3 bg-white">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="mt-8 rounded-xl bg-amber-50 border border-amber-200 p-4 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-amber-950 leading-relaxed">
              <strong>Disclaimer:</strong> Passport Expert is an independent documentation
              consultancy and is not affiliated with Passport Seva or any government portal.
            </p>
          </div>
        </div>
      </section>

      <footer className="bg-navy-950 text-slate-300 pt-14 pb-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-white/10">
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-navy-950 stroke-[2.4]" />
                </div>
                <span className="font-display font-extrabold text-lg text-white">
                  Passport Expert
                </span>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed mb-3">
                Independent Indian documentation consultancy for Passports, PCC, Aadhaar, PAN,
                Birth &amp; Marriage certificates. Rated {OFFICE_INFO.rating} ★ ({OFFICE_INFO.reviewCount}).
              </p>
              <p className="text-xs text-amber-400 font-medium">{OFFICE_INFO.hours}</p>
            </div>

            <div>
              <h3 className="font-display font-bold text-xs uppercase tracking-wider text-white mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href={`${import.meta.env.BASE_URL}#home`} className="hover:text-amber-400 transition">
                    Home
                  </a>
                </li>
                <li>
                  <a href={`${import.meta.env.BASE_URL}#services`} className="hover:text-amber-400 transition">
                    All Services
                  </a>
                </li>
                <li>
                  <a href={`${import.meta.env.BASE_URL}#guides`} className="hover:text-amber-400 transition">
                    Applicant Guides
                  </a>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-amber-400 transition">
                    Contact &amp; Office Map
                  </Link>
                </li>
                <li>
                  <Link to="/login" className="hover:text-amber-400 transition">
                    Client Login
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display font-bold text-xs uppercase tracking-wider text-white mb-4">
                Services
              </h3>
              <ul className="space-y-2 text-sm">
                {SERVICES.map((svc) => (
                  <li key={svc.id}>
                    <button
                      type="button"
                      onClick={() => onSelectService?.(svc)}
                      className="text-left hover:text-amber-400 transition"
                    >
                      {svc.shortTitle}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display font-bold text-xs uppercase tracking-wider text-white mb-4">
                Contact Desk
              </h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <a href={OFFICE_INFO.phoneHref} className="hover:text-white transition">
                    {OFFICE_INFO.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>{OFFICE_INFO.hours}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <a
                    href={OFFICE_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition leading-relaxed"
                  >
                    {OFFICE_INFO.address}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <p>© {new Date().getFullYear()} Passport Expert Consultancy. All rights reserved.</p>
            <p className="text-center sm:text-right">
              Independent Documentation Consultancy • Not affiliated with Passport Seva or Govt of India.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
