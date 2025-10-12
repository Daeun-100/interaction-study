import styled from '@emotion/styled';
import {
  type TouchState,
  pressScaleEffect,
  backgroundPressEffect,
  interactionTransition,
} from '../styles/animations/effects';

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
    backgroundPressEffect({ activeColor: '#f53e41', touchState: $touchState })}
`;
