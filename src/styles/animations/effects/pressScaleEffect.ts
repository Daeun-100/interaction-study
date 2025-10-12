import { css } from '@emotion/react';
import type { TouchState } from '@/styles/animations/effects/touchState';

export const pressScaleEffect = (touchState: TouchState) => css`
  transform: ${touchState === 'pressing' ? 'scale(0.95)' : 'scale(1)'};
`;
