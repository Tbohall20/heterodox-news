import React from 'react';

interface LogoProps {
  className?: string;
  compact?: boolean;
  onAmber?: boolean;   // true when rendered on amber/dark background
}

export default function HeterodoxLogo({ className = '', compact = false, onAmber = false }: LogoProps) {
  const headlineColor = onAmber ? '#ffffff' : '#1a2744';
  const subColor      = onAmber ? 'rgba(255,255,255,0.75)' : '#C8860A';
  const iconLeft      = onAmber ? '#ffffff' : '#C8860A';
  const iconRight     = onAmber ? 'rgba(255,255,255,0.55)' : '#1a2744';

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* Stylised H-pillar mark */}
      <svg
        width={compact ? 28 : 34}
        height={compact ? 28 : 34}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect x="3"  y="4" width="7" height="32" rx="1" fill={iconLeft}  />
        <rect x="30" y="4" width="7" height="32" rx="1" fill={iconRight} />
        <rect x="3"  y="4" width="34" height="7" rx="1" fill={iconLeft}  />
        <rect x="3" y="17" width="34" height="6"  rx="1" fill={iconRight} />
      </svg>

      {!compact && (
        <div className="flex flex-col leading-none">
          <span
            className="font-bold uppercase text-[17px]"
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              letterSpacing: '0.03em',
              color: headlineColor,
            }}
          >
            Heterodox
          </span>
          <span
            className="font-bold uppercase text-[9px]"
            style={{
              fontFamily: "'Inter', sans-serif",
              letterSpacing: '0.22em',
              color: subColor,
            }}
          >
            MEDIA
          </span>
        </div>
      )}
    </div>
  );
}
