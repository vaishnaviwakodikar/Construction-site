import { useState, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import Navbar from '../components/Navbar';
import { PROJECTS, WEATHER_OPTIONS } from '../constants/projects';
import { validateDPR } from '../utils/validation';
import './DPRFormPage.css';

const WEATHER_ICONS = {
  Sunny: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="4"/>
      <line x1="12" y1="2"  x2="12" y2="5"/>
      <line x1="12" y1="19" x2="12" y2="22"/>
      <line x1="4.22" y1="4.22"  x2="6.34" y2="6.34"/>
      <line x1="17.66" y1="17.66" x2="19.78" y2="19.78"/>
      <line x1="2"  y1="12" x2="5"  y2="12"/>
      <line x1="19" y1="12" x2="22" y2="12"/>
      <line x1="4.22" y1="19.78" x2="6.34" y2="17.66"/>
      <line x1="17.66" y1="6.34" x2="19.78" y2="4.22"/>
    </svg>
  ),
  'Partly Cloudy': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 18a5 5 0 0 1 0-10 5 5 0 0 1 9.9 1.4A3.5 3.5 0 0 1 18 17H9z"/>
      <line x1="18.5" y1="7"  x2="19.5" y2="6"/>
      <line x1="21"   y1="9"  x2="22"   y2="9"/>
      <line x1="18.5" y1="11" x2="19.5" y2="12"/>
    </svg>
  ),
  Cloudy: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 0 1 0 9z"/>
    </svg>
  ),
  Rainy: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 13v8M8 13v8M12 15v8"/>
      <path d="M20 16.58A5 5 0 0 0 18 7h-1.26A8 8 0 1 0 4 15.25"/>
    </svg>
  ),
  Stormy: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 16.9A5 5 0 0 0 18 7h-1.26a8 8 0 1 0-11.62 9"/>
      <polyline points="13 11 9 17 15 17 11 23"/>
    </svg>
  ),
  Foggy: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 5h3M12 5h7M4 9h14M3 13h12M5 17h10M3 21h8"/>
      <path d="M19 9a4 4 0 0 0-4-4"/>
    </svg>
  ),
};

export default function DPRFormPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const preselectedId = location.state?.projectId || '';

  const today = new Date().toISOString().split('T')[0];

  const [form, setForm] = useState({
    projectId: preselectedId,
    date: today,
    weather: '',
    workDescription: '',
    workerCount: '',
  });
  const [errors, setErrors] = useState({});
  const [photos, setPhotos] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const fileInputRef = useRef();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (errors[name]) setErrors(e => ({ ...e, [name]: '' }));
  };

  const handlePhotoSelect = (e) => {
    const files = Array.from(e.target.files);
    const remaining = 3 - photos.length;
    if (remaining <= 0) {
      toast.error('Maximum 3 photos allowed');
      return;
    }
    const newFiles = files.slice(0, remaining);
    const newPhotos = newFiles.map(file => ({
      id: Math.random().toString(36).slice(2),
      file,
      url: URL.createObjectURL(file),
      name: file.name,
      size: (file.size / 1024).toFixed(1),
    }));
    setPhotos(prev => [...prev, ...newPhotos]);
    e.target.value = '';
  };

  const removePhoto = (id) => {
    setPhotos(prev => {
      const photo = prev.find(p => p.id === id);
      if (photo) URL.revokeObjectURL(photo.url);
      return prev.filter(p => p.id !== id);
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fieldErrors = validateDPR(form);
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      const firstErrorField = Object.keys(fieldErrors)[0];
      document.querySelector(`[name="${firstErrorField}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    setSubmitting(true);
    await new Promise(r => setTimeout(r, 1200));
    setSubmitting(false);

    const project = PROJECTS.find(p => p.id === form.projectId);
    toast.success(`DPR submitted for ${project?.name}!`, {
      duration: 4000,
      style: {
        background: '#0D0D0D',
        color: '#F5F1EB',
        border: '1px solid #2A2A2A',
        borderRadius: '12px',
        padding: '14px 18px',
        fontSize: '14px',
      },
      iconTheme: { primary: '#F4640A', secondary: '#fff' },
    });

    photos.forEach(p => URL.revokeObjectURL(p.url));
    setPhotos([]);
    setForm({ projectId: '', date: today, weather: '', workDescription: '', workerCount: '' });
    setErrors({});

    setTimeout(() => navigate('/projects'), 1500);
  };

  const selectedProject = PROJECTS.find(p => p.id === form.projectId);
  const charCount = form.workDescription.length;

  return (
    <div className="dpr-page">
      <Navbar />

      <main className="dpr-main">
        {/* Header */}
        <div className="dpr-header">
          <button onClick={() => navigate('/projects')} className="dpr-back-btn">
            <svg viewBox="0 0 24 24">
              <path d="M15.41 16.59 10.83 12l4.58-4.59L14 6l-6 6 6 6 1.41-1.41z"/>
            </svg>
            Back to Projects
          </button>

          <p className="dpr-eyebrow">Daily Progress Report</p>
          <h1 className="dpr-title">FILE A DPR</h1>
          {selectedProject && (
            <p className="dpr-subtitle">
              Filing for: <span className="dpr-subtitle-project">{selectedProject.name}</span>
            </p>
          )}
        </div>

        <form onSubmit={handleSubmit} noValidate className="dpr-form">

          {/* Section 1: Project Details */}
          <div className="dpr-card" style={{ animationDelay: '60ms' }}>
            <h2 className="dpr-section-heading">
              <span className="dpr-step-badge">1</span>
              Project Details
            </h2>

            <div className="dpr-grid-2">
              {/* Project selector */}
              <div>
                <label className="dpr-label">
                  Project <span className="dpr-required">*</span>
                </label>
                <div className="dpr-select-wrap">
                  <select
                    name="projectId"
                    value={form.projectId}
                    onChange={handleChange}
                    className={`dpr-select${errors.projectId ? ' dpr-select--error' : ''}`}
                  >
                    <option value="">Select project…</option>
                    {PROJECTS.map(p => (
                      <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                  </select>
                  <svg viewBox="0 0 24 24" className="dpr-select-icon">
                    <path d="M7 10l5 5 5-5z"/>
                  </svg>
                </div>
                {errors.projectId && <FieldError msg={errors.projectId} />}
              </div>

              {/* Date */}
              <div>
                <label className="dpr-label">
                  Report Date <span className="dpr-required">*</span>
                </label>
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  max={today}
                  onChange={handleChange}
                  className={`dpr-input${errors.date ? ' dpr-input--error' : ''}`}
                />
                {errors.date && <FieldError msg={errors.date} />}
              </div>
            </div>

            {/* Project info pill */}
            {selectedProject && (
              <div className="dpr-project-pill">
                <div className="dpr-project-icon">
                  <svg viewBox="0 0 24 24">
                    <path d="M3 21V7l9-4 9 4v14H3zm2-2h4v-4H5v4zm0-6h4v-4H5v4zm6 6h4v-4h-4v4zm0-6h4v-4h-4v4zm6 6h4v-4h-4v4zm0-6h4v-4h-4v4z"/>
                  </svg>
                </div>
                <div style={{ minWidth: 0 }}>
                  <p className="dpr-project-name">{selectedProject.name}</p>
                  <p className="dpr-project-meta">{selectedProject.location} · {selectedProject.contractor}</p>
                </div>
              </div>
            )}
          </div>

          {/* Section 2: Site Conditions */}
          <div className="dpr-card" style={{ animationDelay: '120ms' }}>
            <h2 className="dpr-section-heading">
              <span className="dpr-step-badge">2</span>
              Site Conditions
            </h2>

            <div className="dpr-grid-2">
              {/* Weather */}
              <div>
                <label className="dpr-label">
                  Weather <span className="dpr-required">*</span>
                </label>
                <div className="dpr-weather-grid">
                  {WEATHER_OPTIONS.map(w => (
                    <button
                      type="button"
                      key={w}
                      onClick={() => {
                        setForm(f => ({ ...f, weather: w }));
                        if (errors.weather) setErrors(e => ({ ...e, weather: '' }));
                      }}
                      className={`dpr-weather-btn${form.weather === w ? ' dpr-weather-btn--active' : ''}`}
                    >
                      <div className="dpr-weather-svg">{WEATHER_ICONS[w]}</div>
                      <div className={`dpr-weather-label${form.weather === w ? ' dpr-weather-label--active' : ''}`}>
                        {w}
                      </div>
                    </button>
                  ))}
                </div>
                {errors.weather && <FieldError msg={errors.weather} />}
              </div>

              {/* Worker Count */}
              <div>
                <label className="dpr-label">
                  Workers on Site <span className="dpr-required">*</span>
                </label>
                <div className="dpr-counter-wrap">
                  <button
                    type="button"
                    onClick={() => setForm(f => ({ ...f, workerCount: Math.max(1, (Number(f.workerCount) || 1) - 1).toString() }))}
                    className="dpr-counter-btn"
                  >−</button>
                  <input
                    type="number"
                    name="workerCount"
                    value={form.workerCount}
                    onChange={handleChange}
                    placeholder="0"
                    min="1"
                    max="9999"
                    className={`dpr-input dpr-counter-input${errors.workerCount ? ' dpr-input--error' : ''}`}
                  />
                  <button
                    type="button"
                    onClick={() => setForm(f => ({ ...f, workerCount: ((Number(f.workerCount) || 0) + 1).toString() }))}
                    className="dpr-counter-btn"
                  >+</button>
                </div>
                {errors.workerCount && <FieldError msg={errors.workerCount} />}
                <p className="dpr-helper-text">Total workers present today</p>
              </div>
            </div>
          </div>

          {/* Section 3: Work Description */}
          <div className="dpr-card" style={{ animationDelay: '180ms' }}>
            <h2 className="dpr-section-heading">
              <span className="dpr-step-badge">3</span>
              Work Description
            </h2>

            <div>
              <label className="dpr-label">
                Description of work done today <span className="dpr-required">*</span>
              </label>
              <textarea
                name="workDescription"
                value={form.workDescription}
                onChange={handleChange}
                rows={5}
                placeholder="Describe all work activities completed today — foundations poured, beams erected, electrical conduit laid, etc. Include quantities and locations where relevant."
                maxLength={1000}
                className={`dpr-textarea${errors.workDescription ? ' dpr-textarea--error' : ''}`}
              />
              <div className="dpr-textarea-footer">
                {errors.workDescription
                  ? <FieldError msg={errors.workDescription} />
                  : <p className="dpr-helper-text">Minimum 20 characters required</p>
                }
                <p className={`dpr-char-count${charCount > 900 ? ' dpr-char-count--warn' : ''}`}>
                  {charCount}/1000
                </p>
              </div>
            </div>
          </div>

          {/* Section 4: Photos */}
          <div className="dpr-card" style={{ animationDelay: '240ms' }}>
            <h2 className="dpr-section-heading">
              <span className="dpr-step-badge">4</span>
              Site Photos
              <span className="dpr-section-note">(optional, max 3)</span>
            </h2>
            <p className="dpr-section-subtext">Attach photos of today's progress</p>

            {photos.length < 3 && (
              <div className="dpr-upload-zone" onClick={() => fileInputRef.current?.click()}>
                <div className="dpr-upload-icon-wrap">
                  <svg viewBox="0 0 24 24">
                    <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/>
                  </svg>
                </div>
                <p className="dpr-upload-label">Click to upload photos</p>
                <p className="dpr-upload-hint">{photos.length}/3 uploaded · JPG, PNG, HEIC</p>
              </div>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handlePhotoSelect}
              style={{ display: 'none' }}
            />

            {photos.length > 0 && (
              <div className="dpr-thumb-grid">
                {photos.map(photo => (
                  <div key={photo.id} className="dpr-thumb">
                    <img src={photo.url} alt={photo.name} />
                    <div className="dpr-thumb-overlay">
                      <button type="button" onClick={() => removePhoto(photo.id)} className="dpr-thumb-delete">
                        <svg viewBox="0 0 24 24">
                          <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                        </svg>
                      </button>
                      <p className="dpr-thumb-size">{photo.size} KB</p>
                    </div>
                    <div className="dpr-thumb-name">
                      <p>{photo.name}</p>
                    </div>
                  </div>
                ))}
                {photos.length < 3 && (
                  <button type="button" onClick={() => fileInputRef.current?.click()} className="dpr-thumb-add">
                    <svg viewBox="0 0 24 24">
                      <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"/>
                    </svg>
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Submit */}
          <div className="dpr-actions" style={{ animationDelay: '300ms' }}>
            <button type="button" onClick={() => navigate('/projects')} className="dpr-btn-cancel">
              Cancel
            </button>
            <button type="submit" disabled={submitting} className="dpr-btn-submit">
              {submitting ? (
                <>
                  <svg className="dpr-spinner" viewBox="0 0 24 24" fill="none">
                    <circle style={{ opacity: 0.25 }} cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path style={{ opacity: 0.75 }} fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                  </svg>
                  Submitting…
                </>
              ) : (
                <>
                  <svg viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
                  Submit DPR
                </>
              )}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

function FieldError({ msg }) {
  return (
    <p className="dpr-field-error">
      <svg viewBox="0 0 24 24">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
      </svg>
      {msg}
    </p>
  );
}