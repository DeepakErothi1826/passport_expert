import { motion } from 'framer-motion';
import { ArrowRight, Clock } from 'lucide-react';
import { SERVICES } from '../data/services';
import { ServiceIcon } from './ServiceIcon';

export function ServicesSection({ onSelectService }) {
  return (
    <section id="services" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 mb-2.5">
              <span className="h-[2px] w-6 bg-orange-600" />
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-orange-600">
                Our Core Services
              </span>
            </div>
            <h2 className="font-display font-extrabold text-fluid-h2 text-navy-900">
              Document &amp; Registration Services Built for First-Visit Approval
            </h2>
          </div>
          <p className="text-slate-600 text-sm sm:text-base max-w-md leading-relaxed">
            Select any service below to open the interactive Document Advisor with exact proof
            checklists, timelines, and appointment rules.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {SERVICES.map((svc, idx) => (
            <motion.article
              key={svc.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.38, delay: idx * 0.05 }}
              onClick={() => onSelectService(svc)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectService(svc);
                }
              }}
              className="group rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-elevated hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              {/* Real Photo Thumbnail Header */}
              <div className="relative h-44 overflow-hidden bg-navy-900">
                <img
                  src={svc.image}
                  alt={svc.title}
                  width="800"
                  height="450"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/65 via-transparent to-transparent" />
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-navy-950/85 text-amber-400 font-display font-bold text-xs tracking-wider backdrop-blur-sm">
                  {svc.number}
                </span>
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 text-[11px] font-medium text-white bg-navy-950/75 px-2.5 py-1 rounded-md backdrop-blur-sm">
                  <Clock className="w-3 h-3 text-amber-400" />
                  {svc.timeline.split('|')[0].trim()}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-orange-50 text-orange-600 flex items-center justify-center shrink-0 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                      <ServiceIcon name={svc.iconName} className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-lg text-navy-900 leading-snug group-hover:text-orange-600 transition-colors">
                        {svc.title}
                      </h3>
                      <p className="text-xs font-medium text-slate-500 mt-0.5">{svc.tagline}</p>
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed mb-4">{svc.description}</p>
                </div>

                <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between text-sm font-semibold text-navy-900 group-hover:text-orange-600">
                  <span>View Document Checklist</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
