import { useEffect, useState } from 'react';
import {
  Users,
  FolderKanban,
  CheckCircle2,
  AlertCircle,
  Download,
  Plus,
  Search,
  Edit3,
  Trash2,
  X,
  Loader2,
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { useToast } from '../context/ToastContext';
import { api, getErrorMessage } from '../services/api';
import { APPLICATION_STAGES, SERVICE_DROPDOWN_OPTIONS } from '../data/services';

const QUERY_STATUSES = ['new', 'contacted', 'converted', 'closed'];

function escapeCsvCell(val) {
  const str = String(val ?? '');
  const safe = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  return `"${safe.replace(/"/g, '""')}"`;
}

export function AdminPage() {
  const { showToast } = useToast();
  const [tab, setTab] = useState('queries');
  const [stats, setStats] = useState({
    totalLeads: 0,
    newLeads: 0,
    activeApplications: 0,
    completedCases: 0,
    pendingAction: 0,
  });

  const [queries, setQueries] = useState([]);
  const [queryFilter, setQueryFilter] = useState('');
  const [querySearch, setQuerySearch] = useState('');

  const [applications, setApplications] = useState([]);
  const [appFilter, setAppFilter] = useState('');
  const [appSearch, setAppSearch] = useState('');

  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingApp, setEditingApp] = useState(null);
  const [savingApp, setSavingApp] = useState(false);

  const [formState, setFormState] = useState({
    trackingId: '',
    clientName: '',
    clientPhone: '',
    clientEmail: '',
    serviceType: SERVICE_DROPDOWN_OPTIONS[0],
    currentStage: 'received',
    notes: '',
    adminNotes: '',
  });

  const fetchDashboard = async () => {
    setLoading(true);
    try {
      const [statsRes, qRes, appRes] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/admin/queries', {
          params: { status: queryFilter || undefined, search: querySearch || undefined },
        }),
        api.get('/admin/applications', {
          params: { stage: appFilter || undefined, search: appSearch || undefined },
        }),
      ]);
      setStats(statsRes.data);
      setQueries(qRes.data.queries || []);
      setApplications(appRes.data.applications || []);
    } catch (err) {
      showToast(getErrorMessage(err, 'Failed to load admin dashboard'), 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, [queryFilter, appFilter]);

  const handleQueryStatusChange = async (id, status) => {
    try {
      const { data } = await api.patch(`/admin/queries/${id}`, { status });
      setQueries((prev) => prev.map((q) => (q._id === id ? data.query : q)));
      showToast(`Lead marked as ${status}`, 'success');
      const s = await api.get('/admin/stats');
      setStats(s.data);
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    }
  };

  const exportQueriesCsv = () => {
    const headers = ['Name', 'Phone', 'Email', 'Service', 'Preferred Time', 'Status', 'Message', 'Created'];
    const rows = queries.map((q) => [
      q.name,
      q.phone,
      q.email,
      q.serviceType,
      q.preferredTime,
      q.status,
      q.message,
      new Date(q.createdAt).toISOString(),
    ]);
    const csv = [headers, ...rows].map((row) => row.map(escapeCsvCell).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `passport-expert-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const openCreateModal = () => {
    setEditingApp(null);
    setFormState({
      trackingId: '',
      clientName: '',
      clientPhone: '',
      clientEmail: '',
      serviceType: SERVICE_DROPDOWN_OPTIONS[0],
      currentStage: 'received',
      notes: 'Application received. Specialist verification in progress.',
      adminNotes: '',
    });
    setModalOpen(true);
  };

  const openEditModal = (app) => {
    setEditingApp(app);
    setFormState({
      trackingId: app.trackingId,
      clientName: app.clientName,
      clientPhone: app.clientPhone,
      clientEmail: app.clientEmail || '',
      serviceType: app.serviceType,
      currentStage: app.currentStage,
      notes: app.notes || '',
      adminNotes: app.adminNotes || '',
    });
    setModalOpen(true);
  };

  const handleSaveApplication = async (e) => {
    e.preventDefault();
    setSavingApp(true);
    try {
      const payload = { ...formState };
      if (!payload.trackingId.trim()) delete payload.trackingId;

      if (editingApp) {
        const { data } = await api.patch(`/admin/applications/${editingApp._id}`, payload);
        setApplications((prev) =>
          prev.map((a) => (a._id === editingApp._id ? data.application : a))
        );
        showToast('Application updated successfully', 'success');
      } else {
        const { data } = await api.post('/admin/applications', payload);
        setApplications((prev) => [data.application, ...prev]);
        showToast(`Created application ${data.application.trackingId}`, 'success');
      }
      setModalOpen(false);
      const s = await api.get('/admin/stats');
      setStats(s.data);
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    } finally {
      setSavingApp(false);
    }
  };

  const handleDeleteApp = async (id, trackingId) => {
    if (!window.confirm(`Delete application ${trackingId}? This cannot be undone.`)) return;
    try {
      await api.delete(`/admin/applications/${id}`);
      setApplications((prev) => prev.filter((a) => a._id !== id));
      showToast(`Deleted ${trackingId}`, 'info');
      const s = await api.get('/admin/stats');
      setStats(s.data);
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    }
  };

  const kpis = [
    { label: 'Total Leads', value: stats.totalLeads, icon: Users, color: 'text-sky-600 bg-sky-50' },
    {
      label: 'Active Applications',
      value: stats.activeApplications,
      icon: FolderKanban,
      color: 'text-amber-600 bg-amber-50',
    },
    {
      label: 'Completed Cases',
      value: stats.completedCases,
      icon: CheckCircle2,
      color: 'text-emerald-600 bg-emerald-50',
    },
    {
      label: 'Pending Action',
      value: stats.pendingAction + stats.newLeads,
      icon: AlertCircle,
      color: 'text-orange-600 bg-orange-50',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-orange-600">
              Admin Operations Console
            </span>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-navy-900 mt-1">
              Consultancy CRM &amp; Application Tracker
            </h1>
          </div>

          <button
            type="button"
            onClick={openCreateModal}
            className="min-h-[44px] px-5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-sm hover:brightness-110 transition"
          >
            <Plus className="w-4 h-4" />
            New Application ID
          </button>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {kpis.map(({ label, value, icon: Icon, color }) => (
            <div
              key={label}
              className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm flex items-center justify-between gap-3"
            >
              <div>
                <div className="text-xs font-semibold text-slate-500">{label}</div>
                <div className="font-display font-extrabold text-2xl sm:text-3xl text-navy-900 mt-1">
                  {value}
                </div>
              </div>
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${color}`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>
          ))}
        </div>

        {/* Workspace Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div className="inline-flex p-1 rounded-xl bg-slate-200/80">
            <button
              type="button"
              onClick={() => setTab('queries')}
              className={`min-h-[42px] px-5 rounded-lg text-sm font-semibold transition ${
                tab === 'queries' ? 'bg-white text-navy-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Leads / Queries ({queries.length})
            </button>
            <button
              type="button"
              onClick={() => setTab('applications')}
              className={`min-h-[42px] px-5 rounded-lg text-sm font-semibold transition ${
                tab === 'applications' ? 'bg-white text-navy-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Applications ({applications.length})
            </button>
          </div>

          {tab === 'queries' && (
            <button
              type="button"
              onClick={exportQueriesCsv}
              className="min-h-[42px] px-4 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-sm font-semibold text-navy-900 inline-flex items-center gap-2 transition"
            >
              <Download className="w-4 h-4" />
              Export CSV
            </button>
          )}
        </div>

        {/* Tab 1: Leads Manager */}
        {tab === 'queries' ? (
          <div className="rounded-2xl bg-white border border-slate-200 shadow-soft overflow-hidden">
            <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={querySearch}
                  onChange={(e) => setQuerySearch(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && fetchDashboard()}
                  placeholder="Search leads by name, phone, email, or service..."
                  className="w-full min-h-[42px] pl-10 pr-4 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <select
                value={queryFilter}
                onChange={(e) => setQueryFilter(e.target.value)}
                className="min-h-[42px] px-3.5 rounded-xl border border-slate-300 text-sm bg-white"
              >
                <option value="">All Statuses</option>
                {QUERY_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s.toUpperCase()}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={fetchDashboard}
                className="min-h-[42px] px-4 rounded-xl bg-navy-900 text-white text-sm font-semibold"
              >
                Search
              </button>
            </div>

            {loading ? (
              <div className="p-8 text-center text-sm text-slate-500">Loading leads...</div>
            ) : queries.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-500">No leads found.</div>
            ) : (
              <>
                <div className="md:hidden divide-y divide-slate-200">
                  {queries.map((q) => (
                    <div key={q._id} className="p-4 space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="font-semibold text-navy-900">{q.name}</div>
                          <div className="text-xs text-slate-500">{q.phone} • {q.email}</div>
                        </div>
                        <select
                          value={q.status}
                          onChange={(e) => handleQueryStatusChange(q._id, e.target.value)}
                          className="min-h-[38px] px-2.5 rounded-lg border border-slate-300 text-xs font-semibold bg-white"
                        >
                          {QUERY_STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {s.toUpperCase()}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="text-xs font-medium text-slate-800">{q.serviceType}</div>
                      {q.message && <p className="text-xs text-slate-600">{q.message}</p>}
                    </div>
                  ))}
                </div>
                <div className="hidden md:block overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[780px]">
                  <thead className="bg-slate-50 text-xs font-bold uppercase text-slate-500 border-b border-slate-200">
                    <tr>
                      <th className="py-3.5 px-4">Client</th>
                      <th className="py-3.5 px-4">Service &amp; Slot</th>
                      <th className="py-3.5 px-4">Message</th>
                      <th className="py-3.5 px-4">Date</th>
                      <th className="py-3.5 px-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {queries.map((q) => (
                      <tr key={q._id} className="hover:bg-slate-50/70">
                        <td className="py-3.5 px-4">
                          <div className="font-semibold text-navy-900">{q.name}</div>
                          <div className="text-xs text-slate-500">{q.phone} • {q.email}</div>
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="font-medium text-slate-800">{q.serviceType}</div>
                          <div className="text-xs text-slate-500">{q.preferredTime}</div>
                        </td>
                        <td className="py-3.5 px-4 max-w-xs truncate text-slate-600">
                          {q.message || '—'}
                        </td>
                        <td className="py-3.5 px-4 text-xs text-slate-500 whitespace-nowrap">
                          {new Date(q.createdAt).toLocaleDateString('en-IN')}
                        </td>
                        <td className="py-3.5 px-4">
                          <select
                            value={q.status}
                            onChange={(e) => handleQueryStatusChange(q._id, e.target.value)}
                            className="min-h-[38px] px-2.5 rounded-lg border border-slate-300 text-xs font-semibold bg-white"
                          >
                            {QUERY_STATUSES.map((s) => (
                              <option key={s} value={s}>
                                {s.toUpperCase()}
                              </option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                </div>
              </>
            )}
          </div>
        ) : (
          /* Tab 2: Applications Manager */
          <div className="rounded-2xl bg-white border border-slate-200 shadow-soft overflow-hidden">
            <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={appSearch}
                  onChange={(e) => setAppSearch(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && fetchDashboard()}
                  placeholder="Search by Tracking ID, client name, or phone..."
                  className="w-full min-h-[42px] pl-10 pr-4 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <select
                value={appFilter}
                onChange={(e) => setAppFilter(e.target.value)}
                className="min-h-[42px] px-3.5 rounded-xl border border-slate-300 text-sm bg-white"
              >
                <option value="">All Stages</option>
                {APPLICATION_STAGES.map((st) => (
                  <option key={st.key} value={st.key}>
                    {st.label}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={fetchDashboard}
                className="min-h-[42px] px-4 rounded-xl bg-navy-900 text-white text-sm font-semibold"
              >
                Search
              </button>
            </div>

            {loading ? (
              <div className="p-8 text-center text-sm text-slate-500">Loading applications...</div>
            ) : applications.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-500">No applications found.</div>
            ) : (
              <>
                <div className="md:hidden divide-y divide-slate-200">
                  {applications.map((app) => (
                    <div key={app._id} className="p-4 space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="font-display font-bold text-navy-900">
                            {app.trackingId}
                          </div>
                          <div className="text-xs text-slate-600">
                            {app.clientName} • {app.clientPhone}
                          </div>
                        </div>
                        <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-900">
                          {APPLICATION_STAGES.find((s) => s.key === app.currentStage)?.shortLabel ||
                            app.currentStage}
                        </span>
                      </div>
                      <div className="text-xs font-medium text-slate-700">{app.serviceType}</div>
                      {app.notes && <p className="text-xs text-slate-500">{app.notes}</p>}
                      <div className="flex gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => openEditModal(app)}
                          className="min-h-[38px] px-3 rounded-lg border border-slate-300 text-xs font-semibold text-navy-900 inline-flex items-center gap-1"
                        >
                          <Edit3 className="w-3.5 h-3.5" /> Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteApp(app._id, app.trackingId)}
                          className="min-h-[38px] px-3 rounded-lg border border-rose-200 text-xs font-semibold text-rose-600 inline-flex items-center gap-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="hidden md:block overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[820px]">
                  <thead className="bg-slate-50 text-xs font-bold uppercase text-slate-500 border-b border-slate-200">
                    <tr>
                      <th className="py-3.5 px-4">Tracking ID</th>
                      <th className="py-3.5 px-4">Client</th>
                      <th className="py-3.5 px-4">Service</th>
                      <th className="py-3.5 px-4">Stage</th>
                      <th className="py-3.5 px-4">Notes</th>
                      <th className="py-3.5 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {applications.map((app) => (
                      <tr key={app._id} className="hover:bg-slate-50/70">
                        <td className="py-3.5 px-4 font-display font-bold text-navy-900 whitespace-nowrap">
                          {app.trackingId}
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="font-semibold text-slate-800">{app.clientName}</div>
                          <div className="text-xs text-slate-500">{app.clientPhone}</div>
                        </td>
                        <td className="py-3.5 px-4 text-slate-700">{app.serviceType}</td>
                        <td className="py-3.5 px-4">
                          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-900 whitespace-nowrap">
                            {APPLICATION_STAGES.find((s) => s.key === app.currentStage)?.shortLabel ||
                              app.currentStage}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 max-w-xs truncate text-xs text-slate-600">
                          {app.notes}
                        </td>
                        <td className="py-3.5 px-4 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => openEditModal(app)}
                            aria-label={`Edit ${app.trackingId}`}
                            className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-navy-900 inline-flex"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteApp(app._id, app.trackingId)}
                            aria-label={`Delete ${app.trackingId}`}
                            className="p-2 rounded-lg text-slate-500 hover:bg-rose-50 hover:text-rose-600 inline-flex ml-1"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                </div>
              </>
            )}
          </div>
        )}
      </main>

      {/* Create / Edit Application Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-[65] flex items-center justify-center p-4 bg-navy-950/75 backdrop-blur-sm">
          <div className="w-full max-w-xl bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
            <div className="bg-navy-900 text-white px-6 py-4 flex items-center justify-between">
              <h2 className="font-display font-bold text-lg">
                {editingApp ? `Update ${editingApp.trackingId}` : 'Create New Application Record'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveApplication} className="p-6 space-y-4 overflow-y-auto">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-navy-900 mb-1">
                    Tracking ID (leave blank to auto-generate)
                  </label>
                  <input
                    type="text"
                    placeholder="PE-2026-1042"
                    value={formState.trackingId}
                    onChange={(e) => setFormState({ ...formState, trackingId: e.target.value })}
                    disabled={!!editingApp}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 text-sm disabled:bg-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-navy-900 mb-1">
                    Current Stage *
                  </label>
                  <select
                    value={formState.currentStage}
                    onChange={(e) => setFormState({ ...formState, currentStage: e.target.value })}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 text-sm bg-white"
                  >
                    {APPLICATION_STAGES.map((st) => (
                      <option key={st.key} value={st.key}>
                        {st.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-navy-900 mb-1">
                    Client Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.clientName}
                    onChange={(e) => setFormState({ ...formState, clientName: e.target.value })}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-navy-900 mb-1">
                    Client Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formState.clientPhone}
                    onChange={(e) => setFormState({ ...formState, clientPhone: e.target.value })}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-navy-900 mb-1">
                    Client Email (for portal sync)
                  </label>
                  <input
                    type="email"
                    value={formState.clientEmail}
                    onChange={(e) => setFormState({ ...formState, clientEmail: e.target.value })}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-navy-900 mb-1">
                    Service Type *
                  </label>
                  <select
                    value={formState.serviceType}
                    onChange={(e) => setFormState({ ...formState, serviceType: e.target.value })}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 text-sm bg-white"
                  >
                    {SERVICE_DROPDOWN_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-navy-900 mb-1">
                  Client-Facing Status Note
                </label>
                <textarea
                  rows={2}
                  value={formState.notes}
                  onChange={(e) => setFormState({ ...formState, notes: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-navy-900 mb-1">
                  Internal Admin Notes (Private)
                </label>
                <textarea
                  rows={2}
                  value={formState.adminNotes}
                  onChange={(e) => setFormState({ ...formState, adminNotes: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-amber-50/40"
                />
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="min-h-[44px] px-5 rounded-xl border border-slate-300 text-sm font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingApp}
                  className="min-h-[44px] px-6 rounded-xl bg-navy-900 text-white text-sm font-semibold inline-flex items-center gap-2 disabled:opacity-60"
                >
                  {savingApp && <Loader2 className="w-4 h-4 animate-spin" />}
                  {editingApp ? 'Save Changes' : 'Create Application'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
