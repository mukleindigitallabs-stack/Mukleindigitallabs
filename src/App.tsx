import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Layout } from './components/Layout';
import {
  ROUTES,
  RouteKey,
  resolveRouteFromPath,
} from './data/siteContent';
import { HomePage } from './pages/HomePage';
import {
  AboutPage,
  ContactPage,
  FaqsPage,
  InsightsPage,
  NotFoundPage,
  PrivacyPage,
  ProcessPage,
  ServicesPage,
  TermsPage,
  WorkPage,
} from './pages/InnerPages';
import { ThemeMode } from './three/MukleinSceneCanvas';
import { useVisitTracker } from './hooks/useVisitTracker';

function getInitialTheme(): ThemeMode {
  if (typeof document !== 'undefined' && document.documentElement.classList.contains('dark')) {
    return 'dark';
  }
  return 'light';
}

export default function App() {
  const [route, setRoute] = useState<RouteKey>(() =>
    resolveRouteFromPath(window.location.pathname)
  );
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const visitStats = useVisitTracker(route);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.style.colorScheme = theme;
    try {
      localStorage.setItem('muklein-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  useEffect(() => {
    const handlePopState = () => {
      setRoute(resolveRouteFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const meta = ROUTES[route] ?? ROUTES['404'];
    const canonicalUrl = new URL(meta.path, window.location.origin).href;
    document.title = meta.title;

    const setMetaContent = (selector: string, content: string) => {
      const element = document.querySelector<HTMLMetaElement>(selector);
      if (element) {
        element.setAttribute('content', content);
      }
    };

    setMetaContent('meta[name="description"]', meta.description);
    setMetaContent('meta[property="og:title"]', meta.title);
    setMetaContent('meta[property="og:description"]', meta.description);
    setMetaContent('meta[property="og:url"]', canonicalUrl);
    setMetaContent('meta[name="twitter:title"]', meta.title);
    setMetaContent('meta[name="twitter:description"]', meta.description);

    const canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.href = canonicalUrl;
    }
  }, [route]);

  const navigate = (nextRoute: RouteKey, anchorId?: string) => {
    const basePath = ROUTES[nextRoute]?.path ?? '/';
    const targetUrl = anchorId ? `${basePath}#${anchorId}` : basePath;
    if (window.location.pathname + window.location.hash !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
    }
    setRoute(nextRoute);
    if (anchorId) {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          const el = document.getElementById(anchorId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'auto' });
          }
        });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const renderPage = () => {
    switch (route) {
      case 'home':
        return <HomePage theme={theme} onNavigate={navigate} />;
      case 'services':
        return <ServicesPage onNavigate={navigate} />;
      case 'work':
        return <WorkPage onNavigate={navigate} />;
      case 'process':
        return <ProcessPage onNavigate={navigate} />;
      case 'about':
        return <AboutPage onNavigate={navigate} />;
      case 'insights':
        return <InsightsPage onNavigate={navigate} visitStats={visitStats} />;
      case 'faqs':
        return <FaqsPage onNavigate={navigate} />;
      case 'contact':
        return <ContactPage onNavigate={navigate} />;
      case 'privacy':
        return <PrivacyPage onNavigate={navigate} />;
      case 'terms':
        return <TermsPage onNavigate={navigate} />;
      case '404':
      default:
        return <NotFoundPage onNavigate={navigate} />;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <Layout
        currentRoute={route}
        theme={theme}
        onToggleTheme={toggleTheme}
        onNavigate={navigate}
        visitStats={visitStats}
      >
        {renderPage()}
      </Layout>
    </MotionConfig>
  );
}
