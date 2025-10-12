import { css } from '@emotion/react';
import type { TouchState } from './types';

export const pressScaleEffect = (touchState: TouchState) => css`
  transform: ${touchState === 'pressing' ? 'scale(0.95)' : 'scale(1)'};
`;
