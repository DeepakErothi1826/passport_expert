import { motion } from 'framer-motion';
import { ClipboardList, FileSearch, CalendarCheck2 } from 'lucide-react';
import { PROCESS_STEPS } from '../data/services';

const STEP_ICONS = [ClipboardList, FileSearch, CalendarCheck2];

export function ProcessSection() {
  return (
    <section id="process" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 mb-2.5">
            <span className="h-[2px] w-5 bg-orange-600" />
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-orange-600">
              How Our Desk Works
            </span>
            <span className="h-[2px] w-5 bg-orange-600" />
          </div>
          <h2 className="font-display font-extrabold text-fluid-h2 text-navy-900 mb-3">
            Three Clear Steps from Inquiry to Delivery
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Simple, accountable milestones—so you always know what has been filed and what happens
            next.
          </p>
        </div>

        <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-7">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-[16%] right-[16%] h-[2px] bg-slate-200"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              style={{ transformOrigin: 'left' }}
              className="h-full bg-gradient-to-r from-navy-900 via-orange-500 to-emerald-500"
            />
          </div>

          {PROCESS_STEPS.map((step, index) => {
            const Icon = STEP_ICONS[index];
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="relative bg-slate-50/80 rounded-2xl border border-slate-200 p-6 sm:p-7"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-navy-900 text-amber-400 flex items-center justify-center shadow-sm relative z-10">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-display font-extrabold text-4xl text-slate-200 select-none">
                    {step.number}
                  </span>
                </div>
                <h3 className="font-display font-bold text-lg text-navy-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
