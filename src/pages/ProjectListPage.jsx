import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { PROJECTS, STATUS_CONFIG } from '../constants/projects';
import { formatDate } from '../utils/validation';

const STATUS_FILTERS = ['all', 'active', 'on-hold', 'completed'];

export default function ProjectListPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = PROJECTS.filter(p => {
    const matchesSearch = !search ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.location.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleProjectClick = (project) => {
    navigate('/dpr', { state: { projectId: project.id } });
  };

  return (
    <div className="min-h-screen bg-site-cream dark:bg-site-dark">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8 animate-slide-up">
          <p className="text-site-muted text-xs font-medium uppercase tracking-[0.15em] mb-1">Field Management</p>
          <h1 className="font-display text-4xl sm:text-5xl text-site-dark dark:text-white tracking-wide">
            ALL PROJECTS
          </h1>
          <p className="text-site-muted text-sm mt-2">{PROJECTS.length} projects across Maharashtra</p>
        </div>

        {/* Filters */}
        <div className="mb-6 flex flex-col sm:flex-row gap-3 animate-fade-in">
          {/* Search */}
          <div className="relative flex-1">
            <svg viewBox="0 0 24 24" className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 fill-gray-400">
              <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
            </svg>
            <input
              type="text"
              placeholder="Search by name or location…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-site-gray bg-white dark:bg-site-steel dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-site-orange/30 focus:border-site-orange transition-all placeholder-gray-400"
            />
          </div>

          {/* Status filter buttons */}
          <div className="flex gap-2 overflow-x-auto pb-1 sm:pb-0">
            {STATUS_FILTERS.map(s => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  statusFilter === s
                    ? 'bg-site-orange text-white shadow-sm'
                    : 'bg-white dark:bg-site-steel text-site-muted dark:text-gray-400 border border-gray-200 dark:border-site-gray hover:border-site-orange dark:hover:border-site-orange'
                }`}
              >
                {s === 'all' ? 'All Projects' : STATUS_CONFIG[s]?.label}
              </button>
            ))}
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          {['active', 'on-hold', 'completed'].map(s => {
            const count = PROJECTS.filter(p => p.status === s).length;
            const cfg = STATUS_CONFIG[s];
            return (
              <div
                key={s}
                className={`p-4 rounded-xl ${cfg.bg} cursor-pointer transition-transform hover:scale-[1.02] active:scale-[0.98]`}
                onClick={() => setStatusFilter(statusFilter === s ? 'all' : s)}
              >
                <p className={`text-2xl font-bold ${cfg.text}`}>{count}</p>
                <p className={`text-xs font-medium ${cfg.text} opacity-80 mt-0.5`}>{cfg.label}</p>
              </div>
            );
          })}
        </div>

        {/* Project cards */}
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 rounded-2xl bg-gray-100 dark:bg-site-steel flex items-center justify-center mx-auto mb-4">
              <svg viewBox="0 0 24 24" className="w-8 h-8 fill-gray-400">
                <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
              </svg>
            </div>
            <p className="text-site-muted font-medium">No projects found</p>
            <p className="text-gray-400 text-sm mt-1">Try adjusting your search or filter</p>
            <button onClick={() => { setSearch(''); setStatusFilter('all'); }} className="mt-4 text-site-orange text-sm hover:underline">
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
            {filtered.map((project, idx) => {
              const cfg = STATUS_CONFIG[project.status];
              return (
                <div
                  key={project.id}
                  onClick={() => handleProjectClick(project)}
                  className="group bg-white dark:bg-site-charcoal rounded-2xl border border-gray-100 dark:border-site-steel hover:border-site-orange dark:hover:border-site-orange hover:shadow-xl transition-all duration-200 cursor-pointer overflow-hidden animate-slide-up"
                  style={{ animationDelay: `${idx * 60}ms` }}
                >
                  {/* Progress bar top */}
                  <div className="h-1 bg-gray-100 dark:bg-site-steel">
                    <div
                      className="h-full bg-gradient-to-r from-site-orange to-amber-400 transition-all duration-700"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>

                  <div className="p-5 sm:p-6">
                    {/* Header */}
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-mono text-site-muted mb-1">{project.id}</p>
                        <h3 className="font-bold text-site-dark dark:text-white text-base leading-snug group-hover:text-site-orange dark:group-hover:text-site-orange transition-colors">
                          {project.name}
                        </h3>
                      </div>
                      <span className={`flex-shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${cfg.bg} ${cfg.text}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
                        {cfg.label}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-site-muted dark:text-gray-400 mb-4 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Details */}
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-xs text-site-muted dark:text-gray-500">
                        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current flex-shrink-0">
                          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                        </svg>
                        <span className="truncate">{project.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-site-muted dark:text-gray-500">
                        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current flex-shrink-0">
                          <path d="M9 11H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2zm2-7h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11z"/>
                        </svg>
                        <span>Started {formatDate(project.startDate)}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-site-muted dark:text-gray-500">
                        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current flex-shrink-0">
                          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/>
                        </svg>
                        <span className="truncate">{project.contractor}</span>
                      </div>
                    </div>

                    {/* Progress */}
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs text-site-muted">Overall Progress</span>
                        <span className="text-xs font-bold text-site-dark dark:text-white">{project.progress}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-gray-100 dark:bg-site-steel overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-site-orange to-amber-400"
                          style={{ width: `${project.progress}%` }}
                        />
                      </div>
                    </div>

                    {/* CTA */}
                    <div className="mt-4 pt-4 border-t border-gray-100 dark:border-site-steel flex items-center justify-between">
                      <span className="text-xs text-site-muted">Tap to file DPR</span>
                      <div className="w-7 h-7 rounded-full bg-site-orange/10 dark:bg-site-orange/20 flex items-center justify-center group-hover:bg-site-orange transition-colors">
                        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-site-orange group-hover:fill-white transition-colors">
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

        {/* New DPR FAB */}
        <button
          onClick={() => navigate('/dpr')}
          className="fixed bottom-6 right-6 flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-site-orange text-white font-semibold text-sm shadow-xl hover:bg-orange-600 active:scale-95 transition-all z-40"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
            <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"/>
          </svg>
          <span className="hidden sm:block">New DPR</span>
        </button>
      </main>
    </div>
  );
}
