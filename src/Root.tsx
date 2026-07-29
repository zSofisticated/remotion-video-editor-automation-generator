import React from 'react';
import { Composition } from 'remotion';
import { QuoteComposition } from './components/QuoteComposition';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="QuoteReel"
        component={QuoteComposition}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          category: 'DAILY REMINDER',
          quote: 'Grounded. Grateful. Growing.',
        }}
      />
    </>
  );
};
