import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { validateLogin } from '../utils/validation';
import './LoginPage.css';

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
    <div className="login-page">

      {/* ── Left panel: branding ── */}
      <div className="login-left">
        <div className="login-left-texture" />

        {/* Logo */}
        <div className="login-logo">
          <div className="login-logo-icon">
            <svg viewBox="0 0 24 24">
              <path d="M3 21V7l9-4 9 4v14H3zm2-2h4v-4H5v4zm0-6h4v-4H5v4zm6 6h4v-4h-4v4zm0-6h4v-4h-4v4zm6 6h4v-4h-4v4zm0-6h4v-4h-4v4z"/>
            </svg>
          </div>
          <span className="login-logo-text">
            FIELD<span>SPAN</span>
          </span>
        </div>

        {/* Hero */}
        <div className="login-hero">
          <p className="login-hero-eyebrow">Construction Field Management</p>
          <h1 className="login-hero-title">
            TRACK<br/>
            EVERY<br/>
            <span>DAY.</span>
          </h1>
          <p className="login-hero-desc">
            Real-time progress reporting, site management, and team coordination — built for engineers on the ground.
          </p>
        </div>

        {/* Stats */}
        <div className="login-stats">
          {[['48', 'Active Sites'], ['320+', 'Reports Filed'], ['12', 'Teams']].map(([n, l]) => (
            <div key={l}>
              <p className="login-stat-number">{n}</p>
              <p className="login-stat-label">{l}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Right panel: form ── */}
      <div className="login-right">
        <div className="login-form-wrap">

          <div className="login-heading">
            <h2>Sign in to your account</h2>
            <p>Enter your credentials to access the dashboard</p>
          </div>

          {/* Demo credentials */}
          <div className="login-demo-banner">
            <svg className="login-demo-icon" viewBox="0 0 24 24">
              <path d="M13 9h-2V7h2v2zm0 8h-2v-6h2v6zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/>
            </svg>
            <div>
              <p className="login-demo-title">Demo credentials</p>
              <p className="login-demo-creds">
                Email: <code>test@test.com</code> &nbsp;
                Password: <code>123456</code>
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate>

            {/* Auth error */}
            {authError && (
              <div key={shakeKey} className="login-auth-error">
                <p>
                  <svg viewBox="0 0 24 24">
                    <path d="M11 15h2v2h-2zm0-8h2v6h-2zm.99-5C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2z"/>
                  </svg>
                  {authError}
                </p>
              </div>
            )}

            {/* Email */}
            <div className="login-field">
              <label className="login-label">Email address</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                autoComplete="email"
                className={`login-input${errors.email ? ' login-input--error' : ''}`}
              />
              {errors.email && (
                <p className="login-field-error">
                  <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>
                  {errors.email}
                </p>
              )}
            </div>

            {/* Password */}
            <div className="login-field login-field--last">
              <label className="login-label">Password</label>
              <div className="login-pw-wrap">
                <input
                  type={showPw ? 'text' : 'password'}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  className={`login-input login-input--pw${errors.password ? ' login-input--error' : ''}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPw(v => !v)}
                  className="login-pw-toggle"
                >
                  {showPw ? (
                    <svg viewBox="0 0 24 24">
                      <path d="M11.83 9 15 12.16V12a3 3 0 0 0-3-3zm-4.3.8-1.53-1.53A9.7 9.7 0 0 0 2.25 12c1.57 4.08 5.57 7 10.25 7 1.29 0 2.52-.25 3.65-.69l-1.31-1.31C14.18 17.3 13.12 17.5 12 17.5c-3.55 0-6.67-2.11-8.11-5.5A8.85 8.85 0 0 1 7.53 9.8zm10.87 3.36L17 11.64A9.82 9.82 0 0 0 19.75 12c-1.44 3.39-4.56 5.5-8.25 5.5a7.9 7.9 0 0 1-1.16-.08l-1.46-1.46C9.53 16.47 10.74 16.75 12 16.75c3.69 0 6.81-2.11 8.25-5.5a9.26 9.26 0 0 0-1.85-2.45zM2 4.27 4.28 6.55l.46.46C3.08 8.3 2.09 9.98 1.5 12c1.51 4.28 5.57 7 10.5 7 1.47 0 2.87-.29 4.14-.81L18.18 20 20 18.18 3.82 2 2 4.27zm3.64 3.64 1.94 1.94A3 3 0 0 0 9 12a3 3 0 0 0 3 3 3 3 0 0 0 .18-1.58l1.94 1.94A5 5 0 0 1 12 16a5 5 0 0 1-5-5c0-.65.13-1.27.36-1.84L5.64 7.91z"/>
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24">
                      <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
                    </svg>
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="login-field-error">
                  <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>
                  {errors.password}
                </p>
              )}
            </div>

            {/* Submit */}
            <button type="submit" disabled={loading} className="login-btn-submit">
              {loading ? (
                <>
                  <svg className="login-spinner" viewBox="0 0 24 24" fill="none">
                    <circle style={{ opacity: 0.25 }} cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path style={{ opacity: 0.75 }} fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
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