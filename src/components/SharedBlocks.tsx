import React, { useState } from 'react';
import {
  Code2,
  LayoutGrid,
  Sparkles,
  Cloud,
  ArrowUpRight,
  MessageCircle,
  Mail,
} from 'lucide-react';
import {
  CONTACT_INFO,
  FounderItem,
  ProjectItem,
  RouteKey,
  ServiceItem,
} from '../data/siteContent';

export function ServiceIcon({
  icon,
  className = 'w-5 h-5',
}: {
  icon: ServiceItem['icon'];
  className?: string;
}) {
  switch (icon) {
    case 'code':
      return <Code2 className={className} aria-hidden="true" />;
    case 'grid':
      return <LayoutGrid className={className} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'cloud':
      return <Cloud className={className} aria-hidden="true" />;
  }
}

export function PageHero({
  crumbLabel,
  kicker,
  title,
  lead,
  onNavigate,
  actions,
}: {
  crumbLabel?: string;
  kicker: string;
  title: string;
  lead: string;
  onNavigate: (route: RouteKey) => void;
  actions?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-[#f8fafc]/72 dark:bg-[#0b1b2b]/68 border-b border-slate-200/80 dark:border-slate-800/80 py-14 md:py-20">
      <div
        className="absolute inset-0 bg-architectural-grid opacity-55 dark:opacity-15 pointer-events-none"
        aria-hidden="true"
      />
      <div className="relative max-w-[1180px] mx-auto px-6">
        {crumbLabel && (
          <nav
            aria-label="Breadcrumb"
            className="text-xs font-medium text-[#475569] dark:text-slate-300 mb-4"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="text-[#0f766e] dark:text-[#5eead4] font-semibold hover:underline"
            >
              Home
            </a>
            <span className="mx-2 text-slate-400 dark:text-slate-600" aria-hidden="true">
              /
            </span>
            <span>{crumbLabel}</span>
          </nav>
        )}
        <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#0f766e] dark:text-[#5eead4] mb-3">
          {kicker}
        </p>
        <h1 className="font-display font-extrabold text-[clamp(2.15rem,3.8vw,3.35rem)] tracking-[-0.03em] text-[#0f2942] dark:text-white leading-[1.1] max-w-3xl">
          {title}
        </h1>
        <p className="mt-4 text-base md:text-lg text-[#475569] dark:text-slate-300 leading-relaxed max-w-[62ch]">
          {lead}
        </p>
        {actions && <div className="mt-7 flex flex-wrap gap-3">{actions}</div>}
      </div>
    </section>
  );
}

export function ProjectPreviewCard({
  project,
  description,
}: {
  project: ProjectItem;
  description: string;
}) {
  return (
    <article className="group bg-white dark:bg-[#0d2033] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between transition-colors duration-200 hover:border-slate-300 dark:hover:border-slate-700">
      <div>
        <div className="text-xs font-semibold text-[#0f766e] dark:text-[#5eead4] mb-2">
          {project.status}
        </div>
        <h3 className="font-display text-xl font-bold text-[#0f2942] dark:text-white mb-2 tracking-tight">
          {project.title}
        </h3>
        <p className="text-sm text-[#475569] dark:text-slate-300 leading-relaxed mb-6">
          {description}
        </p>
      </div>

      <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden bg-[#f8fafc] dark:bg-[#081624]">
        <div className="px-3.5 py-2.5 bg-white dark:bg-[#0b1b2b] border-b border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] font-semibold text-[#475569] dark:text-slate-300">
          <span>{project.screenTop}</span>
          <span className="text-[#0f766e] dark:text-[#5eead4]" aria-hidden="true">
            Preview
          </span>
        </div>
        <div className="p-4 space-y-3">
          <div className="font-display font-bold text-sm text-[#0f2942] dark:text-white leading-snug">
            {project.screenHeadline}
          </div>
          <div className="divide-y divide-slate-200/80 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-[#0b1b2b]">
            {project.previewRows.map((row) => (
              <div
                key={row.label}
                className="px-3 py-2 flex items-center justify-between gap-3 text-xs"
              >
                <span className="text-[#64748b] dark:text-slate-400">{row.label}</span>
                <span className="font-semibold text-[#0f2942] dark:text-slate-100">
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

export function WhatsAppCtaBanner({
  title,
  subtitle,
  buttonLabel,
  href = CONTACT_INFO.whatsappHref,
  onInternalClick,
}: {
  title: string;
  subtitle: string;
  buttonLabel: string;
  href?: string;
  onInternalClick?: () => void;
}) {
  return (
    <div className="relative overflow-hidden bg-[#0f2942] dark:bg-[#0b1f33] text-white rounded-2xl p-8 md:p-12 flex flex-col md:flex-row md:items-center justify-between gap-8 border border-slate-800 dark:border-slate-700">
      <div
        className="absolute right-0 top-0 bottom-0 w-1/2 bg-[radial-gradient(circle_at_top_right,rgba(20,184,166,0.18),transparent_65%)] pointer-events-none"
        aria-hidden="true"
      />
      <div className="relative">
        <h2 className="font-display text-2xl md:text-3xl font-extrabold text-white tracking-tight">
          {title}
        </h2>
        <p className="mt-2.5 text-sm md:text-base text-slate-300 max-w-xl leading-relaxed">
          {subtitle}
        </p>
      </div>
      {onInternalClick ? (
        <a
          href={href}
          onClick={(e) => {
            e.preventDefault();
            onInternalClick();
          }}
          className="relative inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#14b8a6] text-[#042f2e] text-sm font-bold hover:bg-[#2dd4bf] transition-colors whitespace-nowrap shrink-0"
        >
          <span>{buttonLabel}</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>
      ) : (
        <div className="relative flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#14b8a6] text-[#042f2e] text-sm font-bold hover:bg-[#2dd4bf] transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>{buttonLabel}</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
          <a
            href={CONTACT_INFO.emailHref}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg bg-white/10 text-white border border-white/15 text-sm font-semibold hover:bg-white/15 transition-colors whitespace-nowrap"
          >
            <Mail className="w-4 h-4 text-[#5eead4]" aria-hidden="true" />
            <span>Email us</span>
          </a>
        </div>
      )}
    </div>
  );
}

export function FounderCard({
  founder,
  compact = false,
}: {
  founder: FounderItem;
  compact?: boolean;
}) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article className="bg-white dark:bg-[#0d2033] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center gap-5 transition-colors duration-200 hover:border-slate-300 dark:hover:border-slate-700">
      <div
        className={`${
          compact ? 'w-20 h-20 sm:w-24 sm:h-24' : 'w-24 h-24 sm:w-28 sm:h-28'
        } rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-100 shrink-0`}
      >
        {!imageFailed && founder.imageSrc ? (
          <img
            src={founder.imageSrc}
            alt={founder.imageAlt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImageFailed(true)}
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <div
            className="w-full h-full bg-[#0f2942] dark:bg-[#14b8a6] text-white dark:text-[#042f2e] font-display font-extrabold text-xl flex items-center justify-center"
            aria-hidden="true"
          >
            {founder.initials}
          </div>
        )}
      </div>

      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-semibold text-[#0f766e] dark:text-[#5eead4] mb-1">
          <span>{founder.role}</span>
          <span aria-hidden="true">·</span>
          <span className="text-[#64748b] dark:text-slate-400 font-medium">
            {founder.focus}
          </span>
        </div>
        <h3 className="font-display text-lg md:text-xl font-bold text-[#0f2942] dark:text-white tracking-tight">
          {founder.name}
        </h3>
        <p className="mt-1.5 text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
          {founder.bio}
        </p>
      </div>
    </article>
  );
}

