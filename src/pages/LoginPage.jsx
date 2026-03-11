import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { validateLogin } from '../utils/validation';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [authError, setAuthError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (errors[name]) setErrors(e => ({ ...e, [name]: '' }));
    if (authError) setAuthError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fieldErrors = validateLogin(form);
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      return;
    }
    setLoading(true);
    // Simulate network delay
    await new Promise(r => setTimeout(r, 800));
    const result = login(form.email, form.password);
    setLoading(false);
    if (result.success) {
      navigate('/projects');
    } else {
      setAuthError(result.error);
      setShakeKey(k => k + 1);
    }
  };

  return (
    <div className="min-h-screen bg-site-dark flex flex-col lg:flex-row">
      {/* Left panel - branding */}
      <div className="lg:w-1/2 flex flex-col justify-between p-8 lg:p-16 bg-gradient-to-br from-site-dark via-site-charcoal to-site-steel relative overflow-hidden">
        {/* Background texture */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)',
          backgroundSize: '20px 20px'
        }} />

        {/* Logo */}
        <div className="relative flex items-center gap-3">
          <div className="w-10 h-10 bg-site-orange rounded-lg flex items-center justify-center">
            <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white">
              <path d="M3 21V7l9-4 9 4v14H3zm2-2h4v-4H5v4zm0-6h4v-4H5v4zm6 6h4v-4h-4v4zm0-6h4v-4h-4v4zm6 6h4v-4h-4v4zm0-6h4v-4h-4v4z"/>
            </svg>
          </div>
          <span className="font-display text-3xl text-white tracking-widest">
            FIELD<span className="text-site-orange">OPS</span>
          </span>
        </div>

        {/* Hero text */}
        <div className="relative py-12 lg:py-0">
          <p className="text-site-muted text-sm font-medium uppercase tracking-[0.2em] mb-4">Construction Field Management</p>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl text-white leading-none mb-6">
            TRACK<br/>
            EVERY<br/>
            <span className="text-site-orange">DAY.</span>
          </h1>
          <p className="text-gray-400 text-base max-w-sm leading-relaxed">
            Real-time progress reporting, site management, and team coordination — built for engineers on the ground.
          </p>
        </div>

        {/* Stats */}
        <div className="relative hidden lg:grid grid-cols-3 gap-6">
          {[['48', 'Active Sites'], ['320+', 'Reports Filed'], ['12', 'Teams']].map(([n, l]) => (
            <div key={l}>
              <p className="font-display text-3xl text-site-orange">{n}</p>
              <p className="text-gray-500 text-xs mt-1">{l}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel - form */}
      <div className="lg:w-1/2 flex items-center justify-center p-6 sm:p-12 bg-site-cream dark:bg-site-charcoal">
        <div className="w-full max-w-md animate-slide-up">
          <div className="mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-site-dark dark:text-white mb-2">Sign in to your account</h2>
            <p className="text-site-muted text-sm">Enter your credentials to access the dashboard</p>
          </div>

          {/* Demo credentials hint */}
          <div className="mb-6 p-3 rounded-lg bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 flex gap-3">
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-amber-600 flex-shrink-0 mt-0.5">
              <path d="M13 9h-2V7h2v2zm0 8h-2v-6h2v6zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/>
            </svg>
            <div>
              <p className="text-amber-800 dark:text-amber-400 text-xs font-semibold">Demo credentials</p>
              <p className="text-amber-700 dark:text-amber-500 text-xs mt-0.5">
                Email: <code className="bg-amber-100 dark:bg-amber-900/40 px-1 rounded">test@test.com</code> &nbsp;
                Password: <code className="bg-amber-100 dark:bg-amber-900/40 px-1 rounded">123456</code>
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            {/* Auth error */}
            {authError && (
              <div key={shakeKey} className="mb-5 p-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 animate-shake">
                <p className="text-red-700 dark:text-red-400 text-sm flex items-center gap-2">
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current flex-shrink-0">
                    <path d="M11 15h2v2h-2zm0-8h2v6h-2zm.99-5C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2z"/>
                  </svg>
                  {authError}
                </p>
              </div>
            )}

            {/* Email */}
            <div className="mb-5">
              <label className="block text-sm font-semibold text-site-dark dark:text-gray-300 mb-1.5">
                Email address
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                autoComplete="email"
                className={`w-full px-4 py-3 rounded-xl border text-sm bg-white dark:bg-site-steel dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-all ${
                  errors.email
                    ? 'border-red-400 focus:ring-red-200 dark:focus:ring-red-900'
                    : 'border-gray-200 dark:border-site-gray focus:ring-site-orange/30 focus:border-site-orange'
                }`}
              />
              {errors.email && <p className="mt-1.5 text-xs text-red-600 dark:text-red-400 flex items-center gap-1">
                <svg viewBox="0 0 24 24" className="w-3 h-3 fill-current"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>
                {errors.email}
              </p>}
            </div>

            {/* Password */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-site-dark dark:text-gray-300 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPw ? 'text' : 'password'}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  className={`w-full px-4 py-3 pr-11 rounded-xl border text-sm bg-white dark:bg-site-steel dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-all ${
                    errors.password
                      ? 'border-red-400 focus:ring-red-200 dark:focus:ring-red-900'
                      : 'border-gray-200 dark:border-site-gray focus:ring-site-orange/30 focus:border-site-orange'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPw(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                >
                  {showPw ? (
                    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current"><path d="M11.83 9 15 12.16V12a3 3 0 0 0-3-3zm-4.3.8-1.53-1.53A9.7 9.7 0 0 0 2.25 12c1.57 4.08 5.57 7 10.25 7 1.29 0 2.52-.25 3.65-.69l-1.31-1.31C14.18 17.3 13.12 17.5 12 17.5c-3.55 0-6.67-2.11-8.11-5.5A8.85 8.85 0 0 1 7.53 9.8zm10.87 3.36L17 11.64A9.82 9.82 0 0 0 19.75 12c-1.44 3.39-4.56 5.5-8.25 5.5a7.9 7.9 0 0 1-1.16-.08l-1.46-1.46C9.53 16.47 10.74 16.75 12 16.75c3.69 0 6.81-2.11 8.25-5.5a9.26 9.26 0 0 0-1.85-2.45zM2 4.27 4.28 6.55l.46.46C3.08 8.3 2.09 9.98 1.5 12c1.51 4.28 5.57 7 10.5 7 1.47 0 2.87-.29 4.14-.81L18.18 20 20 18.18 3.82 2 2 4.27zm3.64 3.64 1.94 1.94A3 3 0 0 0 9 12a3 3 0 0 0 3 3 3 3 0 0 0 .18-1.58l1.94 1.94A5 5 0 0 1 12 16a5 5 0 0 1-5-5c0-.65.13-1.27.36-1.84L5.64 7.91z"/></svg>
                  ) : (
                    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg>
                  )}
                </button>
              </div>
              {errors.password && <p className="mt-1.5 text-xs text-red-600 dark:text-red-400 flex items-center gap-1">
                <svg viewBox="0 0 24 24" className="w-3 h-3 fill-current"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>
                {errors.password}
              </p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-site-orange text-white font-semibold text-sm tracking-wide hover:bg-orange-600 active:scale-95 transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                  </svg>
                  Signing in…
                </>
              ) : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
