import React from 'react';

const EXPANDED_DESK_SRC =
  '/src/assets/images/developer_desk_expanded_1796069028736.jpg';

const AMBIENT_MOTES = [
  { left: '14%', bottom: '18%', size: 3, delay: '0s', duration: '14s', tone: 'pink' },
  { left: '24%', bottom: '12%', size: 4, delay: '2.5s', duration: '17s', tone: 'pink' },
  { left: '34%', bottom: '24%', size: 3, delay: '5s', duration: '15s', tone: 'cyan' },
  { left: '48%', bottom: '14%', size: 3, delay: '1.2s', duration: '19s', tone: 'cyan' },
  { left: '62%', bottom: '20%', size: 4, delay: '3.8s', duration: '16s', tone: 'cyan' },
  { left: '74%', bottom: '15%', size: 3, delay: '6.2s', duration: '18s', tone: 'cyan' },
  { left: '84%', bottom: '22%', size: 3, delay: '4.1s', duration: '15s', tone: 'pink' },
] as const;

export const SiteBackdrop: React.FC = () => {
  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Expanded 16:9 Developer Workspace Base with Gentle Camera Drift */}
      <div className="absolute -inset-6 will-change-transform animate-backdrop-drift">
        <img
          src={EXPANDED_DESK_SRC}
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-55 dark:opacity-100 transition-opacity duration-300"
        />
      </div>

      {/* Animated Left Pink/Magenta Neon Light Tube Bloom */}
      <div
        className="absolute -top-12 left-[18%] w-[36vw] h-[72vh] rounded-full mix-blend-multiply dark:mix-blend-screen blur-3xl animate-neon-pink"
        style={{
          background:
            'radial-gradient(circle, rgba(236,72,153,0.42) 0%, rgba(219,39,119,0.16) 45%, transparent 72%)',
        }}
      />

      {/* Animated Right Cyan/Blue Neon Light Tube Bloom */}
      <div
        className="absolute -top-12 right-[16%] w-[38vw] h-[74vh] rounded-full mix-blend-multiply dark:mix-blend-screen blur-3xl animate-neon-cyan"
        style={{
          background:
            'radial-gradient(circle, rgba(56,189,248,0.44) 0%, rgba(20,184,166,0.18) 46%, transparent 72%)',
        }}
      />

      {/* Subtle Laptop Code Screen Luminance Shimmer */}
      <div
        className="absolute top-[22%] left-[32%] w-[36vw] h-[38vh] rounded-full mix-blend-soft-light dark:mix-blend-screen blur-2xl animate-screen-glow"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(94,234,212,0.22) 0%, rgba(59,130,246,0.1) 50%, transparent 75%)',
        }}
      />

      {/* Animated Coffee Cup Steam Wisps */}
      <div
        className="hidden sm:block absolute left-[35%] bottom-[22%] w-16 h-32 rounded-full blur-xl animate-steam-1"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(255,255,255,0.28) 0%, rgba(244,114,182,0.12) 55%, transparent 80%)',
        }}
      />
      <div
        className="hidden sm:block absolute left-[36.5%] bottom-[23%] w-14 h-28 rounded-full blur-xl animate-steam-2"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(255,255,255,0.24) 0%, rgba(56,189,248,0.1) 55%, transparent 80%)',
        }}
      />

      {/* Floating Ambient Studio Motes */}
      {AMBIENT_MOTES.map((mote, idx) => (
        <span
          key={idx}
          className="absolute rounded-full animate-mote-rise"
          style={{
            left: mote.left,
            bottom: mote.bottom,
            width: `${mote.size}px`,
            height: `${mote.size}px`,
            animationDelay: mote.delay,
            animationDuration: mote.duration,
            backgroundColor:
              mote.tone === 'pink'
                ? 'rgba(244, 114, 182, 0.55)'
                : 'rgba(94, 234, 212, 0.55)',
            boxShadow:
              mote.tone === 'pink'
                ? '0 0 8px rgba(244, 114, 182, 0.6)'
                : '0 0 8px rgba(94, 234, 212, 0.6)',
          }}
        />
      ))}

      {/* Dual-Theme Contrast Scrim (keeps foreground typography & cards crisp) */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#f8fafc]/80 via-[#f1f5f9]/74 to-[#e2e8f0]/84 dark:from-[#07131f]/74 dark:via-[#07131f]/64 dark:to-[#050e17]/82 transition-colors duration-300" />
    </div>
  );
};
