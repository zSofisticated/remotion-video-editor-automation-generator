import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { BRAND_COLORS, BRAND_FONTS } from '../config/branding';
import { Wordmark } from './Wordmark';

export interface QuoteCompositionProps {
  category: string;
  quote: string;
}

export const QuoteComposition: React.FC<QuoteCompositionProps> = ({
  category = 'DAILY REMINDER',
  quote = 'Grounded. Grateful. Growing.',
}) => {
  const frame = useCurrentFrame();

  // Deliberate, unhurried fade + scale-in over the first 30 frames (~1s at 30fps)
  const opacity = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: 'clamp' });
  const scale = interpolate(frame, [0, 30], [0.95, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND_COLORS.midnight, padding: '100px 80px' }}>
      {/* Eyebrow label */}
      <div
        style={{
          fontFamily: BRAND_FONTS.body,
          fontWeight: 600,
          fontSize: '28px',
          color: BRAND_COLORS.champagneGold,
          letterSpacing: '0.15em',
          textAlign: 'center',
          marginTop: '150px',
        }}
      >
        {category.toUpperCase()}
      </div>

      {/* Main quote */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: BRAND_FONTS.display,
          fontWeight: 500,
          fontSize: '76px',
          color: BRAND_COLORS.white,
          lineHeight: 1.3,
          textAlign: 'center',
          opacity,
          transform: `scale(${scale})`,
        }}
      >
        "{quote}"
      </div>

      {/* Footer wordmark */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '80px' }}>
        <Wordmark variant="dark-bg" />
      </div>
    </AbsoluteFill>
  );
};
