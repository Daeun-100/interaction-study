import styled from '@emotion/styled';
import { css } from '@emotion/react';

type TouchState = 'idle' | 'pressing' | 'releasing';

const TRANSITION_DURATION = '0.2s';
const TRANSITION_EASING = 'ease';

// 재사용 가능한 인터랙션 효과 함수들
const pressScaleEffect = (touchState: TouchState) => css`
  transform: ${touchState === 'pressing' ? 'scale(0.95)' : 'scale(1)'};
`;

const pressBackgroundEffect = (touchState: TouchState, color: string) => css`
  background-color: ${touchState === 'pressing' ? color : '#fd6c6e'};
`;

// transition 병합 함수
const interactionTransition = css`
  transition: transform ${TRANSITION_DURATION} ${TRANSITION_EASING},
    background-color ${TRANSITION_DURATION} ${TRANSITION_EASING};
`;

export const StyledButton = styled.button<{ $touchState: TouchState }>`
  color: white;
  border: none;
  cursor: pointer;

  width: 300px;
  height: 50px;
  border-radius: 10px;
  font-size: 16px;
  font-weight: 600;
  text-align: center;
  text-decoration: none;

  ${interactionTransition}
  ${({ $touchState }) => pressScaleEffect($touchState)}
  ${({ $touchState }) => pressBackgroundEffect($touchState, '#f53e41')}
`;
