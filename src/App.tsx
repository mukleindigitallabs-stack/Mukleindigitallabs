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
import { DebugReportPage } from './pages/DebugReportPage';
import { ThemeMode } from './three/MukleinSceneCanvas';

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

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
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
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', meta.description);
    }
  }, [route]);

  const navigate = (nextRoute: RouteKey) => {
    const targetPath = ROUTES[nextRoute]?.path ?? '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'auto' });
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
        return <InsightsPage onNavigate={navigate} />;
      case 'faqs':
        return <FaqsPage onNavigate={navigate} />;
      case 'contact':
        return <ContactPage onNavigate={navigate} />;
      case 'privacy':
        return <PrivacyPage onNavigate={navigate} />;
      case 'terms':
        return <TermsPage onNavigate={navigate} />;
      case 'debug-report':
        return <DebugReportPage onNavigate={navigate} />;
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
      >
        {renderPage()}
      </Layout>
    </MotionConfig>
  );
}
