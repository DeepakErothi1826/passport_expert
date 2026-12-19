import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ShieldCheck, Eye, EyeOff, Loader2, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { getErrorMessage } from '../services/api';

const loginSchema = z.object({
  email: z.string().trim().email('Valid email is required'),
  password: z.string().min(1, 'Password is required'),
});

const registerSchema = z.object({
  name: z.string().trim().min(2, 'Enter your full name'),
  phone: z
    .string()
    .trim()
    .regex(/^[+]?[0-9\s-]{8,16}$/, 'Enter a valid 10-digit phone number'),
  email: z.string().trim().email('Valid email is required'),
  password: z
    .string()
    .min(8, 'Minimum 8 characters')
    .regex(/[A-Z]/, 'Include at least 1 uppercase letter')
    .regex(/[0-9]/, 'Include at least 1 number'),
});

export function LoginPage() {
  const [mode, setMode] = useState('login');
  const [showPwd, setShowPwd] = useState(false);
  const { user, login, register: signup } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate(user.role === 'admin' ? '/admin' : '/dashboard', { replace: true });
    }
  }, [user, navigate]);

  const loginForm = useForm({ resolver: zodResolver(loginSchema) });
  const signupForm = useForm({ resolver: zodResolver(registerSchema) });

  const handleLogin = async (values) => {
    try {
      const loggedUser = await login(values);
      showToast(`Welcome back, ${loggedUser.name}`, 'success');
      navigate(loggedUser.role === 'admin' ? '/admin' : '/dashboard', { replace: true });
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    }
  };

  const handleRegister = async (values) => {
    try {
      const created = await signup(values);
      showToast('Account created successfully!', 'success');
      navigate(created.role === 'admin' ? '/admin' : '/dashboard', { replace: true });
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 flex flex-col justify-center py-12 px-4 sm:px-6">
      <div className="max-w-md w-full mx-auto">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-amber-400 mb-6 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Passport Expert
        </Link>

        <div className="bg-white rounded-3xl shadow-elevated overflow-hidden border border-slate-200">
          <div className="bg-navy-900 text-white px-6 py-6 flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6 text-navy-950" />
            </div>
            <div>
              <h1 className="font-display font-bold text-xl leading-tight">
                {mode === 'login' ? 'Client & Admin Portal' : 'Create Client Account'}
              </h1>
              <p className="text-xs text-slate-300 mt-0.5">
                Track applications, checklists &amp; specialist updates
              </p>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-100 mb-6">
              <button
                type="button"
                onClick={() => setMode('login')}
                className={`min-h-[42px] rounded-lg text-sm font-semibold transition ${
                  mode === 'login'
                    ? 'bg-white text-navy-900 shadow-sm'
                    : 'text-slate-600 hover:text-navy-900'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setMode('register')}
                className={`min-h-[42px] rounded-lg text-sm font-semibold transition ${
                  mode === 'register'
                    ? 'bg-white text-navy-900 shadow-sm'
                    : 'text-slate-600 hover:text-navy-900'
                }`}
              >
                Sign Up
              </button>
            </div>

            {mode === 'login' ? (
              <form onSubmit={loginForm.handleSubmit(handleLogin)} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-navy-900 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    {...loginForm.register('email')}
                    className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                  {loginForm.formState.errors.email && (
                    <p className="text-xs text-rose-600 mt-1">
                      {loginForm.formState.errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-navy-900 mb-1.5">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPwd ? 'text' : 'password'}
                      autoComplete="current-password"
                      placeholder="••••••••"
                      {...loginForm.register('password')}
                      className="w-full min-h-[44px] pl-3.5 pr-11 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPwd((v) => !v)}
                      aria-label={showPwd ? 'Hide password' : 'Show password'}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-slate-400 hover:text-slate-700"
                    >
                      {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {loginForm.formState.errors.password && (
                    <p className="text-xs text-rose-600 mt-1">
                      {loginForm.formState.errors.password.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={loginForm.formState.isSubmitting}
                  className="w-full min-h-[48px] rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold text-sm shadow-md hover:brightness-110 disabled:opacity-60 transition inline-flex items-center justify-center gap-2"
                >
                  {loginForm.formState.isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                  Sign In to Portal
                </button>
              </form>
            ) : (
              <form onSubmit={signupForm.handleSubmit(handleRegister)} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-navy-900 mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="Aarav Sharma"
                    {...signupForm.register('name')}
                    className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                  {signupForm.formState.errors.name && (
                    <p className="text-xs text-rose-600 mt-1">
                      {signupForm.formState.errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-navy-900 mb-1.5">
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    placeholder="+91 98XXXXXXXX"
                    {...signupForm.register('phone')}
                    className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                  {signupForm.formState.errors.phone && (
                    <p className="text-xs text-rose-600 mt-1">
                      {signupForm.formState.errors.phone.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-navy-900 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    {...signupForm.register('email')}
                    className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                  {signupForm.formState.errors.email && (
                    <p className="text-xs text-rose-600 mt-1">
                      {signupForm.formState.errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-navy-900 mb-1.5">
                    Password (min 8 chars, 1 uppercase, 1 number)
                  </label>
                  <div className="relative">
                    <input
                      type={showPwd ? 'text' : 'password'}
                      placeholder="Create a strong password"
                      {...signupForm.register('password')}
                      className="w-full min-h-[44px] pl-3.5 pr-11 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPwd((v) => !v)}
                      aria-label={showPwd ? 'Hide password' : 'Show password'}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-slate-400 hover:text-slate-700"
                    >
                      {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {signupForm.formState.errors.password && (
                    <p className="text-xs text-rose-600 mt-1">
                      {signupForm.formState.errors.password.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={signupForm.formState.isSubmitting}
                  className="w-full min-h-[48px] rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold text-sm shadow-md hover:brightness-110 disabled:opacity-60 transition inline-flex items-center justify-center gap-2"
                >
                  {signupForm.formState.isSubmitting && (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  )}
                  Create Account
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
