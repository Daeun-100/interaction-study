import { css } from '@emotion/react';
import { TRANSITION_DURATION, TRANSITION_EASING } from './constants';

export const interactionTransition = css`
  transition: transform ${TRANSITION_DURATION} ${TRANSITION_EASING},
    background-color ${TRANSITION_DURATION} ${TRANSITION_EASING};
`;

