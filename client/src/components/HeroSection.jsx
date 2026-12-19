import { motion } from 'framer-motion';
import { ArrowRight, FileCheck2, ShieldCheck, Lock, Clock, BadgeCheck } from 'lucide-react';

const TRUST_STRIP = [
  { icon: FileCheck2, label: 'End-to-End File Assistance' },
  { icon: Lock, label: 'Confidential Handling' },
  { icon: BadgeCheck, label: 'Verified Case Specialists' },
  { icon: Clock, label: 'Clear Timelines & Fees' },
];

export function HeroSection({ onBookConsultation, onOpenAdvisor }) {
  return (
    <section
      id="home"
      className="relative bg-navy-950 text-white pt-20 sm:pt-24 overflow-hidden"
    >
      {/* Full-bleed background photograph with directional navy gradient */}
      <div className="relative min-h-[560px] lg:min-h-[630px] flex items-center">
        <img
          src={`${import.meta.env.BASE_URL}images/hero-consultancy.webp`}
          alt="Indian travelers holding passports with Passport Expert guidance"
          width="1344"
          height="756"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-right"
        />
        {/* Left-to-right scrim for crisp readability matching GlobalPath reference */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-navy-950/90 via-navy-950/80 to-navy-950/95 lg:bg-gradient-to-r lg:from-navy-950 lg:via-navy-900/90 lg:to-navy-950/25"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="h-[2px] w-8 bg-orange-500" />
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-amber-400">
                India’s Trusted Documentation Desk
              </span>
            </div>

            <h1 className="font-display font-extrabold text-fluid-hero text-white mb-5">
              Your Documents.{' '}
              <span className="text-amber-400 block sm:inline">Our Expertise.</span>
              <span className="block mt-2 text-slate-100 text-[0.76em] font-bold">
                Fast. Trusted. Hassle-Free.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl mb-8">
              Whether you need an urgent Tatkaal passport, Police Clearance Certificate, Aadhaar or
              PAN correction, or SDM marriage registration—our specialists handle your file checks,
              forms, and appointment slots cleanly.
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 sm:items-center">
              <button
                type="button"
                onClick={() => onBookConsultation()}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 rounded-lg bg-orange-600 hover:bg-orange-500 text-white font-semibold text-sm sm:text-base shadow-lg shadow-orange-950/40 transition"
              >
                Book Free Consultation
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onOpenAdvisor()}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-lg border border-white/30 bg-navy-950/60 hover:bg-white/10 text-white font-semibold text-sm sm:text-base backdrop-blur-sm transition"
              >
                <ShieldCheck className="w-4 h-4 text-amber-400" />
                Document Advisor / Checklist
              </button>
            </div>
          </motion.div>
        </div>

        {/* Diagonal Saffron Accent on bottom-right corner like Reference 3 */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute right-0 bottom-0 w-24 h-24 bg-orange-600/90"
          style={{ clipPath: 'polygon(100% 0, 0 100%, 100% 100%)' }}
        />
      </div>

      {/* Integrated Bottom Trust Strip */}
      <div className="relative z-10 bg-navy-900/95 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {TRUST_STRIP.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-200">
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                <Icon className="w-4 h-4 text-amber-400" />
              </div>
              <span className="font-medium">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
