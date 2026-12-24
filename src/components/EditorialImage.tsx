import { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackJp?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'sync' | 'async';
}

export function EditorialImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'YUME',
  fallbackJp = '夢',
  loading = 'lazy',
  decoding = 'async',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#1F1F22] text-[#F4EFE5] px-6 text-center select-none ${className}`}
      >
        <span className="font-jp text-3xl text-[#C74335] mb-2">{fallbackJp}</span>
        <span className="font-editorial italic text-lg tracking-wide text-[#F4EFE5]/85">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
