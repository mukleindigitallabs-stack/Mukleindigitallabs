import React, { useEffect, useState } from 'react';
import {
  Menu,
  X,
  ArrowUpRight,
  Sun,
  Moon,
  Phone,
  MessageCircle,
  Mail,
  Check,
  AlertCircle,
} from 'lucide-react';
import { BrandMark } from './BrandMark';
import { SiteBackdrop } from './SiteBackdrop';
import { ScrollProgressBar } from './ScrollProgressBar';
import { CONTACT_INFO, RouteKey } from '../data/siteContent';
import { ThemeMode } from '../three/MukleinSceneCanvas';
import { VisitStatsState } from '../hooks/useVisitTracker';

interface LayoutProps {
  currentRoute: RouteKey;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onNavigate: (route: RouteKey, anchorId?: string) => void;
  visitStats: VisitStatsState;
  children: React.ReactNode;
}

const PRIMARY_NAV: { key: RouteKey; label: string }[] = [
  { key: 'services', label: 'Services' },
  { key: 'work', label: 'Work' },
  { key: 'process', label: 'Process' },
  { key: 'about', label: 'About' },
  { key: 'contact', label: 'Contact' },
];

export function Layout({
  currentRoute,
  theme,
  onToggleTheme,
  onNavigate,
  visitStats,
  children,
}: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState<string | null>(null);
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentRoute]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    route: RouteKey
  ) => {
    event.preventDefault();
    onNavigate(route);
  };

  const handleNewsletterSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = newsletterEmail.trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setNewsletterError('Please enter a valid email address.');
      setSubscribedEmail(null);
      return;
    }

    try {
      const storageKey = 'muklein-newsletter-emails';
      const raw = localStorage.getItem(storageKey);
      const parsed: string[] = raw ? JSON.parse(raw) : [];
      if (!parsed.includes(trimmed)) {
        parsed.push(trimmed);
        localStorage.setItem(storageKey, JSON.stringify(parsed));
      }
    } catch {
      // ignore storage errors
    }

    setNewsletterError(null);
    setSubscribedEmail(trimmed);
    setNewsletterEmail('');
  };

  return (
    <div className="relative min-h-screen flex flex-col text-[#0f2942] dark:text-slate-100 transition-colors duration-200">
      <ScrollProgressBar currentRoute={currentRoute} />
      <SiteBackdrop />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-0 focus:left-0 focus:z-50 focus:bg-[#0f2942] focus:text-white focus:px-4 focus:py-3 focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      {/* Top Bar Contract: Zone 1 (Wordmark) — Zone 2 (5 single-line links) — Zone 3 (Theme Toggle + Primary CTA) */}
      <header className="sticky top-0 z-40 bg-white/96 dark:bg-[#081624]/95 border-b border-slate-200/90 dark:border-slate-800/90">
        <div className="max-w-[1180px] mx-auto px-6 h-[72px] flex items-center justify-between gap-8">
          <a
            href="/"
            onClick={(e) => handleNavClick(e, 'home')}
            className="inline-flex items-center gap-2.5 text-[17px] font-extrabold tracking-tight text-[#0f2942] dark:text-white whitespace-nowrap shrink-0 font-display"
          >
            <BrandMark className="w-9 h-9" alt="" />
            <span>Muklein Digital Labs</span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8"
          >
            {PRIMARY_NAV.map((item) => {
              const isActive = currentRoute === item.key;
              return (
                <a
                  key={item.key}
                  href={`/${item.key}`}
                  onClick={(e) => handleNavClick(e, item.key)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative text-sm font-medium whitespace-nowrap shrink-0 py-1.5 transition-colors duration-150 ${
                    isActive
                      ? 'text-[#0f2942] dark:text-white font-semibold'
                      : 'text-[#475569] dark:text-slate-300 hover:text-[#0f2942] dark:hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-[1px] h-[2px] rounded-full transition-opacity duration-150 ${
                      isActive ? 'bg-[#0d9488] dark:bg-[#2dd4bf] opacity-100' : 'opacity-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <a
              href={CONTACT_INFO.emailHref}
              aria-label={`Email ${CONTACT_INFO.shortName}`}
              title={CONTACT_INFO.email}
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#0f2942] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shrink-0"
            >
              <Mail className="w-4 h-4 text-[#0f766e] dark:text-[#5eead4]" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-pressed={theme === 'dark'}
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#0f2942] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-[#5eead4]" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            <a
              href="/contact"
              onClick={(e) => handleNavClick(e, 'contact')}
              className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-2 rounded-lg bg-[#0f2942] dark:bg-[#14b8a6] text-white dark:text-[#042f2e] text-sm font-semibold dark:font-bold hover:bg-[#091a2b] dark:hover:bg-[#2dd4bf] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Start a Project</span>
            </a>
          </div>

          <div className="md:hidden flex items-center gap-2">
            <a
              href={CONTACT_INFO.emailHref}
              aria-label={`Email ${CONTACT_INFO.shortName}`}
              title={CONTACT_INFO.email}
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#0f2942] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <Mail className="w-4 h-4 text-[#0f766e] dark:text-[#5eead4]" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-pressed={theme === 'dark'}
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#0f2942] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-[#5eead4]" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#0f2942] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div
            id="mobile-navigation"
            className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#081624] px-6 py-4 space-y-1"
          >
            {PRIMARY_NAV.map((item) => {
              const isActive = currentRoute === item.key;
              return (
                <a
                  key={item.key}
                  href={`/${item.key}`}
                  onClick={(e) => handleNavClick(e, item.key)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center min-h-[44px] px-2 text-base font-semibold border-b border-slate-100 dark:border-slate-800 ${
                    isActive
                      ? 'text-[#0f766e] dark:text-[#5eead4]'
                      : 'text-[#0f2942] dark:text-slate-200'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <div className="pt-3 space-y-2.5">
              <a
                href="/contact"
                onClick={(e) => handleNavClick(e, 'contact')}
                className="flex items-center justify-center gap-2 w-full min-h-[44px] px-4 py-2.5 rounded-lg bg-[#0f2942] dark:bg-[#14b8a6] text-white dark:text-[#042f2e] text-sm font-semibold dark:font-bold"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Start a Project</span>
              </a>
              <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-medium text-[#475569] dark:text-slate-300">
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="inline-flex items-center gap-1.5 hover:text-[#0f2942] dark:hover:text-white tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 text-[#0f766e] dark:text-[#5eead4]" aria-hidden="true" />
                  <span>{CONTACT_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={CONTACT_INFO.emailHref}
                  className="inline-flex items-center gap-1.5 hover:text-[#0f2942] dark:hover:text-white break-all"
                >
                  <Mail className="w-3.5 h-3.5 text-[#0f766e] dark:text-[#5eead4]" aria-hidden="true" />
                  <span>{CONTACT_INFO.email}</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      <main id="main-content" className="relative z-10 flex-1">
        {children}
      </main>

      <footer className="relative z-10 bg-[#091a2b]/92 dark:bg-[#050e17]/88 text-slate-300 pt-14 pb-10 border-t border-slate-800/80">
        <div className="max-w-[1180px] mx-auto px-6">
          {/* Newsletter Signup Bar */}
          <div className="bg-[#0f2942]/70 dark:bg-[#081624]/85 border border-white/10 rounded-2xl p-6 md:p-7 mb-12 grid grid-cols-1 lg:grid-cols-[1fr_1.05fr] gap-6 items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#5eead4] mb-1">
                Updates &amp; Insights
              </p>
              <h2 className="font-display text-lg md:text-xl font-bold text-white tracking-tight">
                Stay updated on what we’re building.
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-300 leading-relaxed">
                Occasional product notes and engineering updates from {CONTACT_INFO.shortName}.
              </p>
            </div>

            <div>
              <form
                onSubmit={handleNewsletterSubmit}
                noValidate
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
              >
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email address for Muklein updates
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  name="newsletter-email"
                  autoComplete="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 min-h-[44px] px-3.5 py-2 rounded-lg bg-[#07131f]/85 border border-white/15 text-sm text-white placeholder:text-slate-400 focus:border-[#14b8a6]"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#14b8a6] text-[#042f2e] text-sm font-bold hover:bg-[#2dd4bf] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Subscribe</span>
                </button>
              </form>

              {newsletterError && (
                <div
                  role="alert"
                  className="mt-2.5 flex items-center gap-1.5 text-xs text-red-300 font-medium"
                >
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{newsletterError}</span>
                </div>
              )}

              {subscribedEmail && (
                <div
                  role="status"
                  className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5eead4] font-medium"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      Subscribed ({subscribedEmail}) for upcoming Muklein updates.
                    </span>
                  </span>
                  <a
                    href={`${CONTACT_INFO.emailHref}?subject=${encodeURIComponent(
                      'Newsletter subscription'
                    )}&body=${encodeURIComponent(
                      `Please add ${subscribedEmail} to Muklein Digital Labs updates.`
                    )}`}
                    className="underline text-white hover:text-[#5eead4]"
                  >
                    Also notify inbox
                  </a>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
            <div>
              <div className="flex items-center gap-2.5 text-white font-display font-extrabold text-lg mb-3">
                <BrandMark className="w-9 h-9" alt="" />
                <span>Muklein Digital Labs</span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed max-w-xs">
                Uganda-based technology company building websites, mobile apps, custom software, business systems, and practical automation.
              </p>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
                Company
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a
                    href="/about"
                    onClick={(e) => handleNavClick(e, 'about')}
                    className="hover:text-white transition-colors"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="/services"
                    onClick={(e) => handleNavClick(e, 'services')}
                    className="hover:text-white transition-colors"
                  >
                    Services
                  </a>
                </li>
                <li>
                  <a
                    href="/work"
                    onClick={(e) => handleNavClick(e, 'work')}
                    className="hover:text-white transition-colors"
                  >
                    Our Work
                  </a>
                </li>
                <li>
                  <a
                    href="/process"
                    onClick={(e) => handleNavClick(e, 'process')}
                    className="hover:text-white transition-colors"
                  >
                    Process
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
                Resources
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a
                    href="/insights"
                    onClick={(e) => handleNavClick(e, 'insights')}
                    className="hover:text-white transition-colors"
                  >
                    Insights
                  </a>
                </li>
                <li>
                  <a
                    href="/faqs"
                    onClick={(e) => handleNavClick(e, 'faqs')}
                    className="hover:text-white transition-colors"
                  >
                    FAQs
                  </a>
                </li>
                <li>
                  <a
                    href="/privacy"
                    onClick={(e) => handleNavClick(e, 'privacy')}
                    className="hover:text-white transition-colors"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="/terms"
                    onClick={(e) => handleNavClick(e, 'terms')}
                    className="hover:text-white transition-colors"
                  >
                    Terms of Use
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
                Contact
              </h3>
              <ul className="space-y-3 text-sm">
                {CONTACT_INFO.whatsappLines.map((line) => (
                  <li key={line.id} className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    <a
                      href={line.phoneHref}
                      className="inline-flex items-center gap-1.5 hover:text-white transition-colors tabular-nums"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#5eead4] shrink-0" aria-hidden="true" />
                      <span>{line.display}</span>
                    </a>
                    <span className="text-slate-600" aria-hidden="true">
                      ·
                    </span>
                    <a
                      href={line.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#5eead4] hover:text-white transition-colors text-xs font-medium"
                    >
                      <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>WhatsApp</span>
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={CONTACT_INFO.emailHref}
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors break-all"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#5eead4] shrink-0" aria-hidden="true" />
                    <span>{CONTACT_INFO.email}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs text-slate-400">
            <span>
              &copy; {new Date().getFullYear()} {CONTACT_INFO.company}. All rights reserved.
            </span>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 tabular-nums">
              <span>
                Visits:{' '}
                <strong className="text-slate-200 font-semibold">
                  {visitStats.loading
                    ? '—'
                    : (visitStats.totalViews ?? 0).toLocaleString()}
                </strong>
              </span>
              <span aria-hidden="true">·</span>
              <span>
                Visitors:{' '}
                <strong className="text-slate-200 font-semibold">
                  {visitStats.loading
                    ? '—'
                    : (visitStats.uniqueVisitors ?? 0).toLocaleString()}
                </strong>
              </span>
              <span aria-hidden="true">·</span>
              <a
                href="/insights#visit-analytics"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('insights', 'visit-analytics');
                }}
                className="text-[#5eead4] hover:text-white font-semibold transition-colors"
              >
                Visit analytics
              </a>
              <span aria-hidden="true">·</span>
              <span>{CONTACT_INFO.location}</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
