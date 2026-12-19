import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, CheckSquare, Square, Clock, Info, ArrowRight, FileText } from 'lucide-react';
import { SERVICES } from '../data/services';
import { ServiceIcon } from './ServiceIcon';

export function ServiceChecklistDrawer({ service, onClose, onSelectService, onApply }) {
  const [checkedItems, setCheckedItems] = useState({});

  useEffect(() => {
    setCheckedItems({});
  }, [service?.id]);

  useEffect(() => {
    if (!service) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [service, onClose]);

  const toggleItem = (key) => {
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const totalDocs = service
    ? service.checklist.reduce((sum, group) => sum + group.items.length, 0)
    : 0;
  const checkedCount = Object.values(checkedItems).filter(Boolean).length;

  return (
    <AnimatePresence>
      {service && (
        <div className="fixed inset-0 z-[60] flex justify-end" role="dialog" aria-modal="true">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-navy-950/70 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="relative w-full max-w-xl bg-white h-full shadow-2xl flex flex-col z-10 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-navy-900 text-white px-5 py-5 sm:px-6 flex items-start justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                  <ServiceIcon name={service.iconName} className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                    Document Advisor • Service {service.number}
                  </span>
                  <h3 className="font-display font-bold text-xl text-white mt-0.5">
                    {service.title}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close document checklist"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 text-white transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Service switcher pills */}
            <div className="px-5 py-3 bg-slate-100 border-b border-slate-200 flex gap-2 overflow-x-auto">
              {SERVICES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => onSelectService(s)}
                  className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                    s.id === service.id
                      ? 'bg-navy-900 text-white shadow-sm'
                      : 'bg-white text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {s.number}. {s.shortTitle}
                </button>
              ))}
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-6 space-y-6">
              {/* Timeline & Appointment Note */}
              <div className="grid sm:grid-cols-2 gap-3">
                <div className="rounded-xl bg-amber-50 border border-amber-200/80 p-3.5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-amber-800 mb-1">
                    <Clock className="w-4 h-4" />
                    Estimated Timeline
                  </div>
                  <p className="text-sm font-medium text-navy-900">{service.timeline}</p>
                </div>

                <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-navy-800 mb-1">
                    <Info className="w-4 h-4 text-sky-600" />
                    Appointment Guidance
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{service.appointmentNote}</p>
                </div>
              </div>

              {/* Interactive Checklist */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-display font-bold text-base text-navy-900 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-amber-600" />
                    Required Document Checklist
                  </h4>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    {checkedCount}/{totalDocs} Ready
                  </span>
                </div>

                <div className="space-y-4">
                  {service.checklist.map((group) => (
                    <div
                      key={group.category}
                      className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
                    >
                      <div className="text-xs font-bold uppercase tracking-wider text-navy-800 mb-2.5">
                        {group.category}
                      </div>
                      <ul className="space-y-2">
                        {group.items.map((item) => {
                          const key = `${group.category}:${item}`;
                          const isChecked = !!checkedItems[key];
                          return (
                            <li key={item}>
                              <button
                                type="button"
                                onClick={() => toggleItem(key)}
                                className="w-full flex items-start gap-3 text-left p-2 rounded-xl hover:bg-white transition"
                              >
                                {isChecked ? (
                                  <CheckSquare className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                                ) : (
                                  <Square className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                                )}
                                <span
                                  className={`text-sm leading-snug ${
                                    isChecked ? 'text-slate-400 line-through' : 'text-slate-700'
                                  }`}
                                >
                                  {item}
                                </span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Step-by-step Workflow */}
              <div>
                <h4 className="font-display font-bold text-base text-navy-900 mb-3">
                  How We Process Your Case
                </h4>
                <ol className="space-y-2.5">
                  {service.steps.map((step, idx) => (
                    <li
                      key={step}
                      className="flex items-center gap-3 text-sm text-slate-700 bg-white border border-slate-200 rounded-xl px-4 py-3"
                    >
                      <span className="w-6 h-6 rounded-full bg-navy-900 text-amber-400 font-bold text-xs flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Sticky Bottom CTA */}
            <div className="p-4 sm:p-5 border-t border-slate-200 bg-slate-50 flex flex-col sm:flex-row gap-3 items-center justify-between">
              <p className="text-xs text-slate-500">
                Missing a document? Our team advises valid alternatives.
              </p>
              <button
                type="button"
                onClick={() => onApply(service.title)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] px-6 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold text-sm shadow-md hover:brightness-110 transition shrink-0"
              >
                Apply / Request Callback
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
