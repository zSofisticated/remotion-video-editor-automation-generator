import React from 'react';
import { BRAND_COLORS, BRAND_FONTS } from '../config/branding';

interface WordmarkProps {
  variant?: 'dark-bg' | 'on-white';
}

export const Wordmark: React.FC<WordmarkProps> = ({ variant = 'dark-bg' }) => {
  const isDarkBg = variant === 'dark-bg';

  return (
    <div
      style={{
        fontFamily: BRAND_FONTS.body,
        fontWeight: 600,
        fontSize: '32px',
        letterSpacing: '-0.02em',
        color: isDarkBg ? BRAND_COLORS.white : BRAND_COLORS.midnight,
        display: 'inline-flex',
        alignItems: 'center',
      }}
    >
      z<span style={{ color: BRAND_COLORS.champagneGold }}>S</span>ofisticated
    </div>
  );
};
