import { useState } from 'react';
import { Utensils } from 'lucide-react';

interface MenuImageProps {
  src: string;
  alt: string;
  className?: string;
  muted?: boolean;
  labelFallback?: string;
}

export function MenuImage({
  src,
  alt,
  className = '',
  muted = false,
  labelFallback,
}: MenuImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`relative flex aspect-square w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-neutral-100 via-neutral-50 to-neutral-200/70 p-4 text-center dark:from-[#1B1B20] dark:via-[#151519] dark:to-[#111114] ${
          muted ? 'opacity-70 grayscale' : ''
        } ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-white text-[#B89427] dark:bg-[#0B0B0D] dark:text-[#D4AF37]">
          <Utensils className="h-5 w-5" aria-hidden="true" />
        </div>
        {labelFallback && (
          <span className="line-clamp-2 text-xs font-medium text-neutral-600 dark:text-neutral-300">
            {labelFallback}
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative aspect-square w-full overflow-hidden bg-neutral-100 dark:bg-[#19191D] ${className}`}
    >
      {!loaded && (
        <div
          className="absolute inset-0 animate-pulse bg-neutral-200/70 dark:bg-white/5"
          aria-hidden="true"
        />
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover transition-all duration-200 ease-in-out ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${muted ? 'grayscale opacity-75' : ''}`}
      />
    </div>
  );
}
