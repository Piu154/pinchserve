import { useState } from 'react';
import { Utensils } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackTitle?: string;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  fallbackTitle = 'PINCHSERVE Hospitality',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EEF3F0] via-[#F4EFE6] to-[#E7ECE8] border border-[#E4E0D8] text-[#234E40] p-8 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 rounded-full bg-white/80 border border-[#E4E0D8] flex items-center justify-center mb-3 shadow-xs">
          <Utensils className="w-5 h-5 text-[#234E40]" />
        </div>
        <p className="font-editorial text-lg font-medium text-[#1C2220]">{fallbackTitle}</p>
        <p className="text-xs text-[#56605C] mt-1 max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EAE6DC] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
