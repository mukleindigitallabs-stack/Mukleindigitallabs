import { useEffect, useMemo, useState } from 'react';
import {
  doc,
  onSnapshot,
  runTransaction,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { RouteKey } from '../data/siteContent';

export type TrackedRouteKey = Exclude<RouteKey, '404'>;

export interface TrackedPageConfig {
  key: TrackedRouteKey;
  label: string;
  path: string;
}

export const TRACKED_PAGES: TrackedPageConfig[] = [
  { key: 'home', label: 'Home', path: '/' },
  { key: 'services', label: 'Services', path: '/services' },
  { key: 'work', label: 'Our Work', path: '/work' },
  { key: 'process', label: 'Process', path: '/process' },
  { key: 'about', label: 'About', path: '/about' },
  { key: 'insights', label: 'Insights', path: '/insights' },
  { key: 'faqs', label: 'FAQs', path: '/faqs' },
  { key: 'contact', label: 'Contact', path: '/contact' },
  { key: 'privacy', label: 'Privacy Policy', path: '/privacy' },
  { key: 'terms', label: 'Terms of Use', path: '/terms' },
];

const PAGE_MAP = new Map<TrackedRouteKey, TrackedPageConfig>(
  TRACKED_PAGES.map((p) => [p.key, p])
);

const VISITOR_STORAGE_KEY = 'muklein-visitor-seen';

export interface PageVisitStat {
  route: TrackedRouteKey;
  label: string;
  path: string;
  views: number;
  updatedAt: Date | null;
}

export interface VisitStatsState {
  totalViews: number | null;
  uniqueVisitors: number | null;
  lastVisitedPath: string | null;
  lastUpdatedAt: Date | null;
  pageStats: PageVisitStat[];
  loading: boolean;
  error: string | null;
}

let lastTrackedEvent: { route: TrackedRouteKey; at: number } | null = null;

function isTrackedRoute(route: RouteKey): route is TrackedRouteKey {
  return route !== '404' && PAGE_MAP.has(route);
}

function toDateOrNull(value: unknown): Date | null {
  if (value instanceof Timestamp) {
    return value.toDate();
  }
  return null;
}

export function useVisitTracker(currentRoute: RouteKey): VisitStatsState {
  const [totalViews, setTotalViews] = useState<number | null>(null);
  const [uniqueVisitors, setUniqueVisitors] = useState<number | null>(null);
  const [lastVisitedPath, setLastVisitedPath] = useState<string | null>(null);
  const [lastUpdatedAt, setLastUpdatedAt] = useState<Date | null>(null);
  const [pageCounts, setPageCounts] = useState<
    Record<string, { views: number; updatedAt: Date | null }>
  >({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Subscribe to global visit summary and individual allowlisted page counters
  useEffect(() => {
    const siteRef = doc(db, 'site_stats', 'global');
    const unsubGlobal = onSnapshot(
      siteRef,
      (snap) => {
        if (snap.exists()) {
          const data = snap.data();
          setTotalViews(typeof data.totalViews === 'number' ? data.totalViews : 0);
          setUniqueVisitors(
            typeof data.uniqueVisitors === 'number' ? data.uniqueVisitors : 0
          );
          setLastVisitedPath(
            typeof data.lastVisitedPath === 'string' ? data.lastVisitedPath : null
          );
          setLastUpdatedAt(toDateOrNull(data.updatedAt));
        } else {
          setTotalViews(0);
          setUniqueVisitors(0);
        }
        setLoading(false);
        setError(null);
      },
      (err) => {
        setLoading(false);
        setError('Unable to load live visit metrics right now.');
        try {
          handleFirestoreError(err, OperationType.GET, 'site_stats/global');
        } catch {
          // Structured error logged via handleFirestoreError
        }
      }
    );

    const pageUnsubs = TRACKED_PAGES.map((page) =>
      onSnapshot(
        doc(db, 'page_stats', page.key),
        (snap) => {
          if (snap.exists()) {
            const data = snap.data();
            setPageCounts((prev) => ({
              ...prev,
              [page.key]: {
                views: typeof data.views === 'number' ? data.views : 0,
                updatedAt: toDateOrNull(data.updatedAt),
              },
            }));
          }
        },
        (err) => {
          try {
            handleFirestoreError(err, OperationType.GET, `page_stats/${page.key}`);
          } catch {
            // Structured error logged via handleFirestoreError
          }
        }
      )
    );

    return () => {
      unsubGlobal();
      pageUnsubs.forEach((unsub) => unsub());
    };
  }, []);

  // Record a visit whenever the active tracked route changes
  useEffect(() => {
    if (!isTrackedRoute(currentRoute)) return;

    const now = Date.now();
    if (
      lastTrackedEvent &&
      lastTrackedEvent.route === currentRoute &&
      now - lastTrackedEvent.at < 1500
    ) {
      return;
    }
    lastTrackedEvent = { route: currentRoute, at: now };

    const pageMeta = PAGE_MAP.get(currentRoute);
    if (!pageMeta) return;

    let isNewVisitor = false;
    try {
      isNewVisitor = !localStorage.getItem(VISITOR_STORAGE_KEY);
    } catch {
      isNewVisitor = false;
    }

    const recordVisit = async () => {
      const siteRef = doc(db, 'site_stats', 'global');
      const pageRef = doc(db, 'page_stats', currentRoute);

      try {
        await runTransaction(db, async (tx) => {
          const [siteSnap, pageSnap] = await Promise.all([
            tx.get(siteRef),
            tx.get(pageRef),
          ]);

          if (!siteSnap.exists()) {
            tx.set(siteRef, {
              totalViews: 1,
              uniqueVisitors: 1,
              lastVisitedPath: currentRoute,
              updatedAt: serverTimestamp(),
            });
          } else {
            const data = siteSnap.data();
            const currentTotal =
              typeof data.totalViews === 'number' ? data.totalViews : 0;
            const currentUnique =
              typeof data.uniqueVisitors === 'number' ? data.uniqueVisitors : 0;

            tx.update(siteRef, {
              totalViews: currentTotal + 1,
              uniqueVisitors: currentUnique + (isNewVisitor ? 1 : 0),
              lastVisitedPath: currentRoute,
              updatedAt: serverTimestamp(),
            });
          }

          if (!pageSnap.exists()) {
            tx.set(pageRef, {
              route: currentRoute,
              label: pageMeta.label,
              views: 1,
              updatedAt: serverTimestamp(),
            });
          } else {
            const pageData = pageSnap.data();
            const currentViews =
              typeof pageData.views === 'number' ? pageData.views : 0;

            tx.update(pageRef, {
              views: currentViews + 1,
              updatedAt: serverTimestamp(),
            });
          }
        });

        if (isNewVisitor) {
          try {
            localStorage.setItem(VISITOR_STORAGE_KEY, '1');
          } catch {
            // ignore storage errors
          }
        }
      } catch (err) {
        setError('Visit tracking is temporarily unavailable.');
        try {
          handleFirestoreError(err, OperationType.WRITE, `site_stats/global`);
        } catch {
          // Structured error logged via handleFirestoreError
        }
      }
    };

    void recordVisit();
  }, [currentRoute]);

  const pageStats = useMemo<PageVisitStat[]>(() => {
    return TRACKED_PAGES.map((page) => {
      const record = pageCounts[page.key];
      return {
        route: page.key,
        label: page.label,
        path: page.path,
        views: record?.views ?? 0,
        updatedAt: record?.updatedAt ?? null,
      };
    }).sort((a, b) => b.views - a.views);
  }, [pageCounts]);

  return {
    totalViews,
    uniqueVisitors,
    lastVisitedPath,
    lastUpdatedAt,
    pageStats,
    loading,
    error,
  };
}
