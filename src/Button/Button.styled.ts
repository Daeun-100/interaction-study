import styled from '@emotion/styled';
import type { TouchState } from '@/styles/animations/effects/touchState';
import { pressScaleEffect } from '../styles/animations/effects/pressScaleEffect';
import { pressBackgroundEffect } from '../styles/animations/effects/pressBackgroundEffect';
import { interactionTransition } from '../styles/animations/effects/interactionTransition';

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
  ${({ $touchState }) =>
    pressBackgroundEffect({ activeColor: '#f53e41', touchState: $touchState })}
`;
