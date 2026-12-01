import { BarChart3, AlertCircle } from 'lucide-react';
import { VisitStatsState } from '../hooks/useVisitTracker';
import { RouteKey } from '../data/siteContent';

interface VisitAnalyticsPanelProps {
  stats: VisitStatsState;
  onNavigate?: (route: RouteKey) => void;
}

export function VisitAnalyticsPanel({
  stats,
  onNavigate,
}: VisitAnalyticsPanelProps) {
  const {
    totalViews,
    uniqueVisitors,
    lastVisitedPath,
    lastUpdatedAt,
    pageStats,
    loading,
    error,
  } = stats;

  const topPage = pageStats.reduce(
    (best, item) => (item.views > best.views ? item : best),
    pageStats[0]
  );

  const maxViews = Math.max(
    1,
    ...pageStats.map((item) => item.views)
  );

  const formattedUpdatedAt = lastUpdatedAt
    ? lastUpdatedAt.toLocaleString(undefined, {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    : 'Just now';

  return (
    <div
      id="visit-analytics"
      className="bg-[#f8fafc] dark:bg-[#0b1b2b] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-8 space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/80 dark:border-slate-800 pb-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#0f766e] dark:text-[#5eead4] mb-1.5">
            Site Visit Analytics
          </p>
          <h3 className="font-display text-2xl font-extrabold text-[#0f2942] dark:text-white tracking-tight">
            Live page visits across Muklein.
          </h3>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-[#475569] dark:text-slate-300 tabular-nums">
          <BarChart3
            className="w-4 h-4 text-[#0f766e] dark:text-[#5eead4] shrink-0"
            aria-hidden="true"
          />
          <span>
            {loading
              ? 'Loading live counts…'
              : `Updated ${formattedUpdatedAt}`}
          </span>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-center gap-2.5 p-3.5 rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 text-xs font-medium text-red-900 dark:text-red-200"
        >
          <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-[#0d2033] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <div className="text-xs font-semibold text-[#475569] dark:text-slate-400">
            Total Page Visits
          </div>
          <div className="mt-1.5 font-display text-3xl font-extrabold text-[#0f2942] dark:text-white tabular-nums">
            {loading ? '—' : (totalViews ?? 0).toLocaleString()}
          </div>
          <div className="mt-1 text-xs text-[#64748b] dark:text-slate-400">
            Cumulative views across all routes
          </div>
        </div>

        <div className="bg-white dark:bg-[#0d2033] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <div className="text-xs font-semibold text-[#475569] dark:text-slate-400">
            Unique Visitors
          </div>
          <div className="mt-1.5 font-display text-3xl font-extrabold text-[#0f766e] dark:text-[#5eead4] tabular-nums">
            {loading ? '—' : (uniqueVisitors ?? 0).toLocaleString()}
          </div>
          <div className="mt-1 text-xs text-[#64748b] dark:text-slate-400">
            Distinct browser sessions recorded
          </div>
        </div>

        <div className="bg-white dark:bg-[#0d2033] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <div className="text-xs font-semibold text-[#475569] dark:text-slate-400">
            Most Visited Page
          </div>
          <div className="mt-1.5 font-display text-xl font-extrabold text-[#0f2942] dark:text-white truncate">
            {loading
              ? '—'
              : topPage && topPage.views > 0
              ? topPage.label
              : 'No visits yet'}
          </div>
          <div className="mt-1 text-xs text-[#64748b] dark:text-slate-400 tabular-nums">
            {loading
              ? 'Calculating…'
              : topPage && topPage.views > 0
              ? `${topPage.views.toLocaleString()} ${
                  topPage.views === 1 ? 'visit' : 'visits'
                } · Last route: ${lastVisitedPath ?? 'home'}`
              : 'Navigate pages to build breakdown'}
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-[#0d2033] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
        <div className="flex items-center justify-between gap-4 mb-4">
          <h4 className="font-display text-sm font-bold text-[#0f2942] dark:text-white">
            Visits by Page
          </h4>
          <span className="text-xs text-[#64748b] dark:text-slate-400 tabular-nums">
            {pageStats.length} tracked pages
          </span>
        </div>

        <div className="space-y-3">
          {pageStats.map((item) => {
            const widthPercent =
              item.views > 0
                ? Math.max(4, Math.round((item.views / maxViews) * 100))
                : 0;
            const sharePercent =
              totalViews && totalViews > 0
                ? Math.round((item.views / totalViews) * 100)
                : 0;

            return (
              <div key={item.route} className="space-y-1.5">
                <div className="flex items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    {onNavigate ? (
                      <a
                        href={item.path}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(item.route);
                        }}
                        className="font-semibold text-[#0f2942] dark:text-white hover:text-[#0f766e] dark:hover:text-[#5eead4] truncate transition-colors"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <span className="font-semibold text-[#0f2942] dark:text-white truncate">
                        {item.label}
                      </span>
                    )}
                    <span className="text-[#64748b] dark:text-slate-400 hidden sm:inline">
                      {item.path}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 tabular-nums">
                    <span className="font-bold text-[#0f2942] dark:text-white">
                      {item.views.toLocaleString()}
                    </span>
                    <span className="text-[#64748b] dark:text-slate-400 w-9 text-right">
                      {sharePercent}%
                    </span>
                  </div>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-[#081624] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#0f2942] via-[#0f766e] to-[#14b8a6] dark:from-[#0f766e] dark:to-[#2dd4bf] transition-all duration-300"
                    style={{ width: `${widthPercent}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
