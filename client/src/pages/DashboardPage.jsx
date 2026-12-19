import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Circle,
  Clock,
  FileText,
  Plus,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { ConsultationModal } from '../components/ConsultationModal';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { api, getErrorMessage } from '../services/api';
import { APPLICATION_STAGES } from '../data/services';

export function DashboardPage() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [consultOpen, setConsultOpen] = useState(false);

  const loadMyApps = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/applications/my');
      setApplications(data.applications || []);
    } catch (err) {
      showToast(getErrorMessage(err, 'Could not load your applications'), 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMyApps();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar onBookConsultation={() => setConsultOpen(true)} />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              Verified Client Portal
            </span>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-navy-900">
              Welcome, {user?.name}
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              {user?.email} • {user?.phone}
            </p>
          </div>

          <div className="flex items-center gap-3">
            {user?.role === 'admin' && (
              <Link
                to="/admin"
                className="min-h-[44px] px-4 rounded-xl bg-navy-900 text-white text-sm font-semibold inline-flex items-center"
              >
                Open Admin Panel
              </Link>
            )}
            <button
              type="button"
              onClick={loadMyApps}
              aria-label="Refresh applications"
              className="min-h-[44px] min-w-[44px] rounded-xl border border-slate-300 bg-white hover:bg-slate-100 flex items-center justify-center transition"
            >
              <RefreshCw className={`w-4 h-4 text-slate-700 ${loading ? 'animate-spin' : ''}`} />
            </button>
            <button
              type="button"
              onClick={() => setConsultOpen(true)}
              className="min-h-[44px] px-5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold text-sm inline-flex items-center gap-2 shadow-sm hover:brightness-110 transition"
            >
              <Plus className="w-4 h-4" />
              New Request
            </button>
          </div>
        </div>

        {loading ? (
          <div className="space-y-4">
            {[1, 2].map((n) => (
              <div
                key={n}
                className="h-48 rounded-2xl bg-white border border-slate-200 p-6 animate-pulse"
              />
            ))}
          </div>
        ) : applications.length === 0 ? (
          <div className="rounded-3xl bg-white border border-slate-200 p-10 text-center shadow-soft">
            <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto mb-4">
              <FileText className="w-7 h-7" />
            </div>
            <h2 className="font-display font-bold text-xl text-navy-900 mb-2">
              No Active Applications Linked Yet
            </h2>
            <p className="text-sm text-slate-600 max-w-md mx-auto mb-6">
              Once our consultancy initiates your case, your Tracking ID, live milestones, and
              checklist verification status will appear right here.
            </p>
            <button
              type="button"
              onClick={() => setConsultOpen(true)}
              className="min-h-[46px] px-6 rounded-xl bg-navy-900 text-white font-semibold text-sm hover:bg-navy-800 transition"
            >
              Book a Free Consultation
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {applications.map((app) => {
              const stageIdx = Math.max(
                0,
                APPLICATION_STAGES.findIndex((s) => s.key === app.currentStage)
              );
              return (
                <article
                  key={app._id}
                  className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-7 shadow-soft"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-5 border-b border-slate-200">
                    <div>
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <span className="font-display font-extrabold text-lg text-navy-900">
                          {app.trackingId}
                        </span>
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-900">
                          {APPLICATION_STAGES[stageIdx]?.label}
                        </span>
                      </div>
                      <p className="text-sm font-medium text-slate-700 mt-1">{app.serviceType}</p>
                    </div>
                    <div className="text-xs text-slate-500 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      Last updated {new Date(app.updatedAt).toLocaleDateString('en-IN')}
                    </div>
                  </div>

                  {/* Progress Timeline */}
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 mb-5">
                    {APPLICATION_STAGES.map((stage, idx) => {
                      const done = idx < stageIdx;
                      const current = idx === stageIdx;
                      return (
                        <div
                          key={stage.key}
                          className={`rounded-xl px-3 py-2.5 border text-xs ${
                            current
                              ? 'bg-amber-50 border-amber-400 font-bold text-navy-900'
                              : done
                              ? 'bg-emerald-50 border-emerald-200 text-emerald-900 font-semibold'
                              : 'bg-slate-50 border-slate-200 text-slate-400'
                          }`}
                        >
                          {idx + 1}. {stage.shortLabel}
                        </div>
                      );
                    })}
                  </div>

                  {/* Admin Remarks */}
                  {app.notes && (
                    <div className="rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-sm text-slate-700 mb-5">
                      <span className="font-semibold text-navy-900">Specialist Remarks: </span>
                      {app.notes}
                    </div>
                  )}

                  {/* Checklist Status */}
                  {app.checklistStatus?.length > 0 && (
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                        Document Verification Checklist
                      </h3>
                      <div className="grid sm:grid-cols-2 gap-2">
                        {app.checklistStatus.map((item) => (
                          <div
                            key={item.label}
                            className="flex items-center gap-2.5 rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                          >
                            {item.completed ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                            ) : (
                              <Circle className="w-4 h-4 text-slate-300 shrink-0" />
                            )}
                            <span
                              className={
                                item.completed ? 'text-slate-700' : 'text-slate-500'
                              }
                            >
                              {item.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </main>

      <ConsultationModal open={consultOpen} onClose={() => setConsultOpen(false)} />
    </div>
  );
}
