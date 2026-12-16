import React, { useState, useEffect } from 'react';
import { Car } from 'lucide-react';
import { sanitizeImageUrl } from '../utils/format';

/**
 * Image véhicule avec fallback propre (placeholder gris épuré)
 * afin d'éviter que le texte alternatif ne s'affiche sous les badges.
 */
export default function VehicleImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  loading = 'lazy',
  iconSize = 'w-10 h-10',
  compact = false
}) {
  const safeSrc = sanitizeImageUrl(src);
  const [hasError, setHasError] = useState(!safeSrc);

  useEffect(() => {
    setHasError(!safeSrc);
  }, [safeSrc]);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-afrik-surface flex flex-col items-center justify-center text-afrik-muted select-none"
      >
        <Car className={`${iconSize} opacity-35`} />
        {!compact && (
          <span className="mt-1.5 text-[11px] font-medium opacity-60">
            Photo indisponible
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={safeSrc}
      alt={alt}
      loading={loading}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
