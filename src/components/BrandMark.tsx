import { useState } from 'react';

export const LOGO_SRC =
  '/assets/aistudio/MUKLEIN_Digital_Labs_Tech_Emblem__1__cca225cf.png';

export function BrandMark({
  className = 'w-9 h-9',
  alt = 'Muklein Digital Labs emblem',
}: {
  className?: string;
  alt?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        className={`${className} rounded-full bg-[#0f2942] text-white font-display font-extrabold text-xs inline-flex items-center justify-center shrink-0`}
        aria-label={alt}
      >
        MK
      </span>
    );
  }

  return (
    <img
      src={LOGO_SRC}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${className} rounded-full object-cover shrink-0 bg-[#091a2b]`}
    />
  );
}
