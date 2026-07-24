import React from 'react';

interface PaceOnLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

export const PaceOnLogo: React.FC<PaceOnLogoProps> = ({ size = 'md', showText = true }) => {
  const iconSizes = {
    sm: 28,
    md: 36,
    lg: 56,
  };

  const fontSizes = {
    sm: '1.2rem',
    md: '1.5rem',
    lg: '2.4rem',
  };

  const dim = iconSizes[size];

  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: size === 'lg' ? '14px' : '10px', userSelect: 'none' }}>
      {/* Official Vector Logo Icon */}
      <svg width={dim} height={dim} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Outer Calendar Box */}
        <rect x="15" y="20" width="70" height="70" rx="14" stroke="#ffffff" strokeWidth="6.5" fill="none"/>
        {/* Top Rings */}
        <rect x="32" y="10" width="6.5" height="15" rx="3" fill="#ffffff"/>
        <rect x="62" y="10" width="6.5" height="15" rx="3" fill="#ffffff"/>
        {/* Inner Circle Frame */}
        <circle cx="50" cy="58" r="21" stroke="#ffffff" strokeWidth="6.5" fill="none"/>
        {/* Emerald Checkmark */}
        <path d="M40 58L47 65L60 51" stroke="#18c28c" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>

      {/* Brand Typography */}
      {showText && (
        <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: fontSizes[size], fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1 }}>
          <span style={{ color: '#ffffff' }}>Pace</span>
          <span style={{ color: '#18c28c' }}>On</span>
        </div>
      )}
    </div>
  );
};
