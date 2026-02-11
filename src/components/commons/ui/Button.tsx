'use client'

import styled from 'styled-components'

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  fullWidth?: boolean
}

const StyledButton = styled.button<{ $fullWidth?: boolean }>`
  width: ${({ $fullWidth }) => ($fullWidth ? '100%' : 'auto')};
  padding: ${({ theme }) => theme.padding.p3} ${({ theme }) => theme.padding.p5};
  border-radius: ${({ theme }) => theme.borderRadius.button};
  border: 0;

  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.white};

  cursor: pointer;
  transition: 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.hover};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`

export function Button({ fullWidth, ...props }: ButtonProps) {
  return <StyledButton $fullWidth={fullWidth} {...props} />
}
