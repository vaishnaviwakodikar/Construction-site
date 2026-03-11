import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { PROJECTS, STATUS_CONFIG } from '../constants/projects';
import { formatDate } from '../utils/validation';
import './ProjectListPage.css';

const STATUS_FILTERS = ['all', 'active', 'on-hold', 'completed'];

export default function ProjectListPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = PROJECTS.filter(p => {
    const matchesSearch =
      !search ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.location.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleProjectClick = (project) => {
    navigate('/dpr', { state: { projectId: project.id } });
  };

  return (
    <div className="pl-page">
      <Navbar />

      <main className="pl-main">

        {/* Header */}
        <div className="pl-header">
          <p className="pl-eyebrow">Field Management</p>
          <h1 className="pl-title">ALL PROJECTS</h1>
          <p className="pl-subtitle">{PROJECTS.length} projects across Maharashtra</p>
        </div>

        {/* Filters */}
        <div className="pl-filters">
          {/* Search */}
          <div className="pl-search-wrap">
            <svg viewBox="0 0 24 24" className="pl-search-icon">
              <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
            </svg>
            <input
              type="text"
              placeholder="Search by name or location…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-search-input"
            />
          </div>

          {/* Status filter buttons */}
          <div className="pl-status-filters">
            {STATUS_FILTERS.map(s => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`pl-filter-btn${statusFilter === s ? ' pl-filter-btn--active' : ''}`}
              >
                {s === 'all' ? 'All Projects' : STATUS_CONFIG[s]?.label}
              </button>
            ))}
          </div>
        </div>

        {/* Stats row */}
        <div className="pl-stats">
          {['active', 'on-hold', 'completed'].map(s => {
            const count = PROJECTS.filter(p => p.status === s).length;
            const cfg = STATUS_CONFIG[s];
            return (
              <div
                key={s}
                className={`pl-stat-card ${cfg.bg}`}
                onClick={() => setStatusFilter(statusFilter === s ? 'all' : s)}
              >
                <p className={`pl-stat-number ${cfg.text}`}>{count}</p>
                <p className={`pl-stat-label ${cfg.text}`}>{cfg.label}</p>
              </div>
            );
          })}
        </div>

        {/* Project cards / empty state */}
        {filtered.length === 0 ? (
          <div className="pl-empty">
            <div className="pl-empty-icon">
              <svg viewBox="0 0 24 24">
                <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
              </svg>
            </div>
            <p className="pl-empty-title">No projects found</p>
            <p className="pl-empty-subtitle">Try adjusting your search or filter</p>
            <button
              onClick={() => { setSearch(''); setStatusFilter('all'); }}
              className="pl-empty-clear"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="pl-grid">
            {filtered.map((project, idx) => {
              const cfg = STATUS_CONFIG[project.status];
              return (
                <div
                  key={project.id}
                  onClick={() => handleProjectClick(project)}
                  className="pl-card"
                  style={{ animationDelay: `${idx * 60}ms` }}
                >
                  {/* Progress stripe */}
                  <div className="pl-card-progress-bar">
                    <div className="pl-card-progress-fill" style={{ width: `${project.progress}%` }} />
                  </div>

                  <div className="pl-card-body">
                    {/* Header */}
                    <div className="pl-card-header">
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p className="pl-card-id">{project.id}</p>
                        <h3 className="pl-card-name">{project.name}</h3>
                      </div>
                      <span className={`pl-status-badge ${cfg.bg} ${cfg.text}`}>
                        <span className={`pl-status-dot ${cfg.dot}`} />
                        {cfg.label}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="pl-card-desc">{project.description}</p>

                    {/* Meta */}
                    <div className="pl-card-meta">
                      <div className="pl-meta-row">
                        <svg viewBox="0 0 24 24">
                          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                        </svg>
                        <span>{project.location}</span>
                      </div>
                      <div className="pl-meta-row">
                        <svg viewBox="0 0 24 24">
                          <path d="M9 11H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2zm2-7h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11z"/>
                        </svg>
                        <span>Started {formatDate(project.startDate)}</span>
                      </div>
                      <div className="pl-meta-row">
                        <svg viewBox="0 0 24 24">
                          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/>
                        </svg>
                        <span>{project.contractor}</span>
                      </div>
                    </div>

                    {/* Progress bar */}
                    <div>
                      <div className="pl-progress-header">
                        <span className="pl-progress-label">Overall Progress</span>
                        <span className="pl-progress-pct">{project.progress}%</span>
                      </div>
                      <div className="pl-progress-track">
                        <div className="pl-progress-fill" style={{ width: `${project.progress}%` }} />
                      </div>
                    </div>

                    {/* CTA */}
                    <div className="pl-card-cta">
                      <span className="pl-card-cta-text">Tap to file DPR</span>
                      <div className="pl-card-arrow">
                        <svg viewBox="0 0 24 24">
                          <path d="M8.59 16.59 13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/>
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* FAB */}
        <button onClick={() => navigate('/dpr')} className="pl-fab">
          <svg viewBox="0 0 24 24">
            <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"/>
          </svg>
          <span className="pl-fab-label">New DPR</span>
        </button>

      </main>
    </div>
  );
}