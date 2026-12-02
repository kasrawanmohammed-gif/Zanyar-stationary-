import { useState } from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const LOGO_SRC = '/assets/aistudio/IMG_20261202_151737_177_d780c58c.jpg';

export function BrandLogo({ size = 'md', className = '' }: BrandLogoProps) {
  const [failed, setFailed] = useState(false);

  const dimensions =
    size === 'sm'
      ? 'h-10 w-10 rounded-xl p-1'
      : size === 'lg'
        ? 'h-24 w-24 rounded-2xl p-2'
        : 'h-12 w-12 rounded-xl p-1';

  return (
    <div
      className={`relative shrink-0 overflow-hidden bg-black border border-neutral-900/15 dark:border-white/12 shadow-sm flex items-center justify-center ${dimensions} ${className}`}
    >
      {!failed ? (
        <img
          src={LOGO_SRC}
          alt="Zanyar Stationery Toucan Logo"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-contain select-none"
        />
      ) : (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-label="Zanyar Stationery">
          <polygon
            points="32,6 54,19 54,45 32,58 10,45 10,19"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3"
          />
          <path d="M27 18 C22 22 22 31 26 36 C21 40 21 47 27 52 C29 44 33 36 31 24 Z" fill="#FFFFFF" />
          <path d="M31 18 C40 17 47 21 48 28 C42 25 36 25 31 26 Z" fill="#F37021" />
        </svg>
      )}
    </div>
  );
}
