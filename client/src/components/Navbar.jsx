import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ShieldCheck, Menu, X, UserCheck, LogOut, Phone } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { OFFICE_INFO } from '../data/services';

const NAV_LINKS = [
  { label: 'Home', href: '/#home' },
  { label: 'Services', href: '/#services' },
  { label: 'Process', href: '/#process' },
  { label: 'Guides', href: '/#guides' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar({ onBookConsultation }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const handleNavClick = (e, href) => {
    if (href.startsWith('/#')) {
      const id = href.slice(2);
      if (location.pathname === '/') {
        e.preventDefault();
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        setMobileOpen(false);
      }
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-soft border-b border-slate-200 py-2.5'
          : 'bg-navy-950/90 backdrop-blur-md border-b border-white/10 py-3'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center shadow-sm">
            <ShieldCheck className="w-5 h-5 text-navy-950 stroke-[2.4]" />
          </div>
          <div>
            <span
              className={`font-display font-extrabold text-lg tracking-tight block leading-none ${
                scrolled ? 'text-navy-900' : 'text-white'
              }`}
            >
              Passport Expert
            </span>
            <span
              className={`text-[10px] font-semibold tracking-widest uppercase ${
                scrolled ? 'text-slate-500' : 'text-slate-300'
              }`}
            >
              India Documentation Desk
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) =>
            link.to ? (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium transition-colors ${
                  scrolled
                    ? 'text-slate-700 hover:text-orange-600'
                    : 'text-slate-200 hover:text-amber-400'
                }`}
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`text-sm font-medium transition-colors ${
                  scrolled
                    ? 'text-slate-700 hover:text-orange-600'
                    : 'text-slate-200 hover:text-amber-400'
                }`}
              >
                {link.label}
              </a>
            )
          )}
        </nav>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <a
            href={OFFICE_INFO.phoneHref}
            className={`hidden xl:inline-flex items-center gap-1.5 text-xs font-semibold pr-2 ${
              scrolled ? 'text-navy-800' : 'text-slate-200'
            }`}
          >
            <Phone className="w-3.5 h-3.5 text-amber-500" />
            {OFFICE_INFO.phoneDisplay}
          </a>

          {user ? (
            <>
              <Link
                to={user.role === 'admin' ? '/admin' : '/dashboard'}
                className={`inline-flex items-center gap-1.5 min-h-[42px] px-3.5 rounded-lg text-sm font-semibold border transition ${
                  scrolled
                    ? 'border-slate-300 text-navy-900 hover:bg-slate-100'
                    : 'border-white/25 text-white hover:bg-white/10'
                }`}
              >
                <UserCheck className="w-4 h-4 text-emerald-500" />
                {user.role === 'admin' ? 'Admin Panel' : 'My Account'}
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                aria-label="Log out"
                className={`inline-flex items-center justify-center min-h-[42px] min-w-[42px] rounded-lg border transition ${
                  scrolled
                    ? 'border-slate-200 text-slate-600 hover:bg-slate-100'
                    : 'border-white/20 text-slate-300 hover:bg-white/10'
                }`}
              >
                <LogOut className="w-4 h-4" />
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className={`inline-flex items-center min-h-[42px] px-4 rounded-lg text-sm font-semibold border transition ${
                scrolled
                  ? 'border-slate-300 text-navy-900 hover:bg-slate-100'
                  : 'border-white/25 text-white hover:bg-white/10'
              }`}
            >
              Client Login
            </Link>
          )}

          <button
            type="button"
            onClick={() => onBookConsultation?.()}
            className="inline-flex items-center min-h-[42px] px-5 rounded-lg bg-orange-600 hover:bg-orange-500 text-white font-semibold text-sm shadow-sm transition"
          >
            Free Consultation
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          className={`lg:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg border transition ${
            scrolled
              ? 'border-slate-200 text-navy-900 bg-white'
              : 'border-white/20 text-white bg-white/10'
          }`}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden bg-navy-950 border-t border-white/10 text-white"
          >
            <div className="px-4 py-5 space-y-1.5">
              {NAV_LINKS.map((link) =>
                link.to ? (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="flex items-center min-h-[44px] px-3 rounded-lg text-sm font-medium text-slate-200 hover:bg-white/10 hover:text-amber-400 transition"
                  >
                    {link.label}
                  </Link>
                ) : (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="flex items-center min-h-[44px] px-3 rounded-lg text-sm font-medium text-slate-200 hover:bg-white/10 hover:text-amber-400 transition"
                  >
                    {link.label}
                  </a>
                )
              )}

              <div className="pt-3 mt-3 border-t border-white/10 flex flex-col gap-2.5">
                {user ? (
                  <>
                    <Link
                      to={user.role === 'admin' ? '/admin' : '/dashboard'}
                      className="flex items-center justify-center gap-2 min-h-[44px] rounded-lg border border-white/20 text-sm font-semibold"
                    >
                      <UserCheck className="w-4 h-4 text-emerald-400" />
                      {user.role === 'admin' ? 'Admin Panel' : 'My Dashboard'}
                    </Link>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex items-center justify-center gap-2 min-h-[44px] rounded-lg border border-rose-500/30 text-rose-300 text-sm font-semibold"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </>
                ) : (
                  <Link
                    to="/login"
                    className="flex items-center justify-center min-h-[44px] rounded-lg border border-white/20 text-sm font-semibold"
                  >
                    Client Login / Sign Up
                  </Link>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onBookConsultation?.();
                  }}
                  className="flex items-center justify-center min-h-[44px] rounded-lg bg-orange-600 text-white font-semibold text-sm"
                >
                  Book Free Consultation
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
