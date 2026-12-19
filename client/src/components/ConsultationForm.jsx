import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, Send, ShieldCheck } from 'lucide-react';
import { api, getErrorMessage } from '../services/api';
import { SERVICE_DROPDOWN_OPTIONS } from '../data/services';
import { useToast } from '../context/ToastContext';

const inquirySchema = z.object({
  name: z.string().trim().min(2, 'Enter your full name'),
  phone: z
    .string()
    .trim()
    .regex(/^[+]?[0-9\s-]{8,16}$/, 'Enter a valid 10-digit mobile number'),
  email: z.string().trim().email('Enter a valid email address'),
  serviceType: z.string().min(2, 'Please select a service'),
  preferredTime: z.string().min(2),
  message: z.string().trim().max(1000, 'Message is too long').optional(),
});

const TIME_SLOTS = [
  'Anytime (10 AM - 10 PM)',
  'Morning (10 AM - 1 PM)',
  'Afternoon (1 PM - 5 PM)',
  'Evening (5 PM - 10 PM)',
];

export function ConsultationForm({ defaultService = '', onSuccess }) {
  const { showToast } = useToast();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      serviceType: defaultService || SERVICE_DROPDOWN_OPTIONS[0],
      preferredTime: TIME_SLOTS[0],
      message: '',
    },
  });

  useEffect(() => {
    if (defaultService) {
      setValue('serviceType', defaultService);
    }
  }, [defaultService, setValue]);

  const onSubmit = async (values) => {
    try {
      await api.post('/queries', values);
      showToast('Consultation booked! Our specialist will call you at your preferred time.', 'success');
      reset({
        name: '',
        phone: '',
        email: '',
        serviceType: defaultService || SERVICE_DROPDOWN_OPTIONS[0],
        preferredTime: TIME_SLOTS[0],
        message: '',
      });
      onSuccess?.();
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-navy-900 mb-1.5">
            Full Name *
          </label>
          <input
            type="text"
            placeholder="e.g. Aarav Sharma"
            {...register('name')}
            className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
          {errors.name && <p className="text-xs text-rose-600 mt-1">{errors.name.message}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold text-navy-900 mb-1.5">
            Mobile Number *
          </label>
          <input
            type="tel"
            placeholder="+91 98XXXXXXXX"
            {...register('phone')}
            className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
          {errors.phone && <p className="text-xs text-rose-600 mt-1">{errors.phone.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-navy-900 mb-1.5">
            Email Address *
          </label>
          <input
            type="email"
            placeholder="you@example.com"
            {...register('email')}
            className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
          {errors.email && <p className="text-xs text-rose-600 mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold text-navy-900 mb-1.5">
            Preferred Callback Time
          </label>
          <select
            {...register('preferredTime')}
            className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
          >
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-navy-900 mb-1.5">
          Service Required *
        </label>
        <select
          {...register('serviceType')}
          className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
        >
          {SERVICE_DROPDOWN_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        {errors.serviceType && (
          <p className="text-xs text-rose-600 mt-1">{errors.serviceType.message}</p>
        )}
      </div>

      <div>
        <label className="block text-xs font-semibold text-navy-900 mb-1.5">
          Brief Requirement (Optional)
        </label>
        <textarea
          rows={3}
          placeholder="Tell us your requirement (e.g., Urgent Tatkaal renewal, name correction). Do NOT share raw Aadhaar/PAN numbers here."
          {...register('message')}
          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
        />
        {errors.message && (
          <p className="text-xs text-rose-600 mt-1">{errors.message.message}</p>
        )}
      </div>

      <div className="flex items-center gap-2 text-xs text-slate-500 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5">
        <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
        <span>
          Privacy First: We never request raw Aadhaar, PAN, or Passport numbers on public forms.
        </span>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full min-h-[48px] rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold text-sm sm:text-base shadow-lg shadow-orange-600/20 hover:brightness-110 disabled:opacity-60 transition inline-flex items-center justify-center gap-2"
      >
        {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
        {isSubmitting ? 'Submitting Request...' : 'Request Free Specialist Callback'}
      </button>
    </form>
  );
}
