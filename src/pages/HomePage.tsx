import { useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Box,
  Check,
  Film,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  CONTACT_INFO,
  FOUNDERS,
  PROCESS_STEPS,
  PROJECTS,
  RouteKey,
  SERVICES,
  STUDIO_STAGES,
  STUDIO_VIDEOS,
} from '../data/siteContent';
import { BrandMark } from '../components/BrandMark';
import {
  FounderCard,
  ProjectPreviewCard,
  ServiceIcon,
  WhatsAppCtaBanner,
} from '../components/SharedBlocks';
import {
  StudioReelSection,
  StudioVideoFrame,
} from '../components/StudioVideoShowcase';
import {
  CameraPresetKey,
  MukleinSceneCanvas,
  ThemeMode,
} from '../three/MukleinSceneCanvas';

interface HomePageProps {
  theme: ThemeMode;
  onNavigate: (route: RouteKey) => void;
}

export function HomePage({ theme, onNavigate }: HomePageProps) {
  const [activeStageId, setActiveStageId] = useState<CameraPresetKey>('plan');
  const [activeStepNum, setActiveStepNum] = useState<string>('01');
  const [heroMediaMode, setHeroMediaMode] = useState<'3d' | 'video'>('3d');

  const activeStage =
    STUDIO_STAGES.find((stage) => stage.id === activeStageId) ?? STUDIO_STAGES[0];
  const activeStep =
    PROCESS_STEPS.find((step) => step.num === activeStepNum) ?? PROCESS_STEPS[0];

  return (
    <>
      {/* 1. Three.js Interactive Hero Section */}
      <section className="relative overflow-hidden bg-[#f8fafc]/70 dark:bg-[#081624]/60 text-[#0f2942] dark:text-white border-b border-slate-200/80 dark:border-slate-800/80 py-14 lg:py-20 transition-colors duration-200">
        <div
          className="absolute inset-0 bg-architectural-grid opacity-55 dark:opacity-15 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_72%_40%,rgba(20,184,166,0.12),transparent_55%)] pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative max-w-[1180px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-[0.92fr_1.08fr] gap-10 lg:gap-12 items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.09em] text-[#0f766e] dark:text-[#5eead4] mb-4">
              Digital products, thoughtfully built
            </p>
            <h1 className="font-display font-extrabold text-[clamp(2.5rem,4.4vw,3.85rem)] leading-[1.06] tracking-[-0.03em] text-[#0f2942] dark:text-white">
              Ideas into{' '}
              <span className="text-[#0f766e] dark:text-[#2dd4bf]">
                digital products.
              </span>
            </h1>
            <p className="mt-5 text-base md:text-lg text-[#475569] dark:text-slate-300 leading-relaxed max-w-[52ch] dark:tracking-[0.005em]">
              We design and develop websites, mobile applications, business software, IT solutions, and practical automation for organizations and growing businesses in Uganda and beyond.
            </p>

            {/* Stage Sync Summary */}
            <div className="mt-6 p-4 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 max-w-lg">
              <div className="text-xs font-bold text-[#0f766e] dark:text-[#5eead4]">
                {activeStage.label} · {activeStage.headline}
              </div>
              <p className="mt-1 text-xs sm:text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
                {activeStage.summary}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#0f2942] dark:bg-[#14b8a6] text-white dark:text-[#042f2e] text-sm font-bold hover:bg-[#091a2b] dark:hover:bg-[#2dd4bf] transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Tell us your idea</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="/services"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('services');
                }}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-white dark:bg-white/10 text-[#0f2942] dark:text-white border border-slate-200 dark:border-white/15 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-white/15 transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore our services</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-[#475569] dark:text-slate-300">
              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 hover:text-[#0f2942] dark:hover:text-white transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#0f766e] dark:text-[#5eead4] shrink-0" aria-hidden="true" />
                <span>{CONTACT_INFO.phoneDisplay}</span>
              </a>
              <a
                href={CONTACT_INFO.secondaryPhoneHref}
                className="inline-flex items-center gap-1.5 hover:text-[#0f2942] dark:hover:text-white transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#0f766e] dark:text-[#5eead4] shrink-0" aria-hidden="true" />
                <span>{CONTACT_INFO.secondaryPhoneDisplay}</span>
              </a>
              <a
                href={CONTACT_INFO.emailHref}
                className="inline-flex items-center gap-1.5 hover:text-[#0f2942] dark:hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#0f766e] dark:text-[#5eead4] shrink-0" aria-hidden="true" />
                <span>{CONTACT_INFO.email}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Three.js WebGL Viewport & Hero Studio Film */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div
                role="tablist"
                aria-label="Hero media view"
                className="inline-flex items-center gap-1 p-1 rounded-lg bg-white dark:bg-[#0d2033] border border-slate-200 dark:border-slate-800 shadow-sm"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={heroMediaMode === '3d'}
                  onClick={() => setHeroMediaMode('3d')}
                  className={`inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    heroMediaMode === '3d'
                      ? 'bg-[#0f2942] dark:bg-[#14b8a6] text-white dark:text-[#042f2e]'
                      : 'text-[#475569] dark:text-slate-300 hover:text-[#0f2942] dark:hover:text-white'
                  }`}
                >
                  <Box className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Interactive 3D</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={heroMediaMode === 'video'}
                  onClick={() => setHeroMediaMode('video')}
                  className={`inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    heroMediaMode === 'video'
                      ? 'bg-[#0f2942] dark:bg-[#14b8a6] text-white dark:text-[#042f2e]'
                      : 'text-[#475569] dark:text-slate-300 hover:text-[#0f2942] dark:hover:text-white'
                  }`}
                >
                  <Film className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Studio Film</span>
                </button>
              </div>
              <span className="text-[11px] font-semibold text-[#475569] dark:text-slate-300 hidden sm:inline">
                {heroMediaMode === '3d'
                  ? 'Real-time WebGL architecture'
                  : 'Muklein workspace assembly'}
              </span>
            </div>

            <div className="relative w-full h-[480px] sm:h-[520px] lg:h-[560px]">
              <div
                className={`absolute inset-0 transition-opacity duration-200 ${
                  heroMediaMode === '3d'
                    ? 'opacity-100 pointer-events-auto z-10'
                    : 'opacity-0 pointer-events-none z-0'
                }`}
                aria-hidden={heroMediaMode !== '3d'}
              >
                <MukleinSceneCanvas
                  theme={theme}
                  active={heroMediaMode === '3d'}
                  activePreset={activeStageId}
                  onPresetChange={setActiveStageId}
                  onExploreServices={() => onNavigate('services')}
                />
              </div>

              {heroMediaMode === 'video' && (
                <div className="absolute inset-0 z-20">
                  <StudioVideoFrame
                    video={STUDIO_VIDEOS[3]}
                    className="w-full h-full shadow-sm"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Regional Trust Strip */}
      <div className="bg-white/82 dark:bg-[#07131f]/74 border-b border-slate-200/80 dark:border-slate-800/80 py-5">
        <div className="max-w-[1180px] mx-auto px-6 flex flex-wrap items-center justify-between gap-4 text-xs font-semibold text-[#475569] dark:text-slate-300">
          <span className="text-[#0f2942] dark:text-white">
            Muklein Digital Labs Limited · Based in Uganda
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <span>Custom Software</span>
            <span aria-hidden="true">·</span>
            <span>Business Systems</span>
            <span aria-hidden="true">·</span>
            <span>AI Automation</span>
            <span aria-hidden="true">·</span>
            <span>Cloud &amp; IT</span>
          </div>
        </div>
      </div>

      {/* 3. Asymmetric Bento Capabilities Grid */}
      <section className="py-16 lg:py-24 bg-white/78 dark:bg-[#07131f]/70">
        <div className="max-w-[1180px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#0f766e] dark:text-[#5eead4] mb-2">
                What we do
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight text-[#0f2942] dark:text-white">
                Technology that solves real needs.
              </h2>
            </div>
            <p className="text-sm md:text-base text-[#475569] dark:text-slate-300 max-w-md">
              We work with you to understand the idea, shape the right solution, and build digital tools that are clear and useful.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {SERVICES.map((service, index) => {
              const isWide = index === 0 || index === 3;
              const isDarkCard = index === 3;
              return (
                <article
                  key={service.id}
                  className={`${
                    isWide ? 'lg:col-span-7' : 'lg:col-span-5'
                  } ${
                    isDarkCard
                      ? 'bg-[#0f2942] dark:bg-[#0e2a45] text-white border-[#0f2942] dark:border-slate-700'
                      : index === 0
                      ? 'bg-[#f8fafc] dark:bg-[#0d2033] border-slate-200 dark:border-slate-800'
                      : 'bg-white dark:bg-[#0b1b2b] border-slate-200 dark:border-slate-800'
                  } border rounded-2xl p-7 flex flex-col justify-between gap-6`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          isDarkCard
                            ? 'bg-white/10 text-[#5eead4] border border-white/15'
                            : 'bg-white dark:bg-[#081624] text-[#0f2942] dark:text-[#5eead4] border border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        <ServiceIcon icon={service.icon} />
                      </div>
                      <span
                        className={`text-xs font-bold tabular-nums ${
                          isDarkCard
                            ? 'text-[#5eead4]'
                            : 'text-[#0f766e] dark:text-[#5eead4]'
                        }`}
                      >
                        {service.number}
                      </span>
                    </div>

                    <h3
                      className={`font-display text-xl font-bold tracking-tight mb-2.5 ${
                        isDarkCard ? 'text-white' : 'text-[#0f2942] dark:text-white'
                      }`}
                    >
                      {service.title}
                    </h3>
                    <p
                      className={`text-sm md:text-base leading-relaxed ${
                        isDarkCard ? 'text-slate-300' : 'text-[#475569] dark:text-slate-300'
                      }`}
                    >
                      {service.homeSummary}
                    </p>
                  </div>

                  <div
                    className={`pt-4 border-t text-xs font-medium flex flex-wrap items-center gap-x-3 gap-y-1 ${
                      isDarkCard
                        ? 'border-white/15 text-slate-300'
                        : 'border-slate-200/80 dark:border-slate-800 text-[#475569] dark:text-slate-300'
                    }`}
                  >
                    {service.capabilities.map((cap, capIdx) => (
                      <span key={cap} className="inline-flex items-center gap-3">
                        {capIdx > 0 && <span aria-hidden="true">·</span>}
                        <span>{cap}</span>
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-8">
            <a
              href="/services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('services');
              }}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0f766e] dark:text-[#5eead4] hover:underline"
            >
              <span>See all services</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 4. Why Muklein Split */}
      <section className="py-16 lg:py-24 bg-[#f8fafc]/76 dark:bg-[#0b1b2b]/70 border-y border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-[1180px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 items-stretch">
          <div className="flex flex-col justify-center">
            <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#0f766e] dark:text-[#5eead4] mb-2">
              Why Muklein
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight text-[#0f2942] dark:text-white">
              Start with the idea. Build with purpose.
            </h2>
            <p className="mt-4 text-base text-[#475569] dark:text-slate-300 leading-relaxed max-w-xl">
              We believe good technology begins with listening. Our team helps turn a need into a clear plan, then builds and refines a solution around it.
            </p>

            <ul className="mt-6 space-y-3.5">
              {[
                'We work from your goals and the way your team operates.',
                'We plan, organize, build, debug, and deploy with you.',
                'We keep the conversation direct and make it easy to get started.',
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm md:text-base text-[#334155] dark:text-slate-200"
                >
                  <span className="mt-0.5 w-5 h-5 rounded-md bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 text-[#0f766e] dark:text-[#5eead4] flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <a
                href="/about"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('about');
                }}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-white dark:bg-[#0d2033] text-[#0f2942] dark:text-white border border-slate-200 dark:border-slate-700 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                <span>Meet Muklein</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="relative overflow-hidden bg-[#0f2942] dark:bg-[#081624] border border-[#0f2942] dark:border-slate-800 text-white rounded-2xl p-8 md:p-10 flex flex-col justify-between">
            <div
              className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-[#14b8a6]/15 blur-2xl pointer-events-none"
              aria-hidden="true"
            />
            <div className="relative flex flex-col sm:flex-row sm:items-center gap-6">
              <BrandMark className="w-24 h-24 ring-2 ring-[#14b8a6]/40 shadow-lg" />
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.08em] text-[#5eead4] mb-2">
                  Direct Partnership
                </div>
                <strong className="font-display text-2xl md:text-3xl font-extrabold tracking-tight text-white block">
                  Ideas to Solutions
                </strong>
                <p className="mt-2.5 text-sm md:text-base text-slate-300 leading-relaxed">
                  Practical technology, shaped around the people and organizations who rely on it every day.
                </p>
              </div>
            </div>

            <div className="relative mt-8 pt-6 border-t border-white/15 grid grid-cols-2 gap-4 text-xs">
              <div>
                <div className="text-slate-400">Response Target</div>
                <div className="mt-1 font-display font-bold text-base text-white tabular-nums">
                  Within 24 hours
                </div>
              </div>
              <div>
                <div className="text-slate-400">Location</div>
                <div className="mt-1 font-display font-bold text-base text-white">
                  Uganda &amp; Beyond
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4A. Founders */}
      <section className="py-14 lg:py-16 bg-white/78 dark:bg-[#07131f]/70 border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-[1180px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#0f766e] dark:text-[#5eead4] mb-2">
                Founders
              </p>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#0f2942] dark:text-white">
                Led by builders who ship with you.
              </h2>
            </div>
            <a
              href="/about"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('about');
              }}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0f766e] dark:text-[#5eead4] hover:underline whitespace-nowrap shrink-0"
            >
              <span>About Muklein</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {FOUNDERS.map((founder) => (
              <FounderCard key={founder.id} founder={founder} compact />
            ))}
          </div>
        </div>
      </section>

      {/* 4B. Studio Video Showcase (All 4 MP4 Engineering Reels) */}
      <StudioReelSection />

      {/* 5. Selected Work */}
      <section className="py-16 lg:py-24 bg-white/78 dark:bg-[#07131f]/70">
        <div className="max-w-[1180px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#0f766e] dark:text-[#5eead4] mb-2">
                Selected work
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight text-[#0f2942] dark:text-white">
                Products shaped around real needs.
              </h2>
            </div>
            <p className="text-sm md:text-base text-[#475569] dark:text-slate-300 max-w-md">
              Selected product initiatives from our digital development work. Project status is shown transparently.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROJECTS.map((project) => (
              <ProjectPreviewCard
                key={project.id}
                project={project}
                description={project.homeDescription}
              />
            ))}
          </div>

          <div className="mt-8">
            <a
              href="/work"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('work');
              }}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-white dark:bg-[#0d2033] text-[#0f2942] dark:text-white border border-slate-200 dark:border-slate-700 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <span>Explore our work</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 6. Interactive Process Section */}
      <section className="py-16 lg:py-24 bg-[#f8fafc]/76 dark:bg-[#0b1b2b]/70 border-y border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-[1180px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#0f766e] dark:text-[#5eead4] mb-2">
                How we work
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight text-[#0f2942] dark:text-white">
                From spark to launch.
              </h2>
            </div>
            <p className="text-sm md:text-base text-[#475569] dark:text-slate-300 max-w-md">
              Select any stage below to see how we collaborate with you from initial conversation to release.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PROCESS_STEPS.map((step) => {
              const selected = step.num === activeStepNum;
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => setActiveStepNum(step.num)}
                  className={`text-left rounded-2xl p-6 border transition-colors duration-150 cursor-pointer ${
                    selected
                      ? 'bg-[#0f2942] dark:bg-[#0f2942] text-white border-[#0f2942] dark:border-[#2dd4bf]'
                      : 'bg-white dark:bg-[#0d2033] text-[#0f2942] dark:text-white border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div
                    className={`text-xs font-bold uppercase tracking-[0.08em] tabular-nums mb-2 ${
                      selected
                        ? 'text-[#5eead4]'
                        : 'text-[#0f766e] dark:text-[#5eead4]'
                    }`}
                  >
                    {step.num}. {step.phase}
                  </div>
                  <h3
                    className={`font-display text-lg font-bold mb-2 ${
                      selected ? 'text-white' : 'text-[#0f2942] dark:text-white'
                    }`}
                  >
                    {step.title}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed ${
                      selected
                        ? 'text-slate-300'
                        : 'text-[#475569] dark:text-slate-300'
                    }`}
                  >
                    {step.homeDescription}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="mt-5 p-5 rounded-xl bg-white dark:bg-[#0d2033] border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.08em] text-[#0f766e] dark:text-[#5eead4] tabular-nums">
                Stage {activeStep.num} Touchpoint
              </div>
              <div className="mt-1 text-sm font-semibold text-[#0f2942] dark:text-white">
                {activeStep.touchpoint}
              </div>
            </div>
            <a
              href="/process"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('process');
              }}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0f766e] dark:text-[#5eead4] hover:underline whitespace-nowrap shrink-0"
            >
              <span>Full process details</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 7. Bottom Conversion Banner */}
      <section className="py-16 lg:py-20 bg-white/78 dark:bg-[#07131f]/70">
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
