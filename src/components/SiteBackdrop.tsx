import React, { useEffect, useRef } from 'react';

const AMBIENT_VIDEO_SRC =
  '/assets/aistudio/MUKLEIN_DIGITAL_LABS_website_reveal_7199cc6e_cf63dfb7.mp4';
const POSTER_FALLBACK_SRC =
  '/src/assets/images/developer_desk_expanded_1796069028736.jpg';

export const SiteBackdrop: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPlayback = () => {
      if (motionQuery.matches || document.hidden) {
        video.pause();
      } else {
        video.play().catch(() => {});
      }
    };

    syncPlayback();
    motionQuery.addEventListener('change', syncPlayback);
    document.addEventListener('visibilitychange', syncPlayback);

    return () => {
      motionQuery.removeEventListener('change', syncPlayback);
      document.removeEventListener('visibilitychange', syncPlayback);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none bg-[#f8fafc] dark:bg-[#07131f]"
      aria-hidden="true"
    >
      {/* Ambient Cinematic Video Background (Hardware-composited layer, zero scale thrash) */}
      <video
        ref={videoRef}
        src={AMBIENT_VIDEO_SRC}
        poster={POSTER_FALLBACK_SRC}
        autoPlay
        loop
        muted
        playsInline
        disablePictureInPicture
        disableRemotePlayback
        preload="metadata"
        className="w-full h-full object-cover object-center opacity-50 dark:opacity-45 transform-gpu transition-opacity duration-300"
      />

      {/* Original Muklein Brand-Color Scrim (Light: #f8fafc/white, Dark: #07131f/#091a2b) */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#f8fafc]/74 via-[#f8fafc]/68 to-[#ffffff]/78 dark:from-[#07131f]/82 dark:via-[#07131f]/76 dark:to-[#091a2b]/88 transition-colors duration-300" />
    </div>
  );
};
