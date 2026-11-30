import { useState } from 'react';
import { Download, CheckCircle2 } from 'lucide-react';
import { DEBUG_ISSUES, RouteKey } from '../data/siteContent';
import { PageHero } from '../components/SharedBlocks';

interface DebugReportPageProps {
  onNavigate: (route: RouteKey) => void;
}

const STATIC_ASSETS = [
  {
    name: 'assets/brand.svg',
    url: '/assets/brand.svg',
    description: 'Vector brand mark and favicon referenced across all 11 HTML pages and site.webmanifest.',
  },
  {
    name: 'assets/site.css',
    url: '/assets/site.css',
    description: 'Responsive stylesheet covering layout grids, typography, accessible focus states, and fail-open reveal rules.',
  },
  {
    name: 'assets/site.js',
    url: '/assets/site.js',
    description: 'Shared header/footer renderer, mobile drawer toggle with Escape handling, reveal observer, and WhatsApp form handler.',
  },
  {
    name: 'site.webmanifest',
    url: '/site.webmanifest',
    description: 'Updated web manifest with root start_url, scope, and verified SVG/PNG icon paths.',
  },
  {
    name: 'robots.txt',
    url: '/robots.txt',
    description: 'Crawler configuration ready for production domain sitemap directive.',
  },
];

export function DebugReportPage({ onNavigate }: DebugReportPageProps) {
  const [downloaded, setDownloaded] = useState<string | null>(null);

  const handleDownload = async (asset: { name: string; url: string }) => {
    try {
      const response = await fetch(asset.url);
      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = objectUrl;
      link.download = asset.name.split('/').pop() || asset.name;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(objectUrl);
      setDownloaded(asset.name);
    } catch {
      setDownloaded(null);
    }
  };

  return (
    <>
      <PageHero
        crumbLabel="Site Debug Report"
        kicker="Technical Audit"
        title="Issues found and resolved."
        lead="Summary of the missing assets, accessibility contrast failures, grammar, metadata gaps, and form handling issues identified in the uploaded static site files."
        onNavigate={onNavigate}
      />

      <section className="py-16 bg-white/78 dark:bg-[#07131f]/72">
        <div className="max-w-[1180px] mx-auto px-6 space-y-14">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-[#0f2942] dark:text-white mb-6">
              1. Audit findings ({DEBUG_ISSUES.length})
            </h2>
            <div className="space-y-4">
              {DEBUG_ISSUES.map((item) => (
                <article
                  key={item.id}
                  className="bg-white dark:bg-[#0d2033] border border-slate-200 dark:border-slate-800 rounded-xl p-6"
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold mb-2">
                    <span className="text-[#0f766e] dark:text-[#5eead4]">
                      {item.severity}
                    </span>
                    <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                      ·
                    </span>
                    <span className="text-[#475569] dark:text-slate-300">
                      {item.file}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-[#0f2942] dark:text-white mb-2">
                    {item.issue}
                  </p>
                  <p className="text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
                    <strong className="text-[#0f2942] dark:text-white">
                      Resolution:
                    </strong>{' '}
                    {item.fix}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-display text-2xl font-extrabold text-[#0f2942] dark:text-white mb-2">
              2. Repaired static asset files
            </h2>
            <p className="text-sm text-[#475569] dark:text-slate-300 mb-6">
              Download the generated files below if you are also deploying the original static HTML folder.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {STATIC_ASSETS.map((asset) => (
                <div
                  key={asset.name}
                  className="p-5 rounded-xl bg-[#f8fafc] dark:bg-[#0d2033] border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="font-mono text-sm font-bold text-[#0f2942] dark:text-white">
                      {asset.name}
                    </div>
                    <p className="mt-1.5 text-xs text-[#475569] dark:text-slate-300 leading-relaxed">
                      {asset.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => handleDownload(asset)}
                      className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg bg-[#0f2942] dark:bg-[#14b8a6] text-white dark:text-[#042f2e] text-xs font-semibold dark:font-bold hover:bg-[#091a2b] dark:hover:bg-[#2dd4bf] transition-colors cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Download</span>
                    </button>
                    {downloaded === asset.name && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Downloaded</span>
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
