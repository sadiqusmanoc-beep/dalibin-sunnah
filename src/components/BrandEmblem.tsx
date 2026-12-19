import React from 'react';

interface BrandEmblemProps {
  size?: number;
  animated?: boolean;
  className?: string;
}

export const BrandEmblem: React.FC<BrandEmblemProps> = ({
  size = 96,
  animated = false,
  className = '',
}) => {
  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{width: size, height: size}}
      aria-hidden="true"
    >
      {animated && (
        <>
          <div
            className="absolute inset-[-18%] rounded-full border border-[#C9A227]/25 animate-ring-slow pointer-events-none"
            style={{borderStyle: 'dashed'}}
          />
          <div className="absolute inset-[-8%] rounded-full border border-white/15 animate-ring-reverse pointer-events-none" />
          <div className="absolute inset-0 rounded-full bg-[#C9A227]/15 blur-xl animate-gold-aura pointer-events-none" />
        </>
      )}

      <svg
        viewBox="0 0 120 120"
        width={size}
        height={size}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={animated ? 'animate-emblem-spin drop-shadow-[0_10px_28px_rgba(201,162,39,0.28)]' : ''}
      >
        <defs>
          <linearGradient id="goldStroke" x1="12" y1="12" x2="108" y2="108" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F5E1A4" />
            <stop offset="50%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#A67C1E" />
          </linearGradient>
          <linearGradient id="navyCore" x1="20" y1="20" x2="100" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#122B59" />
            <stop offset="100%" stopColor="#07142C" />
          </linearGradient>
        </defs>

        {/* Outer rotated square of the Rub al-Hizb */}
        <rect
          x="25"
          y="25"
          width="70"
          height="70"
          rx="6"
          fill="url(#navyCore)"
          stroke="url(#goldStroke)"
          strokeWidth="2.5"
        />
        <rect
          x="25"
          y="25"
          width="70"
          height="70"
          rx="6"
          transform="rotate(45 60 60)"
          fill="url(#navyCore)"
          fillOpacity="0.92"
          stroke="url(#goldStroke)"
          strokeWidth="2.5"
        />

        {/* Inner subtle white geometric ring */}
        <circle
          cx="60"
          cy="60"
          r="30"
          stroke="#FFFFFF"
          strokeOpacity="0.22"
          strokeWidth="1.2"
        />
        <circle
          cx="60"
          cy="60"
          r="25"
          stroke="url(#goldStroke)"
          strokeOpacity="0.65"
          strokeWidth="1"
        />

        {/* Open Book of Knowledge */}
        <path
          d="M42 52C48 49 55 50 60 54C65 50 72 49 78 52V71C72 68 65 69 60 73C55 69 48 68 42 71V52Z"
          fill="#FFFFFF"
          fillOpacity="0.96"
        />
        <path
          d="M60 54V73"
          stroke="#081732"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M47 57.5C51 56 54.5 56.5 57 58"
          stroke="#0E244D"
          strokeOpacity="0.45"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path
          d="M47 62.5C51 61 54.5 61.5 57 63"
          stroke="#0E244D"
          strokeOpacity="0.45"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path
          d="M73 57.5C69 56 65.5 56.5 63 58"
          stroke="#0E244D"
          strokeOpacity="0.45"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path
          d="M73 62.5C69 61 65.5 61.5 63 63"
          stroke="#0E244D"
          strokeOpacity="0.45"
          strokeWidth="1.3"
          strokeLinecap="round"
        />

        {/* Refined Crescent & Star above the open book */}
        <path
          d="M63.5 39.2C61.8 39.8 60.5 41.3 60.5 43.2C60.5 45.6 62.5 47.5 64.9 47.5C65.8 47.5 66.6 47.2 67.3 46.7C65.9 48.2 63.7 48.8 61.6 48.1C59.1 47.3 57.7 44.6 58.5 42.1C59.1 40.1 61.2 38.8 63.5 39.2Z"
          fill="url(#goldStroke)"
        />
        <circle cx="65.8" cy="42.2" r="1.2" fill="#F5E1A4" />
      </svg>
    </div>
  );
};
