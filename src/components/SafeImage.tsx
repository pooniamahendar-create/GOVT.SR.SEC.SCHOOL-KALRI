import { useState } from 'react';
import { Landmark } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SafeImage({ src, alt, className = '', fallbackTitle }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-surface-container text-on-surface-variant p-6 text-center ${className}`}
      >
        <div className="w-12 h-12 rounded-md bg-primary-container text-on-primary-container flex items-center justify-center">
          <Landmark className="w-6 h-6" aria-hidden="true" />
        </div>
        <span className="text-label-md text-on-surface font-semibold">
          {fallbackTitle || 'Govt. Sr. Sec. School, Kalri'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
