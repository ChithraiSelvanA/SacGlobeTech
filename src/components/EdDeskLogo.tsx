import React from 'react';

interface EdDeskLogoProps {
  className?: string;
  type?: 'full' | 'icon';
  variant?: 'light' | 'dark';
}

export const EdDeskLogo: React.FC<EdDeskLogoProps> = ({ 
  className = "h-8 w-auto", 
  type = 'full',
  variant = 'dark'
}) => {
  const deskTextColor = variant === 'light' ? '#ffffff' : '#0f172a';

  if (type === 'icon') {
    return (
      <svg 
        viewBox="0 0 160 160" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className={`inline-block shrink-0 ${className}`}
        aria-label="EdDesk Emblem"
      >
        <defs>
          <linearGradient id="edRedIcon" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="50%" stopColor="#dc2626" />
            <stop offset="100%" stopColor="#b91c1c" />
          </linearGradient>
          <linearGradient id="deskLegsIcon" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#991b1b" />
            <stop offset="100%" stopColor="#7f1d1d" />
          </linearGradient>
        </defs>

        <g transform="translate(8, 8)">
          {/* Outer E+D Badge */}
          <path d="M 20 0 H 75 C 115 0 145 25 145 70 C 145 115 115 140 75 140 H 20 C 9 140 0 131 0 120 V 20 C 0 9 9 0 20 0 Z" fill="url(#edRedIcon)" />
          
          {/* E Inner Cutouts */}
          <rect x="24" y="24" width="46" height="26" rx="4" fill="#ffffff" />
          <rect x="24" y="90" width="46" height="26" rx="4" fill="#ffffff" />
          
          {/* D Inner Circle */}
          <circle cx="85" cy="70" r="32" fill="#ffffff" />
          
          {/* Card Document */}
          <rect x="68" y="52" width="34" height="22" rx="4" fill="#dc2626" />
          <circle cx="76" cy="60" r="2.5" fill="#ffffff" />
          <line x1="74" y1="67" x2="94" y2="67" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
          
          {/* Desk Surface & Legs */}
          <rect x="42" y="86" width="76" height="8" rx="2" fill="url(#deskLegsIcon)" />
          <path d="M 52 94 L 44 138 M 106 94 L 114 138" stroke="url(#deskLegsIcon)" strokeWidth="6" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  return (
    <svg 
      viewBox="0 0 540 160" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block shrink-0 ${className}`}
      aria-label="EdDesk Logo"
    >
      <defs>
        <linearGradient id="edRedFull" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ef4444" />
          <stop offset="50%" stopColor="#dc2626" />
          <stop offset="100%" stopColor="#b91c1c" />
        </linearGradient>
        <linearGradient id="deskLegsFull" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#991b1b" />
          <stop offset="100%" stopColor="#7f1d1d" />
        </linearGradient>
      </defs>

      {/* Monogram Emblem */}
      <g transform="translate(8, 8)">
        <path d="M 20 0 H 75 C 115 0 145 25 145 70 C 145 115 115 140 75 140 H 20 C 9 140 0 131 0 120 V 20 C 0 9 9 0 20 0 Z" fill="url(#edRedFull)" />
        <rect x="24" y="24" width="46" height="26" rx="4" fill="#ffffff" />
        <rect x="24" y="90" width="46" height="26" rx="4" fill="#ffffff" />
        <circle cx="85" cy="70" r="32" fill="#ffffff" />
        <rect x="68" y="52" width="34" height="22" rx="4" fill="#dc2626" />
        <circle cx="76" cy="60" r="2.5" fill="#ffffff" />
        <line x1="74" y1="67" x2="94" y2="67" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="42" y="86" width="76" height="8" rx="2" fill="url(#deskLegsFull)" />
        <path d="M 52 94 L 44 138 M 106 94 L 114 138" stroke="url(#deskLegsFull)" strokeWidth="6" strokeLinecap="round" />
      </g>

      {/* Text "EdDesk" */}
      <g transform="translate(175, 110)">
        <text x="0" y="0" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="82" fill="#dc2626">Ed</text>
        <text x="110" y="0" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="82" fill={deskTextColor}>Desk</text>
      </g>
    </svg>
  );
};
