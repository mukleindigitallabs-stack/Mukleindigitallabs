import React, { useState } from 'react';
import {
  ArrowUpRight,
  Phone,
  MessageCircle,
  Mail,
  Check,
  Copy,
  AlertCircle,
} from 'lucide-react';
import {
  CONTACT_INFO,
  FAQS,
  FOUNDERS,
  PLANNED_INSIGHTS,
  PROCESS_STEPS,
  PROJECTS,
  RouteKey,
  SERVICES,
  STUDIO_VIDEOS,
} from '../data/siteContent';
import { BrandMark } from '../components/BrandMark';
import {
  PageHero,
  ProjectPreviewCard,
  ServiceIcon,
  WhatsAppCtaBanner,
} from '../components/SharedBlocks';
import { StudioVideoFrame } from '../components/StudioVideoShowcase';

interface NavProps {
  onNavigate: (route: RouteKey) => void;
}

export function ServicesPage({ onNavigate }: NavProps) {
  return (
    <>
      <PageHero
        crumbLabel="Services"
        kicker="What we do"
        title="Technology for your next step."
        lead="We build digital solutions around the needs you bring us. Start with a conversation about the problem, your users, and what success should look like."
        onNavigate={onNavigate}
      />

      <section className="py-16 bg-white/78 dark:bg-[#07131f]/72">
        <div className="max-w-[1180px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {SERVICES.map((service, index) => {
            const isWide = index === 0 || index === 3;
            return (
              <article
                key={service.id}
                className={`${
                  isWide
                    ? 'lg:col-span-7 bg-[#f8fafc] dark:bg-[#0d2033]'
                    : 'lg:col-span-5 bg-white dark:bg-[#0b1b2b]'
                } border border-slate-200 dark:border-slate-800 rounded-2xl p-7 flex flex-col justify-between gap-6`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-white dark:bg-[#081624] border border-slate-200 dark:border-slate-700 flex items-center justify-center text-[#0f2942] dark:text-[#5eead4]">
                      <ServiceIcon icon={service.icon} />
                    </div>
                    <span className="text-xs font-bold tabular-nums text-[#0f766e] dark:text-[#5eead4]">
                      {service.number}
                    </span>
                  </div>
                  <h2 className="font-display text-xl font-bold text-[#0f2942] dark:text-white mb-2">
                    {service.title}
                  </h2>
                  <p className="text-sm md:text-base text-[#475569] dark:text-slate-300 leading-relaxed">
                    {service.detailSummary}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800 text-xs font-medium text-[#475569] dark:text-slate-300 flex flex-wrap gap-x-3 gap-y-1">
                  {service.capabilities.map((cap, idx) => (
                    <span key={cap} className="inline-flex items-center gap-3">
                      {idx > 0 && <span aria-hidden="true">·</span>}
                      <span>{cap}</span>
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="py-16 bg-[#f8fafc]/76 dark:bg-[#0b1b2b]/70 border-y border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-[1180px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#0f766e] dark:text-[#5eead4] mb-2">
              Getting started
            </p>
            <h2 className="font-display text-3xl font-extrabold text-[#0f2942] dark:text-white tracking-tight">
              First, tell us what you need.
            </h2>
            <p className="mt-4 text-base text-[#475569] dark:text-slate-300 leading-relaxed">
              We discuss your idea, refine the requirements, prepare a mockup or plan, and agree on the scope before development begins.
            </p>
            <div className="mt-6">
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#0f2942] dark:bg-[#14b8a6] text-white dark:text-[#042f2e] text-sm font-semibold dark:font-bold hover:bg-[#091a2b] dark:hover:bg-[#2dd4bf] transition-colors"
              >
                <span>Discuss a project</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="bg-white dark:bg-[#0d2033] border border-slate-200 dark:border-slate-800 rounded-2xl p-7">
            <h3 className="font-display text-lg font-bold text-[#0f2942] dark:text-white mb-4">
              Project steps
            </h3>
            <ul className="space-y-3.5">
              {[
                { n: '01', text: 'Plan and understand the need.' },
                { n: '02', text: 'Organize requirements and shape the mockup.' },
                { n: '03', text: 'Build, debug, and refine the solution.' },
                { n: '04', text: 'Deploy and discuss ongoing support.' },
              ].map((step) => (
                <li
                  key={step.n}
                  className="flex items-center gap-3.5 text-sm md:text-base text-[#334155] dark:text-slate-200"
                >
                  <span className="w-7 h-7 rounded-md bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 text-[#0f766e] dark:text-[#5eead4] font-bold text-xs tabular-nums flex items-center justify-center shrink-0">
                    {step.n}
                  </span>
                  <span>{step.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white/78 dark:bg-[#07131f]/72">
        <div className="max-w-[1180px] mx-auto px-6 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <StudioVideoFrame
              video={STUDIO_VIDEOS[1]}
              compact
              className="aspect-video w-full"
            />
            <StudioVideoFrame
              video={STUDIO_VIDEOS[2]}
              compact
              className="aspect-video w-full"
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#f8fafc]/76 dark:bg-[#0b1b2b]/70 border-t border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-[1180px] mx-auto px-6">
          <WhatsAppCtaBanner
            title="Ready to shape an idea?"
            subtitle="Let’s talk about what you need and how to make it happen."
            buttonLabel="Start on WhatsApp"
          />
        </div>
      </section>
    </>
  );
}

export function WorkPage({ onNavigate }: NavProps) {
  const [filter, setFilter] = useState<'all' | 'in-development' | 'deployment-prep'>('all');

  const filteredProjects =
    filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  return (
    <>
      <PageHero
        crumbLabel="Our work"
        kicker="Selected work"
        title="Useful ideas, built with care."
        lead="This portfolio highlights selected product initiatives. We distinguish active development from released client work and will add approved screenshots and demos as they become available."
        onNavigate={onNavigate}
      />

      <section className="py-16 bg-white/78 dark:bg-[#07131f]/72">
        <div className="max-w-[1180px] mx-auto px-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div
              role="group"
              aria-label="Filter product initiatives by stage"
              className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-[#0d2033] border border-slate-200/60 dark:border-slate-800 rounded-lg"
            >
              {[
                { key: 'all' as const, label: 'All Initiatives' },
                { key: 'in-development' as const, label: 'In Development' },
                { key: 'deployment-prep' as const, label: 'Deployment Prep' },
              ].map((tab) => {
                const active = filter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setFilter(tab.key)}
                    className={`min-h-[36px] px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-white dark:bg-[#14b8a6] text-[#0f2942] dark:text-[#042f2e] shadow-sm'
                        : 'text-[#475569] dark:text-slate-300 hover:text-[#0f2942] dark:hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="text-xs font-medium text-[#475569] dark:text-slate-300 tabular-nums">
              Showing {filteredProjects.length} of {PROJECTS.length} initiatives
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <ProjectPreviewCard
                key={project.id}
                project={project}
                description={project.workDescription}
              />
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <StudioVideoFrame
              video={STUDIO_VIDEOS[0]}
              compact
              className="aspect-video w-full"
            />
            <StudioVideoFrame
              video={STUDIO_VIDEOS[2]}
              compact
              className="aspect-video w-full"
            />
          </div>

          <div className="mt-8 p-4 rounded-xl bg-[#f8fafc] dark:bg-[#0b1b2b] border border-slate-200 dark:border-slate-800 text-xs text-[#475569] dark:text-slate-300">
            These are product initiatives, not published client case studies. Interface artwork is illustrative; request a demonstration or approved project materials for current implementation details.
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#f8fafc]/76 dark:bg-[#0b1b2b]/70 border-t border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-[1180px] mx-auto px-6">
          <WhatsAppCtaBanner
            title="Have a project to share?"
            subtitle="Let’s discuss what you’re building or improving."
            buttonLabel="Start on WhatsApp"
          />
        </div>
      </section>
    </>
  );
}

export function ProcessPage({ onNavigate }: NavProps) {
  return (
    <>
      <PageHero
        crumbLabel="Process"
        kicker="How we work"
        title="A clear path from idea to launch."
        lead="We listen first, shape the plan together, and keep you involved as the product takes form."
        onNavigate={onNavigate}
      />

      <section className="py-16 bg-white/78 dark:bg-[#07131f]/72">
        <div className="max-w-[1180px] mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS_STEPS.map((step) => (
              <article
                key={step.num}
                className="bg-white dark:bg-[#0d2033] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="text-xs font-bold uppercase tracking-[0.08em] text-[#0f766e] dark:text-[#5eead4] tabular-nums mb-2">
                    {step.num}. {step.phase}
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#0f2942] dark:text-white mb-2">
                    {step.title}
                  </h2>
                  <p className="text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
                    {step.detailDescription}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 text-xs text-[#64748b] dark:text-slate-400">
                  {step.touchpoint}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-6 items-center">
            <div className="bg-[#f8fafc] dark:bg-[#0d2033] border border-slate-200 dark:border-slate-800 rounded-2xl p-7">
              <h3 className="font-display text-lg font-bold text-[#0f2942] dark:text-white mb-2">
                How long does a project take?
              </h3>
              <p className="text-sm md:text-base text-[#475569] dark:text-slate-300 leading-relaxed">
                Some projects may take around a week; timing depends on scope and requirements. We will agree on a realistic timeline before work starts.
              </p>
            </div>

            <StudioVideoFrame
              video={STUDIO_VIDEOS[3]}
              compact
              className="aspect-video w-full"
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#f8fafc]/76 dark:bg-[#0b1b2b]/70 border-t border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-[1180px] mx-auto px-6">
          <WhatsAppCtaBanner
            title="Every project starts with a conversation."
            subtitle="Tell us what you have in mind, and we’ll map out the next step."
            buttonLabel="Get in touch"
            href="/contact"
            onInternalClick={() => onNavigate('contact')}
          />
        </div>
      </section>
    </>
  );
}

export function AboutPage({ onNavigate }: NavProps) {
  return (
    <>
      <PageHero
        crumbLabel="About"
        kicker="About Muklein"
        title="We turn ideas into digital solutions."
        lead="Muklein Digital Labs Limited is a Uganda-based technology company focused on building software around real needs."
        onNavigate={onNavigate}
      />

      <section className="py-16 bg-white/78 dark:bg-[#07131f]/72">
        <div className="max-w-[1180px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-10">
          <aside>
            <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#0f766e] dark:text-[#5eead4] mb-3">
              Our purpose
            </p>
            <div className="bg-[#f8fafc] dark:bg-[#0d2033] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
              <BrandMark className="w-28 h-28 ring-1 ring-slate-200 dark:ring-slate-700 shadow-sm" />
              <div>
                <h2 className="font-display text-xl font-bold text-[#0f2942] dark:text-white mb-2">
                  Ideas into digital products.
                </h2>
                <p className="text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
                  We exist to help people move from an idea to a digital solution that works for them.
                </p>
              </div>
            </div>
          </aside>

          <div className="space-y-6">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-[#0f2942] dark:text-white mb-3">
                Technology should make things clearer.
              </h2>
              <p className="text-base text-[#475569] dark:text-slate-300 leading-relaxed mb-4">
                Our work starts with understanding what a person or organization needs. We help shape that need into a practical plan, then design and build the software, applications, automation, or systems that fit.
              </p>
              <p className="text-base text-[#475569] dark:text-slate-300 leading-relaxed">
                We are based in Uganda and aim to grow our reach beyond it. Our focus is thoughtful work and a direct partnership with each client.
              </p>
            </div>

            <div>
              <h2 className="font-display text-2xl font-extrabold text-[#0f2942] dark:text-white mb-3">
                How we think
              </h2>
              <p className="text-base text-[#475569] dark:text-slate-300 leading-relaxed">
                We value clear communication, useful design, careful engineering, and solutions built for the people who will use them.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#f8fafc]/76 dark:bg-[#0b1b2b]/70 border-y border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-[1180px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#0f766e] dark:text-[#5eead4] mb-2">
                Founders
              </p>
              <h2 className="font-display text-3xl font-extrabold text-[#0f2942] dark:text-white tracking-tight">
                The people behind Muklein.
              </h2>
            </div>
            <p className="text-sm text-[#475569] dark:text-slate-300">
              Founder photos and biographies can be added when they are ready.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {FOUNDERS.map((founder) => (
              <article
                key={founder.name}
                className="bg-white dark:bg-[#0d2033] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex items-center gap-4"
              >
                <div
                  className="w-14 h-14 rounded-xl bg-[#0f2942] dark:bg-[#14b8a6] text-white dark:text-[#042f2e] font-display font-extrabold text-lg flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  {founder.initials}
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#0f2942] dark:text-white">
                    {founder.name}
                  </h3>
                  <p className="text-sm text-[#475569] dark:text-slate-300">
                    {founder.role}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white/78 dark:bg-[#07131f]/72">
        <div className="max-w-[1180px] mx-auto px-6">
          <WhatsAppCtaBanner
            title="Have an idea in mind?"
            subtitle="Tell us what you’re trying to make. We’ll take it from there together."
            buttonLabel="Start on WhatsApp"
          />
        </div>
      </section>
    </>
  );
}

export function InsightsPage({ onNavigate }: NavProps) {
  return (
    <>
      <PageHero
        crumbLabel="Insights"
        kicker="Insights from Muklein"
        title="Ideas for what comes next."
        lead="Practical thoughts on software, automation, and turning ideas into digital solutions. Our first articles are in preparation."
        onNavigate={onNavigate}
      />

      <section className="py-16 bg-white/78 dark:bg-[#07131f]/72">
        <div className="max-w-[1180px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#0f766e] dark:text-[#5eead4] mb-2">
                Coming soon
              </p>
              <h2 className="font-display text-3xl font-extrabold text-[#0f2942] dark:text-white tracking-tight">
                Topics we’re preparing.
              </h2>
            </div>
            <p className="text-sm md:text-base text-[#475569] dark:text-slate-300 max-w-md">
              We’re gathering useful lessons and clear guidance from the work we do. New articles will appear here as they’re ready.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PLANNED_INSIGHTS.map((topic, index) => (
              <article
                key={topic.title}
                className="bg-white dark:bg-[#0d2033] border border-slate-200 dark:border-slate-800 rounded-2xl p-6"
              >
                <div className="text-xs font-semibold text-[#0f766e] dark:text-[#5eead4] mb-2">
                  {topic.tag}
                </div>
                <h3 className="font-display text-lg font-bold text-[#0f2942] dark:text-white mb-2">
                  <span className="tabular-nums text-[#64748b] dark:text-slate-400 mr-1.5">
                    0{index + 1}.
                  </span>
                  {topic.title}
                </h3>
                <p className="text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
                  {topic.summary}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#f8fafc]/76 dark:bg-[#0b1b2b]/70 border-t border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-[1180px] mx-auto px-6">
          <WhatsAppCtaBanner
            title="Have a topic in mind?"
            subtitle="Tell us what you’d like to learn about or what you’re planning to build."
            buttonLabel="Suggest a topic"
          />
        </div>
      </section>
    </>
  );
}

export function FaqsPage({ onNavigate }: NavProps) {
  return (
    <>
      <PageHero
        crumbLabel="FAQs"
        kicker="Questions, answered"
        title="A few useful answers."
        lead="The basics about what we do, how projects begin, and how to reach us."
        onNavigate={onNavigate}
      />

      <section className="py-16 bg-white/78 dark:bg-[#07131f]/72">
        <div className="max-w-[1180px] mx-auto px-6">
          <div className="max-w-3xl space-y-3">
            {FAQS.map((item) => (
              <details
                key={item.q}
                className="group bg-white dark:bg-[#0d2033] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 open:bg-[#f8fafc] dark:open:bg-[#0b1b2b] transition-colors"
              >
                <summary className="cursor-pointer font-display font-bold text-[#0f2942] dark:text-white text-base list-none flex items-center justify-between gap-4">
                  <span>{item.q}</span>
                  <span
                    className="text-[#0f766e] dark:text-[#5eead4] font-bold text-lg leading-none group-open:rotate-45 transition-transform duration-150"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm md:text-base text-[#475569] dark:text-slate-300 leading-relaxed">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#f8fafc]/76 dark:bg-[#0b1b2b]/70 border-t border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-[1180px] mx-auto px-6">
          <WhatsAppCtaBanner
            title="Still have a question?"
            subtitle="Talk to the Muklein team directly."
            buttonLabel="Ask on WhatsApp"
          />
        </div>
      </section>
    </>
  );
}

const SERVICE_OPTIONS = [
  'Website or application',
  'Custom software',
  'Business system',
  'AI or automation',
  'Cloud or IT support',
  'Something else',
];

const TIMELINE_OPTIONS = [
  '~1 week sprint',
  '2–4 weeks',
  'Flexible / Ongoing',
];

export function ContactPage({ onNavigate }: NavProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('');
  const [timeline, setTimeline] = useState('Flexible / Ongoing');
  const [selectedLineId, setSelectedLineId] = useState(
    CONTACT_INFO.whatsappLines[0].id
  );
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const selectedLine =
    CONTACT_INFO.whatsappLines.find((line) => line.id === selectedLineId) ??
    CONTACT_INFO.whatsappLines[0];

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setCopied(false);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!service) {
      setError('Please choose a service you are interested in.');
      return;
    }
    if (trimmedMessage.length < 6) {
      setError('Please share a few details about your idea.');
      return;
    }

    setError(null);
    const formatted = [
      'Hello Muklein Digital Labs,',
      '',
      `Name: ${trimmedName}`,
      `Email: ${trimmedEmail}`,
      `Service: ${service}`,
      `Timeline: ${timeline}`,
      `Details: ${trimmedMessage}`,
    ].join('\n');

    setPreparedMessage(formatted);
  };

  const whatsappUrl = preparedMessage
    ? `${selectedLine.whatsappHref}?text=${encodeURIComponent(preparedMessage)}`
    : selectedLine.whatsappHref;

  const emailUrl = preparedMessage
    ? `${CONTACT_INFO.emailHref}?subject=${encodeURIComponent(
        `Project enquiry: ${service || 'Digital product'}`
      )}&body=${encodeURIComponent(preparedMessage)}`
    : CONTACT_INFO.emailHref;

  const handleCopy = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <PageHero
        crumbLabel="Contact"
        kicker="Get in touch"
        title="Let’s talk about your idea."
        lead="Tell us what you are hoping to build or improve. The quickest way to reach the team is by WhatsApp or phone."
        onNavigate={onNavigate}
      />

      <section className="py-16 bg-white/78 dark:bg-[#07131f]/72">
        <div className="max-w-[1180px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-[0.88fr_1.12fr] gap-10 items-start">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#0f766e] dark:text-[#5eead4] mb-2">
              Start a conversation
            </p>
            <h2 className="font-display text-3xl font-extrabold text-[#0f2942] dark:text-white tracking-tight mb-3">
              We’re here to listen.
            </h2>
            <p className="text-sm md:text-base text-[#475569] dark:text-slate-300 leading-relaxed">
              Share a few details and continue the conversation on WhatsApp. You can also call or email us directly.
            </p>

            <div className="mt-6 space-y-3">
              {CONTACT_INFO.whatsappLines.map((line) => (
                <div
                  key={line.id}
                  className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-[#f8fafc] dark:bg-[#0d2033] border border-slate-200 dark:border-slate-800"
                >
                  <a
                    href={line.phoneHref}
                    className="flex items-center gap-4 group"
                  >
                    <span className="w-10 h-10 rounded-lg bg-white dark:bg-[#081624] border border-slate-200 dark:border-slate-700 flex items-center justify-center text-[#0f2942] dark:text-[#5eead4] shrink-0">
                      <Phone className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span>
                      <strong className="block text-sm font-bold text-[#0f2942] dark:text-white group-hover:underline">
                        {line.label}
                      </strong>
                      <span className="text-sm text-[#475569] dark:text-slate-300 tabular-nums">
                        {line.display}
                      </span>
                    </span>
                  </a>

                  <a
                    href={line.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg bg-white dark:bg-[#081624] border border-slate-200 dark:border-slate-700 text-xs font-semibold text-[#0f766e] dark:text-[#5eead4] hover:border-slate-300 dark:hover:border-slate-600 transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>WhatsApp</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              ))}

              <a
                href={CONTACT_INFO.emailHref}
                className="flex items-center gap-4 p-4 rounded-xl bg-[#f8fafc] dark:bg-[#0d2033] border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
              >
                <span className="w-10 h-10 rounded-lg bg-white dark:bg-[#081624] border border-slate-200 dark:border-slate-700 flex items-center justify-center text-[#0f2942] dark:text-[#5eead4] shrink-0">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </span>
                <span>
                  <strong className="block text-sm font-bold text-[#0f2942] dark:text-white">
                    Email
                  </strong>
                  <span className="text-sm text-[#475569] dark:text-slate-300 break-all">
                    {CONTACT_INFO.email}
                  </span>
                </span>
              </a>
            </div>

            <p className="mt-4 text-xs font-medium text-[#475569] dark:text-slate-300">
              We aim to respond to enquiries within 24 hours.
            </p>
          </div>

          <div className="bg-white dark:bg-[#0d2033] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-8">
            <h2 className="font-display text-2xl font-extrabold text-[#0f2942] dark:text-white mb-1">
              Tell us a little about it
            </h2>
            <p className="text-sm text-[#475569] dark:text-slate-300 mb-6">
              Preparing this form builds your WhatsApp message ready to send. Nothing is stored on this website.
            </p>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-bold text-[#0f2942] dark:text-slate-200 mb-1.5"
                  >
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-sm text-[#0f2942] dark:text-white bg-white dark:bg-[#081624]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-bold text-[#0f2942] dark:text-slate-200 mb-1.5"
                  >
                    Email address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-sm text-[#0f2942] dark:text-white bg-white dark:bg-[#081624]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-service"
                  className="block text-xs font-bold text-[#0f2942] dark:text-slate-200 mb-1.5"
                >
                  What are you interested in?
                </label>
                <select
                  id="contact-service"
                  name="service"
                  required
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-sm text-[#0f2942] dark:text-white bg-white dark:bg-[#081624]"
                >
                  <option value="" disabled>
                    Choose a service
                  </option>
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="block text-xs font-bold text-[#0f2942] dark:text-slate-200 mb-1.5">
                  Target timeline
                </span>
                <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 dark:bg-[#081624] border border-slate-200/60 dark:border-slate-800 rounded-lg">
                  {TIMELINE_OPTIONS.map((opt) => {
                    const active = timeline === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setTimeline(opt)}
                        className={`min-h-[36px] px-2 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                          active
                            ? 'bg-white dark:bg-[#14b8a6] text-[#0f2942] dark:text-[#042f2e] shadow-sm'
                            : 'text-[#475569] dark:text-slate-300 hover:text-[#0f2942] dark:hover:text-white'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-bold text-[#0f2942] dark:text-slate-200 mb-1.5"
                >
                  A few details about your idea
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-sm text-[#0f2942] dark:text-white bg-white dark:bg-[#081624]"
                />
              </div>

              <div>
                <span className="block text-xs font-bold text-[#0f2942] dark:text-slate-200 mb-1.5">
                  Send to WhatsApp number
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 p-1 bg-slate-100 dark:bg-[#081624] border border-slate-200/60 dark:border-slate-800 rounded-lg">
                  {CONTACT_INFO.whatsappLines.map((line) => {
                    const active = selectedLineId === line.id;
                    return (
                      <button
                        key={line.id}
                        type="button"
                        onClick={() => setSelectedLineId(line.id)}
                        className={`min-h-[36px] px-3 py-1.5 rounded-md text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                          active
                            ? 'bg-white dark:bg-[#14b8a6] text-[#0f2942] dark:text-[#042f2e] shadow-sm'
                            : 'text-[#475569] dark:text-slate-300 hover:text-[#0f2942] dark:hover:text-white'
                        }`}
                      >
                        {line.display}
                      </button>
                    );
                  })}
                </div>
              </div>

              {error && (
                <div
                  role="alert"
                  className="flex items-center gap-2 p-3 rounded-lg bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 text-xs font-medium text-red-900 dark:text-red-200"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#0f2942] dark:bg-[#14b8a6] text-white dark:text-[#042f2e] text-sm font-semibold dark:font-bold hover:bg-[#091a2b] dark:hover:bg-[#2dd4bf] transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Prepare WhatsApp Message</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <p className="text-xs text-[#475569] dark:text-slate-300">
                Your details will be placed in a WhatsApp message to{' '}
                <span className="tabular-nums font-medium">{selectedLine.display}</span>. You choose whether to send it.
              </p>
            </form>

            {preparedMessage && (
              <div
                role="status"
                className="mt-6 p-5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-3"
              >
                <div className="flex items-center gap-2 text-sm font-bold text-emerald-950 dark:text-emerald-200">
                  <Check
                    className="w-4 h-4 text-emerald-700 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                  <span>WhatsApp message ready to send</span>
                </div>
                <pre className="text-xs text-slate-700 dark:text-slate-200 bg-white dark:bg-[#081624] border border-emerald-200 dark:border-emerald-800/80 rounded-lg p-3 whitespace-pre-wrap font-sans">
                  {preparedMessage}
                </pre>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[40px] px-4 py-2 rounded-lg bg-[#0f2942] dark:bg-[#14b8a6] text-white dark:text-[#042f2e] text-xs font-semibold dark:font-bold hover:bg-[#091a2b] dark:hover:bg-[#2dd4bf] transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Send to {selectedLine.display}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={emailUrl}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-2 rounded-lg bg-white dark:bg-[#081624] border border-slate-300 dark:border-slate-700 text-[#0f2942] dark:text-white text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#0f766e] dark:text-[#5eead4]" aria-hidden="true" />
                    <span>Send via Email</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-2 rounded-lg bg-white dark:bg-[#081624] border border-slate-300 dark:border-slate-700 text-[#0f2942] dark:text-white text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{copied ? 'Copied' : 'Copy Message'}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export function PrivacyPage({ onNavigate }: NavProps) {
  return (
    <>
      <PageHero
        crumbLabel="Privacy"
        kicker="Privacy"
        title="Your information deserves care."
        lead="This policy explains the information handled when you browse this website or choose to contact Muklein Digital Labs."
        onNavigate={onNavigate}
      />

      <section className="py-16 bg-white/78 dark:bg-[#07131f]/72">
        <div className="max-w-[850px] mx-auto px-6 space-y-6 text-[#475569] dark:text-slate-300 text-base leading-relaxed">
          <div className="p-4 rounded-xl bg-[#f8fafc] dark:bg-[#0d2033] border border-slate-200 dark:border-slate-800 text-xs text-[#475569] dark:text-slate-300">
            Website privacy notice · Last updated: 30 November 2026. This notice describes the website implementation supplied for review. It should be checked again whenever analytics, cookies, hosting integrations, or data-collection features are added.
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#0f2942] dark:text-white mb-2">
              1. Information you provide
            </h2>
            <p>
              The Contact page asks for your name, email address, service interest, and project message. In this website implementation, these details are used to prepare a message addressed to Muklein Digital Labs through WhatsApp. The website does not submit the form to its own application server or maintain a website contact database.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#0f2942] dark:text-white mb-2">
              2. WhatsApp and other external services
            </h2>
            <p>
              If you choose to open and send the prepared message, the information is handled by WhatsApp and its service providers under their own terms and privacy practices. This website also links to telephone and email services. Review the relevant provider policies before sharing information through those services.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#0f2942] dark:text-white mb-2">
              3. Cookies and analytics
            </h2>
            <p>
              No analytics or advertising tracker is included in the supplied website source. The website&apos;s hosting provider may process technical information such as connection logs for security and service delivery. Confirm the actual hosting provider&apos;s logging and cookie practices before publication.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#0f2942] dark:text-white mb-2">
              4. How to contact us
            </h2>
            <p>
              For questions about this website privacy notice or information you have chosen to send to us, contact{' '}
              <a
                href={CONTACT_INFO.emailHref}
                className="inline-flex items-center gap-1 text-[#0f766e] dark:text-[#5eead4] font-semibold hover:underline"
              >
                <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{CONTACT_INFO.email}</span>
              </a>{' '}
              or call / WhatsApp{' '}
              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center gap-1 text-[#0f766e] dark:text-[#5eead4] font-semibold hover:underline tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{CONTACT_INFO.phoneDisplay}</span>
              </a>{' '}
              or{' '}
              <a
                href={CONTACT_INFO.secondaryPhoneHref}
                className="inline-flex items-center gap-1 text-[#0f766e] dark:text-[#5eead4] font-semibold hover:underline tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{CONTACT_INFO.secondaryPhoneDisplay}</span>
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#0f2942] dark:text-white mb-2">
              5. Changes to this notice
            </h2>
            <p className="mb-4">
              We may update this notice when the website or its data practices change. The latest revision date will be shown at the top of this page.
            </p>
            <p>
              <strong className="text-[#0f2942] dark:text-white">Important:</strong> This website notice is not a substitute for a legal review of the company&apos;s full data-protection obligations. Confirm the actual hosting, operational data handling, retention practices, and applicable legal requirements before launch.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export function TermsPage({ onNavigate }: NavProps) {
  return (
    <>
      <PageHero
        crumbLabel="Terms"
        kicker="Website terms"
        title="Clear expectations matter."
        lead="These terms cover use of the Muklein Digital Labs website. A separate written agreement governs any paid project or service."
        onNavigate={onNavigate}
      />

      <section className="py-16 bg-white/78 dark:bg-[#07131f]/72">
        <div className="max-w-[850px] mx-auto px-6 space-y-6 text-[#475569] dark:text-slate-300 text-base leading-relaxed">
          <div className="p-4 rounded-xl bg-[#f8fafc] dark:bg-[#0d2033] border border-slate-200 dark:border-slate-800 text-xs text-[#475569] dark:text-slate-300">
            Website terms · Last updated: 30 November 2026. Have these terms reviewed against the company&apos;s actual operations and applicable law before relying on them as a formal legal document.
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#0f2942] dark:text-white mb-2">
              1. Website information
            </h2>
            <p>
              This website provides general information about Muklein Digital Labs Limited, its areas of work, and ways to make an enquiry. Service descriptions are introductory and do not by themselves constitute a binding offer, quotation, warranty, or commitment to deliver a particular result.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#0f2942] dark:text-white mb-2">
              2. Project and service agreements
            </h2>
            <p>
              Before work begins, the client and Muklein should agree in writing on the project scope, deliverables, fees, payment milestones, timeline, revisions, acceptance criteria, intellectual property arrangements, third-party costs, hosting, maintenance, support, and any cancellation or refund terms that apply. The signed or otherwise accepted project agreement takes precedence over general website descriptions where the two differ.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#0f2942] dark:text-white mb-2">
              3. Website content and intellectual property
            </h2>
            <p>
              Unless a page or item states otherwise, website text, visual identity, and original design materials are presented as Muklein Digital Labs content. Do not copy, republish, or commercially reuse them without permission. Third-party names and services remain the property of their respective owners.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#0f2942] dark:text-white mb-2">
              4. External links
            </h2>
            <p>
              This website may link to third-party services, including WhatsApp, email, and telephone services. Muklein does not control those external services or their content, terms, availability, or privacy practices.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#0f2942] dark:text-white mb-2">
              5. Website availability and accuracy
            </h2>
            <p>
              We aim to keep website information useful and current, but content may change and uninterrupted availability is not guaranteed. Contact us to confirm current service availability, pricing, and project details before making a decision.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#0f2942] dark:text-white mb-2">
              6. Contact
            </h2>
            <p className="mb-4">
              Questions about these website terms can be sent to{' '}
              <a
                href={CONTACT_INFO.emailHref}
                className="inline-flex items-center gap-1 text-[#0f766e] dark:text-[#5eead4] font-semibold hover:underline"
              >
                <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{CONTACT_INFO.email}</span>
              </a>{' '}
              or discussed by calling / messaging{' '}
              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center gap-1 text-[#0f766e] dark:text-[#5eead4] font-semibold hover:underline tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{CONTACT_INFO.phoneDisplay}</span>
              </a>{' '}
              or{' '}
              <a
                href={CONTACT_INFO.secondaryPhoneHref}
                className="inline-flex items-center gap-1 text-[#0f766e] dark:text-[#5eead4] font-semibold hover:underline tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{CONTACT_INFO.secondaryPhoneDisplay}</span>
              </a>
              .
            </p>
            <p>
              <strong className="text-[#0f2942] dark:text-white">Important:</strong> These general website terms do not replace a project contract or legal advice. Confirm governing-law, dispute-resolution, liability, warranty, and other required clauses with a qualified adviser before formal adoption.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export function NotFoundPage({ onNavigate }: NavProps) {
  return (
    <PageHero
      kicker="404 · Page not found"
      title="This page isn’t here."
      lead="The address may have changed or the page may have been moved. Return to the homepage or contact our team."
      onNavigate={onNavigate}
      actions={
        <>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg bg-[#0f2942] dark:bg-[#14b8a6] text-white dark:text-[#042f2e] text-sm font-semibold dark:font-bold hover:bg-[#091a2b] dark:hover:bg-[#2dd4bf] transition-colors"
          >
            Back to homepage
          </a>
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('contact');
            }}
            className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg bg-white dark:bg-[#0d2033] text-[#0f2942] dark:text-white border border-slate-200 dark:border-slate-700 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            Contact us
          </a>
        </>
      }
    />
  );
}
