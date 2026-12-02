import React, { useId } from 'react';

interface BrandLogoProps {
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = 'h-8 w-8' }) => {
  const uid = useId().replace(/:/g, '');
  const bgId = `t2e-bg-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={bgId} x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
      </defs>

      <rect x="2" y="2" width="60" height="60" rx="15" fill={`url(#${bgId})`} />
      <rect
        x="2.75"
        y="2.75"
        width="58.5"
        height="58.5"
        rx="14.25"
        stroke="#FFFFFF"
        strokeOpacity="0.22"
        strokeWidth="1.5"
      />

      <rect x="10" y="18.7" width="10" height="2.6" rx="1.3" fill="#FFFFFF" fillOpacity="0.92" />
      <rect x="10" y="24.7" width="14.5" height="2.6" rx="1.3" fill="#FFFFFF" fillOpacity="0.95" />
      <rect x="10" y="30.7" width="17" height="2.6" rx="1.3" fill="#FFFFFF" />
      <rect x="10" y="36.7" width="14.5" height="2.6" rx="1.3" fill="#FFFFFF" fillOpacity="0.95" />
      <rect x="10" y="42.7" width="10" height="2.6" rx="1.3" fill="#FFFFFF" fillOpacity="0.92" />

      <path
        d="M26 32C31.2 32 30.2 21.5 36 21.5M26 32C31.2 32 30.2 42.5 36 42.5"
        stroke="#FFFFFF"
        strokeWidth="2.6"
        strokeLinecap="round"
      />

      <path
        d="M36 17A3.5 3.5 0 0 1 39.5 13.5H50.5A3.5 3.5 0 0 1 54 17V19.5H36V17Z"
        fill="#FFFFFF"
      />
      <rect
        x="36.9"
        y="14.4"
        width="16.2"
        height="13.8"
        rx="2.6"
        stroke="#FFFFFF"
        strokeWidth="1.8"
      />
      <line x1="36.9" y1="23.8" x2="53.1" y2="23.8" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="1.6" />
      <line x1="42.4" y1="19.5" x2="42.4" y2="28.2" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="1.6" />

      <path
        d="M36 38.5A3.5 3.5 0 0 1 39.5 35H50.5A3.5 3.5 0 0 1 54 38.5V41H36V38.5Z"
        fill="#FFFFFF"
      />
      <rect
        x="36.9"
        y="35.9"
        width="16.2"
        height="13.8"
        rx="2.6"
        stroke="#FFFFFF"
        strokeWidth="1.8"
      />
      <line x1="36.9" y1="45.3" x2="53.1" y2="45.3" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="1.6" />
      <line x1="42.4" y1="41" x2="42.4" y2="49.7" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="1.6" />
    </svg>
  );
};
