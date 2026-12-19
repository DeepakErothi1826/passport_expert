import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/services';

export function TrustMetricsSection() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setActive((i) => (i + 1) % TESTIMONIALS.length);

  return (
    <section className="py-16 sm:py-20 bg-navy-950 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Portrait Photo matching Reference 3 */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm rounded-2xl overflow-hidden border border-white/15 shadow-elevated aspect-square">
              <img
                src={`${import.meta.env.BASE_URL}images/client-testimonial.webp`}
                alt="Verified Passport Expert client at airport terminal"
                width="640"
                height="640"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-navy-950/90 to-transparent">
                <div className="text-xs font-semibold text-amber-400">
                  99.4% First-Visit Approval Rate
                </div>
                <div className="text-[11px] text-slate-300">
                  15,000+ Indian citizens assisted nationwide
                </div>
              </div>
            </div>
          </div>

          {/* Client Story & Slider Controls */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="h-[2px] w-6 bg-orange-500" />
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-amber-400">
                Client Feedback
              </span>
            </div>

            <h2 className="font-display font-extrabold text-fluid-h2 text-white mb-6">
              What Our Clients Say
            </h2>

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.25 }}
                className="mb-8"
              >
                <p className="text-base sm:text-xl text-slate-100 leading-relaxed font-normal mb-6">
                  “{TESTIMONIALS[active].quote}”
                </p>
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <div className="font-display font-bold text-base text-white">
                      {TESTIMONIALS[active].name}
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5">
                      {TESTIMONIALS[active].location}
                    </div>
                    <div className="flex items-center gap-1 text-amber-400 mt-2">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center justify-between pt-5 border-t border-white/10">
              <div className="flex gap-1.5">
                {TESTIMONIALS.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActive(idx)}
                    aria-label={`View story ${idx + 1}`}
                    className={`h-2 rounded-full transition-all ${
                      idx === active ? 'w-7 bg-amber-400' : 'w-2 bg-white/25'
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous story"
                  className="min-h-[44px] min-w-[44px] rounded-full border border-white/20 hover:bg-white/10 flex items-center justify-center transition"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next story"
                  className="min-h-[44px] min-w-[44px] rounded-full border border-white/20 hover:bg-white/10 flex items-center justify-center transition"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
