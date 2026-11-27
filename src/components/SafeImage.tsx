import { useState } from 'react';
import { Layers } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function SafeImage({ src, alt, className = '' }: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#2a1215] via-[#1c1b1b] to-[#0e0e0e] p-6 text-center text-[#e5e2e1] ${className}`}
      >
        <Layers className="h-7 w-7 text-[#ffb3b1]/80" aria-hidden="true" />
        <span className="max-w-xs font-mono text-xs uppercase tracking-wider text-[#e4bebc]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
