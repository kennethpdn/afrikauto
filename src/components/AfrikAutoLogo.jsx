import React, { useState } from 'react';

/**
 * Logo officiel AFRIK AUTO :
 * Charge /logo-afrik-auto.png en priorité et bascule automatiquement
 * vers le badge géométrique vectoriel si le fichier n'est pas encore présent.
 */
export default function AfrikAutoLogo({ lightText = false, size = 'md' }) {
  const [imgError, setImgError] = useState(false);

  const iconSize = size === 'sm' ? 'w-9 h-9' : 'w-11 h-11';
  const imgHeight = size === 'sm' ? 'h-9 sm:h-10' : 'h-11 sm:h-12';
  const textSize = size === 'sm' ? 'text-lg' : 'text-xl sm:text-2xl';

  if (!imgError) {
    return (
      <div className="flex items-center gap-2.5 select-none">
        <img
          src="/logo-afrik-auto.png"
          alt="AFRIK AUTO"
          onError={() => setImgError(true)}
          className={`${imgHeight} w-auto object-contain`}
        />
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2.5 select-none">
      <div
        className={`${iconSize} rounded-full bg-afrik-green flex items-center justify-center shadow-sm shrink-0`}
      >
        <svg viewBox="0 0 100 100" className="w-7 h-7" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M50 14L20 82H34L40 67H60L66 82H80L50 14ZM44.5 55L50 40.5L55.5 55H44.5Z"
            fill="#FFFFFF"
          />
          <path d="M31 58L42 33" stroke="#1FB914" strokeWidth="4" strokeLinecap="round" />
        </svg>
      </div>
      <div
        className={`font-heading font-black italic tracking-tight uppercase ${textSize} leading-none`}
      >
        <span className={lightText ? 'text-white' : 'text-afrik-black'}>AFRIK </span>
        <span className="text-afrik-green">AUTO</span>
      </div>
    </div>
  );
}
