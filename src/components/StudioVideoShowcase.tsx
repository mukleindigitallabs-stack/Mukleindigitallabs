import React, { useEffect, useRef, useState } from 'react';
import { Film, Pause, Play } from 'lucide-react';
import { motion } from 'motion/react';
import { STUDIO_VIDEOS, StudioVideoItem } from '../data/siteContent';

interface StudioVideoFrameProps {
  video: StudioVideoItem;
  className?: string;
  compact?: boolean;
}

export function StudioVideoFrame({
  video,
  className = '',
  compact = false,
}: StudioVideoFrameProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [userPaused, setUserPaused] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    const vid = videoRef.current;
    if (!el || !vid) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) {
      vid.pause();
      setIsPlaying(false);
      return;
    }

    let isVisibleInView = false;
    const syncPlayState = () => {
      if (isVisibleInView && !userPaused && !document.hidden) {
        vid
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      } else {
        vid.pause();
        setIsPlaying(false);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisibleInView = entries.some((entry) => entry.isIntersecting);
        syncPlayState();
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    document.addEventListener('visibilitychange', syncPlayState);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', syncPlayState);
    };
  }, [userPaused, video.src]);

  const togglePlayback = () => {
    const vid = videoRef.current;
    if (!vid) return;

    if (vid.paused) {
      setUserPaused(false);
      vid
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      setUserPaused(true);
      vid.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-[#091a2b] ${className}`}
    >
      <video
        key={video.src}
        ref={videoRef}
        src={video.src}
        autoPlay
        loop
        muted
        playsInline
        disablePictureInPicture
        disableRemotePlayback
        preload="metadata"
        aria-label={video.title}
        className="w-full h-full object-cover transform-gpu"
      />

      {/* Bottom brand-aligned caption bar (strictly Muklein Navy/Teal/White palette) */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#091a2b]/95 via-[#091a2b]/75 to-transparent p-4 flex items-end justify-between gap-4">
        <div className="min-w-0">
          <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#5eead4] tabular-nums">
            {video.number} · {video.label}
          </div>
          <div
            className={`font-display font-bold text-white leading-snug truncate ${
              compact ? 'text-sm' : 'text-base md:text-lg'
            }`}
          >
            {video.title}
          </div>
          {!compact && (
            <p className="mt-1 text-xs text-slate-300 line-clamp-2 max-w-xl">
              {video.caption}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={togglePlayback}
          aria-label={isPlaying ? `Pause ${video.title}` : `Play ${video.title}`}
          className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/15 hover:bg-white/25 border border-white/20 text-white transition-colors shrink-0 cursor-pointer"
        >
          {isPlaying ? (
            <Pause className="w-4 h-4" aria-hidden="true" />
          ) : (
            <Play className="w-4 h-4" aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  );
}

export function StudioReelSection() {
  const [activeId, setActiveId] = useState<StudioVideoItem['id']>(
    STUDIO_VIDEOS[0].id
  );
  const activeVideo =
    STUDIO_VIDEOS.find((item) => item.id === activeId) ?? STUDIO_VIDEOS[0];

  return (
    <section className="py-16 lg:py-24 bg-white/82 dark:bg-[#07131f]/78 border-b border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#0f766e] dark:text-[#5eead4] mb-2">
              Studio showcase
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight text-[#0f2942] dark:text-white">
              Engineering in motion.
            </h2>
          </div>
          <p className="text-sm md:text-base text-[#475569] dark:text-slate-300 max-w-md">
            Inside our development workflow — from interactive Three.js programming and custom software to cohesive web and mobile delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.65fr] gap-6 items-stretch">
          <motion.div
            key={activeVideo.id}
            initial={{ opacity: 0.7 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.28 }}
            className="flex flex-col"
          >
            <StudioVideoFrame
              video={activeVideo}
              className="aspect-video w-full shadow-sm"
            />
          </motion.div>

          <div
            role="tablist"
            aria-label="Studio reel selection"
            className="flex flex-col justify-between gap-3"
          >
            {STUDIO_VIDEOS.map((item) => {
              const selected = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(item.id)}
                  className={`text-left rounded-xl p-4 border transition-colors duration-150 cursor-pointer flex items-start gap-3.5 ${
                    selected
                      ? 'bg-[#0f2942] dark:bg-[#0f2942] text-white border-[#0f2942] dark:border-[#2dd4bf]'
                      : 'bg-[#f8fafc] dark:bg-[#0d2033] text-[#0f2942] dark:text-white border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <span
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border ${
                      selected
                        ? 'bg-white/10 border-white/20 text-[#5eead4]'
                        : 'bg-white dark:bg-[#081624] border-slate-200 dark:border-slate-700 text-[#0f766e] dark:text-[#5eead4]'
                    }`}
                  >
                    <Film className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div
                      className={`text-[11px] font-bold uppercase tracking-[0.08em] tabular-nums ${
                        selected
                          ? 'text-[#5eead4]'
                          : 'text-[#0f766e] dark:text-[#5eead4]'
                      }`}
                    >
                      {item.number} · {item.label}
                    </div>
                    <div
                      className={`font-display text-sm font-bold mt-0.5 ${
                        selected ? 'text-white' : 'text-[#0f2942] dark:text-white'
                      }`}
                    >
                      {item.title}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
