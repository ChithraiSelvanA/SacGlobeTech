import React from 'react';

interface SacLogoProps {
  className?: string;
  variant?: 'dark' | 'light' | 'color';
  style?: React.CSSProperties;
}

export const SacLogo: React.FC<SacLogoProps> = ({ 
  className = "h-9 w-auto", 
  variant = 'dark',
  style
}) => {
  const imageSrc = variant === 'light' ? '/sac-logo-white.png' : '/sac-logo.png';

  return (
    <img 
      src={imageSrc} 
      alt="SAC GLOBE TECH Logo" 
      className={`inline-block shrink-0 object-contain ${className}`}
      style={style}
    />
  );
};
