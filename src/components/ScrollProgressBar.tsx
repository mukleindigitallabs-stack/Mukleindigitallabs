import { useEffect, useRef, useState } from 'react';
import { RouteKey } from '../data/siteContent';

interface ScrollProgressBarProps {
  currentRoute: RouteKey;
}

export function ScrollProgressBar({ currentRoute }: ScrollProgressBarProps) {
  const barRef = useRef<HTMLDivElement | null>(null);
  const [isScrollable, setIsScrollable] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const docEl = document.documentElement;
      const maxScroll = docEl.scrollHeight - window.innerHeight;
      const scrollable = maxScroll > 48;

      setIsScrollable((prev) => (prev !== scrollable ? scrollable : prev));

      if (barRef.current) {
        const ratio = scrollable
          ? Math.min(1, Math.max(0, window.scrollY / maxScroll))
          : 0;
        barRef.current.style.transform = `scaleX(${ratio})`;
      }
    };

    const scheduleUpdate = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    const resizeObserver = new ResizeObserver(scheduleUpdate);
    resizeObserver.observe(document.documentElement);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      resizeObserver.disconnect();
    };
  }, [currentRoute]);

  return (
    <div
      aria-hidden="true"
      className={`fixed top-0 left-0 right-0 z-50 h-[3px] pointer-events-none transition-opacity duration-200 ${
        isScrollable ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className="w-full h-full bg-slate-200/35 dark:bg-slate-800/40">
        <div
          ref={barRef}
          style={{ transform: 'scaleX(0)' }}
          className="h-full w-full origin-left transform-gpu bg-gradient-to-r from-[#0f2942] via-[#0f766e] to-[#14b8a6] dark:from-[#0f766e] dark:via-[#14b8a6] dark:to-[#5eead4]"
        />
      </div>
    </div>
  );
}
