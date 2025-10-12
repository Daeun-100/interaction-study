import { useState } from 'react';
import type { ButtonHTMLAttributes } from 'react';
import { StyledButton } from './Button.styled';
import type { TouchState } from '@/styles/animations/effects/touchState';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export function Button({ children, ...props }: ButtonProps) {
  const [touchState, setTouchState] = useState<TouchState>('idle');

  const handleTouchStart = () => {
    setTouchState('pressing');
  };

  const handleTouchEnd = () => {
    setTouchState('releasing');
  };

  const handleTransitionEnd = () => {
    if (touchState === 'releasing') {
      console.log('transitionEnd');
      setTouchState('idle');
    }
  };

  return (
    <StyledButton
      {...props}
      $touchState={touchState}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTransitionEnd={handleTransitionEnd}
    >
      {children}
    </StyledButton>
  );
}
