import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, CheckCircle2, Clock, AlertCircle, Loader2, MapPin } from 'lucide-react';
import { api, getErrorMessage } from '../services/api';
import { APPLICATION_STAGES } from '../data/services';

const INDIA_HUBS = [
  { city: 'Delhi NCR', x: '42%', y: '24%' },
  { city: 'Chandigarh', x: '37%', y: '16%' },
  { city: 'Mumbai', x: '26%', y: '56%' },
  { city: 'Bengaluru', x: '44%', y: '78%' },
  { city: 'Kolkata', x: '72%', y: '44%' },
  { city: 'Chennai', x: '52%', y: '80%' },
];

export function StatusTrackerSection() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [results, setResults] = useState(null);

  const handleTrack = async (e, overrideValue) => {
    if (e) e.preventDefault();
    const target = (overrideValue ?? query).trim();
    if (target.length < 4) {
      setError('Enter a valid Tracking ID (e.g., PE-2026-1042), phone number, or email.');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const { data } = await api.get('/applications/track', { params: { q: target } });
      setResults(data.results || []);
    } catch (err) {
      setResults(null);
      setError(getErrorMessage(err, 'No matching application found.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="track" className="py-16 sm:py-20 bg-slate-50 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Left Tracker Input Column */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2.5 mb-2.5">
              <span className="h-[2px] w-6 bg-orange-600" />
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-orange-600">
                Track Your Application
              </span>
            </div>
            <h2 className="font-display font-extrabold text-fluid-h2 text-navy-900 mb-3">
              Real-Time Application Status Tracker
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
              Enter your Passport Expert Tracking ID (e.g.{' '}
              <code className="px-1.5 py-0.5 rounded bg-slate-200 text-navy-900 font-semibold text-xs">
                PE-2026-1042
              </code>
              ) or registered mobile / email to check where your file stands.
            </p>

            <form onSubmit={(e) => handleTrack(e)} className="flex flex-col sm:flex-row gap-2.5 mb-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Tracking ID, Phone, or Email"
                  aria-label="Application Tracking ID, Phone, or Email"
                  className="w-full min-h-[48px] pl-10 pr-4 rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="min-h-[48px] px-6 rounded-lg bg-orange-600 hover:bg-orange-500 text-white font-semibold text-sm shadow-sm disabled:opacity-60 transition inline-flex items-center justify-center gap-2 shrink-0"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                {loading ? 'Checking...' : 'Track Status'}
              </button>
            </form>

            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span>Sample Tracking ID:</span>
              <button
                type="button"
                onClick={() => {
                  setQuery('PE-2026-1042');
                  handleTrack(null, 'PE-2026-1042');
                }}
                className="font-semibold text-navy-900 underline decoration-orange-500 underline-offset-4 hover:text-orange-600"
              >
                PE-2026-1042
              </button>
            </div>

            {error && (
              <div className="mt-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 px-4 py-3 text-sm flex items-center gap-2.5">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                <span>{error}</span>
              </div>
            )}
          </div>

          {/* Right Service Network Map (turns into live result card when searched) */}
          <div className="lg:col-span-6">
            {results && results.length > 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                {results.map((app) => {
                  const stageIdx = Math.max(
                    0,
                    APPLICATION_STAGES.findIndex((s) => s.key === app.currentStage)
                  );
                  return (
                    <div
                      key={app.trackingId}
                      className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-soft"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-200">
                        <div>
                          <div className="flex items-center gap-2.5">
                            <span className="font-display font-extrabold text-lg text-navy-900">
                              {app.trackingId}
                            </span>
                            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">
                              {APPLICATION_STAGES[stageIdx]?.label}
                            </span>
                          </div>
                          <p className="text-xs text-slate-600 mt-0.5">
                            {app.applicant} • {app.serviceType}
                          </p>
                        </div>
                        <span className="text-xs text-slate-500 flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {new Date(app.updatedAt).toLocaleDateString('en-IN')}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 mb-4">
                        {APPLICATION_STAGES.map((stage, idx) => {
                          const isCompleted = idx < stageIdx;
                          const isCurrent = idx === stageIdx;
                          return (
                            <div
                              key={stage.key}
                              className={`rounded-lg p-2.5 border text-xs ${
                                isCurrent
                                  ? 'bg-amber-50 border-amber-400'
                                  : isCompleted
                                  ? 'bg-emerald-50 border-emerald-200'
                                  : 'bg-slate-50 border-slate-200 opacity-60'
                              }`}
                            >
                              <div className="flex items-center gap-1.5 font-bold text-navy-900">
                                <CheckCircle2
                                  className={`w-3.5 h-3.5 shrink-0 ${
                                    isCurrent
                                      ? 'text-orange-600'
                                      : isCompleted
                                      ? 'text-emerald-600'
                                      : 'text-slate-400'
                                  }`}
                                />
                                <span>{stage.shortLabel}</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {app.notes && (
                        <div className="rounded-lg bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-xs sm:text-sm text-slate-700">
                          <strong className="text-navy-900">Specialist Note:</strong> {app.notes}
                        </div>
                      )}
                    </div>
                  );
                })}
              </motion.div>
            ) : (
              <div className="relative rounded-2xl bg-white border border-slate-200 p-6 shadow-sm overflow-hidden min-h-[260px] flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2 relative z-10">
                  <span className="text-xs font-bold uppercase tracking-wider text-navy-900">
                    Pan-India RPO &amp; Desk Coverage
                  </span>
                  <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                    Live Tracking Active
                  </span>
                </div>

                {/* Dotted Geographic Visual */}
                <div
                  aria-hidden="true"
                  className="relative h-44 my-3 rounded-xl bg-slate-50 border border-slate-100 overflow-hidden"
                  style={{
                    backgroundImage:
                      'radial-gradient(circle at 2px 2px, rgba(16,42,67,0.16) 1.4px, transparent 0)',
                    backgroundSize: '14px 14px',
                  }}
                >
                  {INDIA_HUBS.map((hub) => (
                    <div
                      key={hub.city}
                      style={{ left: hub.x, top: hub.y }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1"
                    >
                      <span className="w-5 h-5 rounded-full bg-orange-600/20 flex items-center justify-center">
                        <MapPin className="w-3.5 h-3.5 text-orange-600 fill-orange-500/20" />
                      </span>
                      <span className="text-[10px] font-bold text-navy-900 bg-white/90 px-1.5 py-0.5 rounded shadow-sm border border-slate-200">
                        {hub.city}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="text-xs text-slate-500">
                  Covers all 36 Regional Passport Offices (RPOs), UIDAI Seva Kendras, and SDM
                  offices across India.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
